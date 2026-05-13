/**
 * Model Data - Application Configuration
 */

import _each from "lodash/each";
import _map from "lodash/map";
import spRest from "@/lib/sp_rest/sp_rest";
import spRestUtils from "@/lib/sp_rest/sp_rest_utils";
import spUser from "@/sp_user/sp_user";

var _result;

export default get;

function get(listInfo) {
  if (_result) {
    // use previous result
    Promise.resolve(_result);
  }

  // build
  return build(listInfo);
}

function build(listInfo) {
  var p, queryParams;

  queryParams = {
    apiUrl: listInfo.apiUrl,
    select: "*," + spRestUtils.buildUserFieldSelectorForRestQuery(["User0", "UserMultiple"]),
    expand: "User0,UserMultiple",
  };

  p = new Promise((resolve, reject) => {
    spRest
      .getItems(queryParams)
      .then((response) => {
        // parse to configuration object
        var parsedConfig = parse(response.data.d.results);

        // save result
        _result = parsedConfig;

        // resolve with parsed items
        resolve(_result);
      })
      .catch(reject);
  });

  return p;
}

/**
 *
 * @param {Object[]} collListItem
 * @returns {Object} An object with 'Title' as properties
 */
function parse(collListItem) {
  var parsedValue = {};

  _each(collListItem, (listItem) => {
    parsedValue[listItem.Title] = getApplicableValue(listItem);
  });

  return parsedValue;

  function getApplicableValue(listItem) {
    if (listItem.ValueField === "Text") {
      return listItem.Text;
    }

    if (listItem.ValueField === "Multi Line Text") {
      return listItem.TextMultiLine;
    }

    if (listItem.ValueField === "HTML") {
      return listItem.HTML;
    }

    if (listItem.ValueField === "Number") {
      return listItem.Number;
    }

    if (listItem.ValueField === "User") {
      return spUser.parseSPUserField(listItem.User);
    }

    if (listItem.ValueField === "Multiple User") {
      debugger;
      //  return _map(listItem.UserMultipleId.results, spUser.parseSPUserField);

      return listItem.UserMultipleId.results;
    }
  }
}
