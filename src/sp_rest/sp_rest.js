import axios from "axios";
import spRequestDigest from "./sp_request_digest";
import _ from "lodash";

var GET_HEADER = {
  Accept: "application/json; odata=verbose",
};

function builUrlQueryParams(params) {
  var queryParts = [];

  // add select part
  if (params.select) {
    queryParts.push("$select=" + params.select);
  }

  // add filter part
  if (params.filter) {
    queryParts.push("$filter=" + params.filter);
  }

  // add order
  if (params.order) {
    queryParts.push("$orderby=" + params.order);
  }

  // expand
  if (params.expand) {
    queryParts.push("$expand=" + params.expand);
  }

  // add top count
  if (params.top) {
    queryParts.push("$top=" + params.top);
  }

  return queryParts.join("&");
}

function buildUrl(params) {
  // Collection of query part of request
  var url,
    urlParts = [],
    queryParts = [];

  // add select part
  if (params.select) {
    queryParts.push("$select=" + params.select);
  }

  // add filter part
  if (params.filter) {
    queryParts.push("$filter=" + params.filter);
  }

  // add order
  if (params.order) {
    queryParts.push("$orderby=" + params.order);
  }

  // expand
  if (params.expand) {
    queryParts.push("$expand=" + params.expand);
  }

  // add top count
  if (params.top) {
    queryParts.push("$top=" + params.top);
  }

  urlParts = [params.apiUrl, "/items?", queryParts.join("&")];

  // Final build of URL
  url = urlParts.join("");

  return url;
}

// Build post header
function buildPostHeader() {
  const p = new Promise((resolve, reject) => {
    spRequestDigest()
      .then(function(digestKey) {
        resolve({
          Accept: "application/json; odata=verbose",
          "content-type": "application/json; odata=verbose",
          "X-RequestDigest": digestKey,
        });
      })
      .catch(reject);
  });

  return p;
}

// Expecting parameters:
// apiUrl -> list api url
// Id: List item id
// fileName --> file name
// buffer -> binary data
function fileAttachment(params) {
  var url =
    params.apiUrl +
    "/items(" +
    params.Id +
    ")/AttachmentFiles/add(FileName='" +
    params.fileName +
    "')";

  var p = new Promise((resolve, reject) => {
    buildPostHeader().then(function(postHeader) {
      var reqParams = {
        url: url,
        method: "POST",
        data: params.buffer,
        processData: false,
        headers: postHeader,
      };

      axios(reqParams)
        .then(function(response) {
          resolve(response.data);
        })
        .catch(reject);
    });
  }); // promise

  return p;
}

function fileSpUpload(params) {
  var url =
    params.apiDocUrl +
    "/rootfolder/files/add(url='" +
    params.fileName +
    "', overwrite=true)";

  var p = new Promise((resolve, reject) => {
    buildPostHeader().then(function(postHeader) {
      var reqParams = {
        url: url,
        method: "POST",
        data: params.buffer,
        processData: false,
        headers: postHeader,
      };

      axios(reqParams)
        .then(function(response) {
          resolve(response.data.d);
        })
        .catch(reject);
    });
  }); // promise

  return p;
}

function emptyFileSpUpload(params) {
  var url =
    params.apiDocUrl +
    "/rootfolder/files/add(url='" +
    params.fileName +
    "', overwrite=true)";

  var p = new Promise((resolve, reject) => {
    buildPostHeader().then(function(postHeader) {
      var reqParams = {
        url: url,
        method: "POST",
        data: "",
        processData: false,
        headers: postHeader,
      };

      axios(reqParams)
        .then(function(response) {
          resolve(response.data.d);
        })
        .catch(reject);
    });
  }); // promise

  return p;
}

function fileCheckout(params) {
  var url =
    params.apiDocUrl +
    "/rootfolder/files/getbyurl(url='" +
    params.fileUrl +
    "')/checkout";

  var p = new Promise((resolve, reject) => {
    buildPostHeader().then(function(postHeader) {
      var reqParams = {
        url: url,
        method: "POST",
        headers: postHeader,
      };

      axios(reqParams)
        .then(function(response) {
          resolve(response.data.d);
        })
        .catch(reject);
    });
  }); // promise

  return p;
}

async function fileCheckin(params) {
  var url, metaData, postHeader, requestParams;

  url =
    params.apiDocUrl +
    "/rootfolder/files/getbyurl(url='" +
    params.fileUrl +
    "')/checkin";

  metaData = {
    checkInType: 2,
    comment: "whatever",
  };

  postHeader = await buildUpdateListItemHeader();

  requestParams = {
    url: url,
    method: "POST",
    data: JSON.stringify(metaData),
    headers: postHeader,
  };

  return await axios(requestParams);
}

async function updateDocumentItem(params) {
  var url, metaData, newItemData, postHeader, requestParams;

  url =
    params.apiDocUrl +
    "/rootfolder/files/getbyurl(url='" +
    params.fileUrl +
    "')/listitemallfields";

  metaData = {
    __metadata: {
      type: `SP.ListItem`,
    },
  };

  // Ensure to append __metadata with list item data
  newItemData = _.extend({}, params.data, metaData);

  postHeader = await buildUpdateListItemHeader();

  requestParams = {
    url: url,
    method: "POST",
    data: JSON.stringify(newItemData),
    headers: postHeader,
  };

  return await axios(requestParams);
}

async function publishDocument(params) {
  var postHeader, requestParams;

  var url =
    params.siteurl +
    "/_api/web/GetFileByServerRelativeUrl('" +
    params.fileUrl +
    "')/CheckIn(comment='Publish Major Version',checkintype=1)";

  postHeader = await buildUpdateListItemHeader();

  requestParams = {
    url: url,
    method: "POST",
    headers: postHeader,
  };

  return await axios(requestParams);
}

function getFileAttachments(params) {
  var url = params.apiUrl + "/items(" + params.Id + ")/AttachmentFiles";
  return getRequest({
    url: url,
  });
}

function deleteFileAattachment(params) {
  var p = new Promise((resolve, reject) => {
    spRequestDigest()
      .then(function(digestKey) {
        // received digest key
        // perform deletion
        doDelete(digestKey)
          .then(resolve)
          .catch(reject);
      })
      .catch(reject);
  });

  return p;

  // perform deletion
  function doDelete(digestKey) {
    return axios({
      url: `${params.apiUrl}/items(${params.Id})/AttachmentFiles/getByFileName('${params.fileName}')`,
      method: "DELETE",
      headers: {
        "X-RequestDigest": digestKey,
      },
    });
  }
}

/**
 * Get list items by query '/items'
 * @param {Object} params - query parameters
 * @param {string} params.apiUrl - List API URL
 * @param {string} params.select - Select
 * @param {string} params.filter - Filter
 * @param {string} param.order - Order by (asc or desc)
 * @param {string} params.top - No. of item from top
 * @param {string} param.expand - String
 */
function getItems(params) {
  var req = axios({
    url: buildUrl(params),
    method: "GET",
    headers: GET_HEADER,
  });

  return req;
}

function getDocument(params) {
  var url =
    params.siteurl +
    "/_api/web/getfilebyserverrelativeurl('" +
    params.fileurl +
    "')/listItemAllFields?$select=*";

  var req = axios({
    url: url,
    method: "GET",
    headers: GET_HEADER,
  });

  return req;
}

function getDocumentByte(params) {
  var url =
    params.siteurl +
    "/_api/web/getfilebyserverrelativeurl('" +
    params.fileurl +
    "')/$value";

  var req = axios({
    url: url,
    method: "GET",
    headers: GET_HEADER,
    encoding: null,
  });

  return req;
}

async function getItemsResults(params) {
  var response = await getItems(params);
  return response.data.d.results;
}

function getItemsInFolder(params) {
  var postData = {
    query: {
      __metadata: {
        type: "SP.CamlQuery",
      },
      ViewXml: "<View></View>",
      FolderServerRelativeUrl: params.folderServerRelativeUrl,
    },
  };

  var queryParmters = builUrlQueryParams(params);

  var postPramas = {
    url: params.apiUrl + "/getItems?" + queryParmters,
    data: postData,
  };

  return postRequestWithData(postPramas);
}

function getRequest(params) {
  var req = axios({
    url: params.url,
    method: "GET",
    headers: GET_HEADER,
  });

  return req;
}

function postRequestWithData(params) {
  var p = new Promise(build);

  return p;

  function build(resolve, reject) {
    buildPostHeader().then(function(postHeader) {
      var reqParams;

      reqParams = {
        url: params.url,
        method: "POST",
        headers: postHeader,
      };

      // if data is passed
      if (typeof params.data !== "undefined" && params.data !== null) {
        reqParams.data = JSON.stringify(params.data);
      }

      axios(reqParams)
        .then(function(response) {
          resolve(response);
        })
        .catch(reject);
    });
  }
}

function postRequest(params) {
  var p = new Promise(build);

  return p;

  function build(resolve, reject) {
    buildPostHeader().then(function(postHeader) {
      var req = axios({
        url: params.url,
        method: "POST",
        headers: postHeader,
      });

      req
        .then(function(response) {
          resolve(response);
        })
        .catch(reject);
    });
  }
}

function createListItem(params) {
  var url, metaData, newItemData, p;

  url = params.apiUrl + "/items";

  metaData = {
    __metadata: {
      type: `SP.Data.${params.name}ListItem`,
    },
  };
  // Ensure to append __metadata with list item data
  newItemData = _.extend({}, params.data, metaData);

  p = new Promise((resolve, reject) => {
    buildPostHeader().then(function(postHeader) {
      var req, reqParams;

      reqParams = {
        url: url,
        method: "POST",
        data: JSON.stringify(newItemData),
        headers: postHeader,
      };

      req = axios(reqParams);

      req.then(resolve).catch(reject);
    });
  });

  return p;
}

function updateAuthor(params, newAuthorEmail) {
  var url, p;

  debugger;
  url = params.apiUrl + "/items(" + params.ID + ")/validateupdatelistitem";

  const personValue = `[{'Key':'i:0#.f|membership|${newAuthorEmail}'}]`;

  const body = {
    formValues: [
      { FieldName: "Author", FieldValue: personValue },
      // OPTIONAL: preserve Modified/Modified By by explicitly re-setting them
      // { FieldName: "Editor",   FieldValue: `[{'Key':'i:0#.f|membership|${currentEditorEmail}'}]` },
      // { FieldName: "Modified", FieldValue: "2025-08-01T06:00:00Z" }
    ],
    // Set true to overwrite the current version (no new version); false to create a new version
    bNewDocumentUpdate: true,
  };

  p = new Promise((resolve, reject) => {
    buildPostHeader().then(function(postHeader) {
      var req, reqParams;

      reqParams = {
        url: url,
        method: "POST",
        body: JSON.stringify(body),
        headers: postHeader,
      };

      req = axios(reqParams);

      req.then(resolve).catch(reject);
    });
  });

  return p;
}

function itemSendToRecycle(params) {
  var url = params.apiUrl + "/items(" + params.Id + ")/recycle()";

  return postRequest({
    url: url,
  });
}

function buildUpdateListItemHeader() {
  var p = new Promise((resolve, reject) => {
    buildPostHeader()
      .then(function(postHeader) {
        // append additional header info
        postHeader["IF-MATCH"] = "*";
        postHeader["X-Http-Method"] = "PATCH";

        resolve(postHeader);
      })
      .catch(reject);
  });

  return p;
}

async function updateListItem(params) {
  var url, metaData, newItemData, postHeader, requestParams;

  url = params.apiUrl + "/items(" + params.Id + ")";

  metaData = {
    __metadata: {
      type: `SP.Data.${params.name}ListItem`,
    },
  };

  // Ensure to append __metadata with list item data
  newItemData = _.extend({}, params.data, metaData);

  postHeader = await buildUpdateListItemHeader();

  requestParams = {
    url: url,
    method: "POST",
    data: JSON.stringify(newItemData),
    headers: postHeader,
  };

  return await axios(requestParams);
}

export default {
  buildUrl,
  getItems,
  getItemsResults,
  getItemsInFolder,
  getRequest,
  postRequest,
  postRequestWithData,
  createListItem,
  itemSendToRecycle,
  updateListItem,
  fileAttachment,
  getFileAttachments,
  deleteFileAattachment,
  fileSpUpload,
  updateDocumentItem,
  getDocument,
  publishDocument,
  fileCheckout,
  fileCheckin,
  getDocumentByte,
  emptyFileSpUpload,
  updateAuthor,
};
