/**
 * POST /api/x_2272235_iau/iau/script_runs   body: { "script": "...", "scope": "global" }
 * Writes the script-runner request to the system log and returns the scope sys_id that the
 * palette posts to Scripts - Background. Requires x_2272235_iau.power.
 */
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var service = new IAUService();
    var body = request.body && request.body.data ? request.body.data : {};
    var result = service.logScriptRun(body.script, body.scope);
    response.setStatus(result.status);
    if (!result.ok) {
        response.setBody({ error: { message: result.message } });
        return;
    }
    response.setBody({ scopeSysId: result.scopeSysId });
})(request, response);
