import moment from "moment";
import axios from "axios";
import appSettings from "../app_settings/base_settings";

var digestRequest = new DigestRequest();

export default getDigestKey;

function getDigestKey() {
  const p = new Promise((resolve, reject) => {
    digestRequest.request().then(function(response) {
      var digestKey = response.data.d.GetContextWebInformation.FormDigestValue;
      resolve(digestKey);
    }).catch((err) => {
      reject(err);
    });
  });

  return p;
}

function DigestRequest() {
  var requestTime,
    expireTime,
    previousRequest,
    self = this;

  requestTime = moment();  

  expireTime = requestTime.clone();

  self.request = contextRequest;

  function contextRequest() {
    var req;

    if (typeof previousRequest === "undefined" || isTimeExpired()) {
      req = axios({
        url: appSettings.web.url + "/_api/contextinfo",
        method: "POST",
        headers: { Accept: "application/json; odata=verbose" }
      });

      // Update request time
      requestTime = moment();

      req.then(function(response) {

        
        var expireSeconds =
          response.data.d.GetContextWebInformation.FormDigestTimeoutSeconds;

        // Set expire time
        expireTime = requestTime.clone().add(expireSeconds, "seconds");
      });

      // Set new previous request
      previousRequest = req;
    } else {
      // use previous request
      req = previousRequest;
    }

    return req;
  }

  function isTimeExpired() {
    // Get difference in minutes between current time and exprire time
    var minutes = moment.duration(expireTime.diff(moment())).minutes();

    if (minutes <= 1) {
     // console.log("Digest expried");
      return true;
    } else {
     // console.log("Using old digest, still have " + minutes + " minutes to expire");
      return false;
    }
  }
}
