import spRest from "./sp_rest";
import appSettings from "@/app_settings/base_settings";
import _ from "lodash";

export { sendEmail };

function sendEmail(params) {
  var requestUrl, mailParams, mailPostData;

  // Request URL
  requestUrl = appSettings.web.url + "/_api/SP.Utilities.Utility.SendEmail";

  mailParams = _.extend({}, params);

  if (_.isString(mailParams.to)) {
    // make 'to' address as an array
    mailParams.to = [mailParams.to];
  }

  if (_.isString(mailParams.cc)) {
    mailParams.cc = [mailParams.cc];
  }

  mailPostData = {
    properties: {
      __metadata: {
        type: "SP.Utilities.EmailProperties"
      },
     // From: mailParams.from,
      To: {
        results: mailParams.to
      },
      Subject: mailParams.subject,
      Body: applyMessageWrapper(mailParams.body)
    }
  };

  // Include CC
  if (mailParams.cc) {
    mailPostData.properties.CC = {
      results: mailParams.cc
    };
  }

  return spRest.postRequestWithData({
    url: requestUrl,
    data: mailPostData
  });

  function applyMessageWrapper(sourceHtmlMessage) {
    // create a `div` element with styles
    // to wrap
    var wrapperElement = document.createElement("div"),
      resultHtml;

    wrapperElement.setAttribute(
      "style",
      `
            font-family: "Century Gothic","Segoe UI","Segoe",Tahoma,Helvetica,Arial,sans-serif;
            font-size:13px;
            color:#333;
        `
    );

    // put source HTML message in wrapper
    wrapperElement.innerHTML = sourceHtmlMessage;

    // get final HTML for message including wrapper
    resultHtml = wrapperElement.outerHTML;

    // clear wrapper element
    wrapperElement = void 0;

    // return final build HTML
    return resultHtml;
  }
}
