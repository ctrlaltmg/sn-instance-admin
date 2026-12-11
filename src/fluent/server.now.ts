/**
 * What runs on the instance: the Script Include and the Scripted REST API the palette calls.
 * The Script Include stays a plain JavaScript file (Script Includes take a script string); the
 * REST handlers are server modules in src/server/modules, imported as functions.
 */
import { Acl, RestApi, ScriptInclude } from '@servicenow/sdk/core'
import { getAccess, getConfig, getSysId, getVersion, postScriptRun, postUpdateSetRecords } from '../server/modules/rest'
import { userRole } from './app.now'

ScriptInclude({
    $id: Now.ID['iau_service'],
    name: 'IAUService',
    apiName: 'x_iau_app.IAUService',
    description: 'Server logic for the Instance Administrator Utilities REST API and ATF suite.',
    script: Now.include('../server/IAUService.js'),
    clientCallable: false,
    mobileCallable: false,
    active: true,
})

const JSON_OR_XML = 'application/json,application/xml,text/xml'

/** Only users of the app may call the API. Each handler checks the roles again. */
const restAcl = Acl({
    $id: Now.ID['acl_rest_api'],
    type: 'rest_endpoint',
    name: 'x_iau_app.rest_api',
    operation: 'execute',
    roles: [userRole],
    description: 'The Instance Administrator Utilities REST API (/api/x_iau_app/iau), for users of the app.',
})

/** /api/x_iau_app/iau/... */
RestApi({
    $id: Now.ID['rest_api'],
    name: 'Instance Administrator Utilities',
    serviceId: 'iau',
    shortDescription: 'Configuration, sys_id lookup, access checks, update set additions and script-runner audit for the command palette.',
    enforceAcl: [restAcl],
    routes: [
        {
            $id: Now.ID['rest_config'],
            name: 'Get configuration',
            path: '/config',
            script: getConfig,
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [restAcl],
        },
        {
            $id: Now.ID['rest_version'],
            name: 'Get version',
            path: '/version',
            script: getVersion,
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [restAcl],
        },
        {
            $id: Now.ID['rest_sysid'],
            name: 'Find sys_id',
            path: '/sysid/{sys_id}',
            script: getSysId,
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [restAcl],
        },
        {
            $id: Now.ID['rest_script_runs'],
            name: 'Log script run',
            path: '/script_runs',
            method: 'POST',
            script: postScriptRun,
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [restAcl],
        },
        {
            $id: Now.ID['rest_access'],
            name: 'Check access',
            path: '/access',
            script: getAccess,
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [restAcl],
        },
        {
            $id: Now.ID['rest_update_set_records'],
            name: 'Add records to the update set',
            path: '/update_set_records',
            method: 'POST',
            script: postUpdateSetRecords,
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [restAcl],
        },
    ],
})
