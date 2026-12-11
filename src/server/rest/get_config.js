/**
 * GET /api/x_2272235_iau/iau/config
 * Team commands, feature flags and the caller's access level for the palette.
 */
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var service = new IAUService();
    if (!service.hasUserAccess()) {
        response.setStatus(403);
        response.setBody({ error: { message: 'The x_2272235_iau.user role is required.' } });
        return;
    }
    return service.getConfig();
})(request, response);
