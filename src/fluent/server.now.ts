/**
 * What runs on the instance: the Script Include and the Scripted REST API the palette calls.
 * The scripts stay plain JavaScript files in src/server, included as they are.
 */
import { RestApi, ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['iau_service'],
    name: 'IAUService',
    apiName: 'x_2272235_iau.IAUService',
    description: 'Server logic for the Instance Administrator Utilities REST API and ATF suite.',
    script: Now.include('../server/IAUService.js'),
    clientCallable: false,
    mobileCallable: false,
    active: true,
})

const JSON_OR_XML = 'application/json,application/xml,text/xml'

/** /api/x_2272235_iau/iau/... */
RestApi({
    $id: Now.ID['rest_api'],
    name: 'Instance Administrator Utilities',
    serviceId: 'iau',
    shortDescription: 'Configuration, sys_id lookup, access checks, update set additions and script-runner audit for the command palette.',
    enforceAcl: [],
    routes: [
        {
            $id: Now.ID['rest_config'],
            name: 'Get configuration',
            path: '/config',
            script: Now.include('../server/rest/get_config.js'),
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [],
        },
        {
            $id: Now.ID['rest_version'],
            name: 'Get version',
            path: '/version',
            script: Now.include('../server/rest/get_version.js'),
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [],
        },
        {
            $id: Now.ID['rest_sysid'],
            name: 'Find sys_id',
            path: '/sysid/{sys_id}',
            script: Now.include('../server/rest/get_sysid.js'),
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [],
        },
        {
            $id: Now.ID['rest_script_runs'],
            name: 'Log script run',
            path: '/script_runs',
            method: 'POST',
            script: Now.include('../server/rest/post_script_run.js'),
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [],
        },
        {
            $id: Now.ID['rest_access'],
            name: 'Check access',
            path: '/access',
            script: Now.include('../server/rest/get_access.js'),
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [],
        },
        {
            $id: Now.ID['rest_update_set_records'],
            name: 'Add records to the update set',
            path: '/update_set_records',
            method: 'POST',
            script: Now.include('../server/rest/post_update_set_records.js'),
            consumes: JSON_OR_XML,
            produces: JSON_OR_XML,
            enforceAcl: [],
        },
    ],
})
