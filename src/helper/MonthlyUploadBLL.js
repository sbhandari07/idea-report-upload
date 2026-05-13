import appSettings from "../monthly_app_settings";
import spRest from "../sp_rest/sp_rest";
var $ = require('jquery');

export default {
    getDocNo,
    saveDocument,
    updateMetadata,
    getDocument,
    checkOutDocument,
    checkInDocument,
    getConfiguration,
    getCoreDocNo,
    getDocumentDownload,
    saveEmptyWordDocument,
    getProject
}


function getProject() {


    var params,
        d = $.Deferred();

    params = $.extend({}, appSettings.list.project);

    params.select = "*"

    spRest
        .getItems(params)
        .then(function (data) {


            // parse items
            var parsedItems = data.data.d.results;

            // resolve with parsed items
            d.resolve(parsedItems);
        })
        .catch(d.fail);

    return d;
}

function getDocNo(filter) {


    var params,
        d = $.Deferred();

    params = $.extend({}, appSettings.list.document);

    params.select = "*"

    params.filter = "center eq '" + filter.center + "' and program eq '" + filter.program + "' and documenttype eq '" + filter.documenttype + "'";


    spRest
        .getItems(params)
        .then(function (data) {


            // parse items
            var parsedItems = data.data.d.results.length + 1;

            // resolve with parsed items
            d.resolve(parsedItems);
        })
        .catch(d.fail);

    return d;
}

function getCoreDocNo(instrument) {

    var params,
        d = $.Deferred();

    params = $.extend({}, appSettings.list.document);

    params.select = "*"

    params.filter = "instrument eq '" + instrument + "'";

    spRest
        .getItems(params)
        .then(function (data) {

            // parse items
            var parsedItems = data.data.d.results.length + 1;

            // resolve with parsed items
            d.resolve(parsedItems);
        })
        .catch(d.fail);

    return d;
}

function getConfiguration() {


    var params,
        d = $.Deferred();

    params = $.extend({}, appSettings.list.configuration);

    params.select = "*"


    spRest
        .getItems(params)
        .then(function (data) {

            // parse items
            var parsedItems = data.data.d.results;

            // resolve with parsed items
            d.resolve(parsedItems);
        })
        .catch(d.fail);

    return d;
}

function getDocument(filename) {


    var params,
        d = $.Deferred();

    params = $.extend({}, appSettings.list.document);


    params.fileurl = "/sites/QEERI/App-pnp/Shared%20Documents/" + filename;


    spRest
        .getDocument(params)
        .then(function (data) {

            // parse items
            var parsedItems = data.data.d;

            // resolve with parsed items
            d.resolve(parsedItems);
        })
        .catch(function (error) {

            var er = ''

            d.resolve(er);
        });

    return d;
}

function getDocumentDownload(filename) {


    var params,
        d = $.Deferred();

    params = $.extend({}, appSettings.list.document);


    params.fileurl = "/sites/QEERI/TestSite/Shared%20Documents/" + filename;


    spRest
        .getDocumentByte(params)
        .then(function (data) {

           
            // parse items
            var parsedItems = data.data;

            // resolve with parsed items
            d.resolve(parsedItems);
        })
        .catch(function (error) {

            var er = ''

            d.resolve(er);
        });

    return d;
}

function updateMetadata(fileurl, formData) {
    var listItemPair,
        params;


    // convert list list tiem properties with values
    // listItemPair = _.pick(convertToListItemPair(formData), _END_USER_SP_FIELDS);

    // build params for spRest
    params = $.extend({}, appSettings.list.document);

    params.data = formData;
    params.fileUrl = fileurl;

    return spRest.updateDocumentItem(params);
}

function checkOutDocument(fileurl) {
    var params;


    // convert list list tiem properties with values
    // listItemPair = _.pick(convertToListItemPair(formData), _END_USER_SP_FIELDS);

    // build params for spRest
    params = $.extend({}, appSettings.list.document);

    params.fileUrl = fileurl;

    return spRest.fileCheckout(params);
}

function checkInDocument(fileurl) {
    var params;


    // convert list list tiem properties with values
    // listItemPair = _.pick(convertToListItemPair(formData), _END_USER_SP_FIELDS);

    // build params for spRest
    params = $.extend({}, appSettings.list.document);

    params.fileUrl = fileurl;

    return spRest.fileCheckin(params);
}

function saveDocument(file) {
    // deferred to return
    var defSaveAttachments = $.Deferred();
    var params;

    params = $.extend({}, appSettings.list.document, {

        fileName: file.name,
        buffer: file.buffer
    });
    spRest.fileSpUpload(params).then(function (data) {
        // success

        var filedata = data;

        // all attachments are done!
        defSaveAttachments.resolve(filedata);

    });




    return defSaveAttachments.promise();




}

function saveEmptyWordDocument(filename) {
    // deferred to return
    var defSaveAttachments = $.Deferred();
    var params;

    params = $.extend({}, appSettings.list.document, {

        fileName: filename
    });
    spRest.emptyFileSpUpload(params).then(function (data) {
        // success

        var filedata = data;

        // all attachments are done!
        defSaveAttachments.resolve(filedata);

    });




    return defSaveAttachments.promise();




}