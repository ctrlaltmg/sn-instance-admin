/**
 * POST /api/x_2272235_iau/iau/update_set_records   body: { "table": "sys_ui_action", "sys_ids": ["..."] }
 * Adds records to the caller's current update set (IAUService.addToUpdateSet, through the global
 * helper). Requires admin and x_2272235_iau.power.
 */
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var service = new IAUService();
    var body = request.body && request.body.data ? request.body.data : {};
    var outcome = service.addToUpdateSet(body.table, body.sys_ids);
    response.setStatus(outcome.status);
    response.setBody(outcome.result ? outcome.result : { error: { message: outcome.message } });
})(request, response);
