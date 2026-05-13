import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

export default {
  createProjectCode,
  getCodeList,
  getMyCodeList
};

async function getCodeList() {
  let restParams = {
    select: "*",
    order: "ID desc",
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.project_code.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getMyCodeList(userId) {
    let restParams = {
      select: "*",
      order: "ID desc",
      filter: "Author eq " + userId,
      //filter: "yr ge 2024",
      top: 5000,
      apiUrl: appSettings.list.project_code.apiUrl,
    };
  
    let listItems = await spRest.getItemsResults(restParams);
  
    return listItems;
  }

async function createProjectCode(
  project_title,
  initiative,
  project_code,
  start_year,
  cost_center,
  project_type,
  project_no,
  initiative_name
) {
  var formdata = {
    yr: 2025,
    project_title,
    initiative,
    project_code,
    start_year,
    cost_center,
    project_type,
    project_no,
    initiative_name
  };

  var params = _.extend({}, appSettings.list.project_code);

  params.data = formdata;

  return spRest.createListItem(params);
}
