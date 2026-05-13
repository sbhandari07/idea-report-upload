import axios from "axios";
import baseSettings from "../../app_settings/base_settings";

var _savedData;

export default get;

function get() {
  return _savedData ? Promise.resolve(_savedData) : getByQuery();
}

function getByQuery() {
  // request URL
  const url = baseSettings.web.url + "/_api/Web/CurrentUser";

  const request = axios({
    url: url,
    method: "GET",
    headers: {
      Accept: "application/json; odata=verbose"
    }
  });

  const p = new Promise((resolve, reject) => {
    // save data
    request.then(response => {
      // save data
      _savedData = parseUserInfo(response.data);

      // resolve promise
      resolve(_savedData);
    });
  });

  // return request
  return p;
}

function parseUserInfo(sourceData) {  
  return {
    id: sourceData.d.Id,
    name: sourceData.d.Title,
    account: sourceData.d.LoginName,
    email: sourceData.d.Email
  };
}
