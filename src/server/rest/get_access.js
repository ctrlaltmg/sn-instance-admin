/**
 * GET /api/x_2272235_iau/iau/access?table=incident&operation=read&sys_id=...&field=...&user=...
 * The ACLs and query business rules behind a user's access (IAUService.checkAccess).
 * Requires x_2272235_iau.user, and the caller must be able to read ACLs (admin, security_admin).
 */
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var service = new IAUService();
    if (!service.hasUserAccess()) {
        response.setStatus(403);
        response.setBody({ error: { message: 'The x_2272235_iau.user role is required.' } });
        return;
    }
    var params = request.queryParams;
    var first = function(name) { return params[name] ? String(params[name]) : ''; };
    var outcome = service.checkAccess({ table: first('table'), operation: first('operation'), sysId: first('sys_id'), field: first('field'), user: first('user') });
    response.setStatus(outcome.status);
    response.setBody(outcome.status === 200 ? outcome.result : { error: { message: outcome.message } });
})(request, response);
