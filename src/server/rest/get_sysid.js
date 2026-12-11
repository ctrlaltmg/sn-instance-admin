/**
 * GET /api/x_2272235_iau/iau/sysid/{sys_id}?deep=true
 * Finds the table a sys_id belongs to. deep=true also scans every base table.
 */
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var service = new IAUService();
    if (!service.hasUserAccess()) {
        response.setStatus(403);
        response.setBody({ error: { message: 'The x_2272235_iau.user role is required.' } });
        return;
    }
    var sysId = String(request.pathParams.sys_id || '').toLowerCase();
    if (!/^[0-9a-f]{32}$/.test(sysId)) {
        response.setStatus(400);
        response.setBody({ error: { message: 'A sys_id has 32 hexadecimal characters.' } });
        return;
    }
    var deep = String(request.queryParams.deep || '') === 'true';
    return service.findSysId(sysId, deep);
})(request, response);
