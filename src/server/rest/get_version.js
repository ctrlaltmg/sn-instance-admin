/**
 * GET /api/x_2272235_iau/iau/version
 * App version and a cache key for the palette UI Script. The global loader calls this
 * once per browser tab and adds the key to the script URL, because the platform serves
 * .jsdbx files with a one-year cache lifetime.
 */
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var service = new IAUService();
    if (!service.hasUserAccess()) {
        response.setStatus(403);
        response.setBody({ error: { message: 'The x_2272235_iau.user role is required.' } });
        return;
    }
    return { version: IAUService.VERSION, cacheKey: service.getCacheKey() };
})(request, response);
