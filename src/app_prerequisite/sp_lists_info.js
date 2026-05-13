/*
 returns list information
*/
import spRest from "@/lib/sp_rest/sp_rest";
import baseSetting from "@/app_settings/base_settings";
import _ from "lodash";

/**
 * Define lists to be included
 * name --> name to identify
 * spListName --> internal name of target list
 */
var _listsToInclude = [
  { name: "appConfig", spListName: "AppConfig" },
];

export default get;

async function get() {
  const result = await queryListsInfo(baseSetting.web.url);
  return result;
}

// query for all lists info
async function queryListsInfo(webUrl) {
  const queryUrl = `${webUrl}/_api/web/lists`;

  const response = await spRest.getRequest({ url: queryUrl });

  const allListInfo = parseListsInfo(response.data.d.results, webUrl);

  const requiredLists = includeRequiredListsOnly(allListInfo);

  return requiredLists;
}

// enumerate through each list info
// and return collection of object in format:
// {title:xxx , name:xxx, guid:xxx, apiUrl:'' _source:xxx}
function parseListsInfo(collListsInfo, webUrl) {
  var result;

  result = _.map(collListsInfo, function(listInfo) {
    return {
      title: listInfo.Title,
      name: getListName(listInfo),
      guid: listInfo.Id,
      apiUrl: `${webUrl}/_api/web/lists('${listInfo.Id}')`
      // uncomment following to reference to actual source
      // not reference because there is no known use of it as of now
      //_source: listInfo
    };
  });
  return result;
}

// returns internal name of list
// by reading property 'EntityTypeName'.
// and eliminating 'List' at end
// example: BudgetList => Buget
function getListName(listInfoItem) {
  var entityTypeName = listInfoItem.EntityTypeName;
  var entityTypeNameExcludedList;

  // ensure entity name is defined
  if (typeof entityTypeName !== "string") return;

  // if entity type name ends with `List`, it is a list
  // so exclude `List` at end
  if (entityTypeName.endsWith("List")) {
    entityTypeNameExcludedList = entityTypeName.substring(
      0,
      entityTypeName.length - 4
    );
  } else {
    entityTypeNameExcludedList = entityTypeName;
  }

  return entityTypeNameExcludedList;
}

// picks only list to include
function includeRequiredListsOnly(allListInfo) {
  var result = {};

  _.each(_listsToInclude, includeListItem => {
    var listInfoToInclude = _.find(allListInfo, {
      name: includeListItem.spListName
    });

    if (listInfoToInclude) {
      result[includeListItem.name] = listInfoToInclude;
    }
  });

  return result;
}
