import axios from "axios";
import baseSetting from "@/app_settings/base_settings";

var contextInfoData;

export default get;

// returns pormise
function get() {
  return contextInfoData ? Promise.resolve(contextInfoData) : doRequest();
}

function doRequest() {
  // request URL
  const url = baseSetting.web.url + "/_api/contextinfo";

  // make request
  const request = axios({
    url: url,
    method: "POST",
    headers: { Accept: "application/json; odata=verbose" }
  });

  // save response
  request.then(response => {
    contextInfoData = response.data;
  });

  // return the requst
  return request;
}
