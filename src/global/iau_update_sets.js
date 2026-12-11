/**
 * x_2272235_iau_UpdateSets (Global Script Include, accessible from all application scopes)
 *
 * Adds records to the caller's current update set for Instance Administrator Utilities
 * (command us.add). ServiceNow allows GlideUpdateManager2 only in the global scope, so this
 * part ships next to the global loader. The app calls it from POST /update_set_records.
 *
 * Guards: the caller needs admin and x_2272235_iau.power; records are read with
 * GlideRecordSecure, so only records the caller may read are added. Nothing else is changed.
 */
var x_2272235_iau_UpdateSets = Class.create();

x_2272235_iau_UpdateSets.POWER_ROLE = 'x_2272235_iau.power';
x_2272235_iau_UpdateSets.MAX_RECORDS = 100;

x_2272235_iau_UpdateSets.prototype = {
    initialize: function() {},

    /**
     * @param {string} table
     * @param {string[]} sysIds
     * @returns {{ok: boolean, status: number, message?: string, added?: Array, skipped?: Array}}
     */
    addRecords: function(table, sysIds) {
        if (!gs.hasRole('admin') || !gs.hasRole(x_2272235_iau_UpdateSets.POWER_ROLE)) {
            return { ok: false, status: 403, message: 'Adding records to an update set needs the admin and ' + x_2272235_iau_UpdateSets.POWER_ROLE + ' roles.' };
        }
        if (!/^[a-z0-9_]{1,80}$/i.test(String(table || '')) || !new GlideRecord(table).isValid()) {
            return { ok: false, status: 400, message: 'There is no table ' + table + '.' };
        }
        if (!Array.isArray(sysIds) || !sysIds.length || sysIds.length > x_2272235_iau_UpdateSets.MAX_RECORDS) {
            return { ok: false, status: 400, message: 'Give 1 to ' + x_2272235_iau_UpdateSets.MAX_RECORDS + ' sys_ids.' };
        }
        var added = [];
        var skipped = [];
        for (var i = 0; i < sysIds.length; i++) {
            var sysId = String(sysIds[i]);
            if (!/^[0-9a-f]{32}$/i.test(sysId)) {
                skipped.push({ sysId: sysId, reason: 'not a sys_id' });
                continue;
            }
            var record = new GlideRecordSecure(table);
            if (!record.get(sysId)) {
                skipped.push({ sysId: sysId, reason: 'not found, or you may not read it' });
                continue;
            }
            new GlideUpdateManager2().saveRecord(record);
            var updateName = record.isValidField('sys_update_name') && record.getValue('sys_update_name')
                ? record.getValue('sys_update_name')
                : record.getRecordClassName() + '_' + sysId;
            added.push({ sysId: sysId, display: record.getDisplayValue(), table: record.getRecordClassName(), updateSet: this._updateSetOf(updateName) });
        }
        return { ok: true, status: 200, added: added, skipped: skipped };
    },

    /** The update set that holds the newest customer update for this name. */
    _updateSetOf: function(updateName) {
        var update = new GlideRecord('sys_update_xml');
        update.addQuery('name', updateName);
        update.orderByDesc('sys_updated_on');
        update.setLimit(1);
        update.query();
        if (!update.next()) return null;
        return {
            sysId: update.getValue('update_set'),
            name: update.update_set.getDisplayValue(),
            application: update.update_set.application.getDisplayValue(),
            isDefault: update.update_set.is_default.toString() === 'true' || update.update_set.name.toString() === 'Default'
        };
    },

    type: 'x_2272235_iau_UpdateSets'
};
