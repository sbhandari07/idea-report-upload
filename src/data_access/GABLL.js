import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

export default {
  createUpdateGA,
  getGrantByID,
  getGrantList,
  getGrantByProject,
  getAllGrantList
};

async function getGrantByProject(projectId) {


  let restParams = {
    select: "*,Author/ID,Author/Title,Author/EMail",
    expand: "Author",
    order: "ID desc",
    filter: "isSubmit eq 'Yes' and QEERIProjectId eq " + projectId,   
    top: 5000,
    apiUrl: appSettings.list.grant_award.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getGrantList(userId) {
  let restParams = {
    select: "*,Author/ID,Author/Title,Author/EMail",
    expand: "Author",
    order: "ID desc",
    filter: "Author eq " + userId,
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.grant_award.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllGrantList() {
  let restParams = {
    select: "*,Author/ID,Author/Title,Author/EMail,LPI/ID,LPI/Title,LPI/EMail",
    filter: "isSubmit eq 'Yes' and isDeleted eq 'No'",
    expand: "Author,LPI",
    order: "ID desc",
    top: 5000,
    apiUrl: appSettings.list.grant_award.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}


async function getGrantByID(Id) {
  let restParams = {
    select:
      "*,Author/ID,Author/Title,Author/EMail,LPI/ID,LPI/EMail,LPI/Title",
    expand: "Author,LPI",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.grant_award.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createUpdateGA(
  ID,
  isSubmit,
  request_by,
  FundingAgency,
  CallName,
  ProjectName,
  ProjectCode,
  StartDate,
  EndDate,
  Years,
  TotalGrant,
  BudgetPersonnel,
  BudgetConsumables,
  BudgetEquipment,
  BudgetTravel,
  Abstract,
  LPIId,
  LPIInstitution,
  PIsJson,
  MembersJson, 
  InKindJson,
  budgetByYear,
  QEERIProjectId,
  link_project,
  lpi_details,
  budgetByYearNormalized,
  teamMembers
) {
  debugger;
  var formdata = {
    yr: 2025,
    isSubmit: isSubmit,
    request_byId: request_by,
    FundingAgency,
    CallName,
    ProjectName,
    ProjectCode,
    StartDate,
    EndDate,
    Years,
    TotalGrant,
    BudgetPersonnel,
    BudgetConsumables,
    BudgetEquipment,
    BudgetTravel,
    Abstract,
    LPIId,
    LPIInstitution,
    PIsJson,
    MembersJson,
    QEERIProjectId,
    InKindJson,
    budgetByYear,
    link_project,
    lpi_details,
    budgetByYearNormalized,
    teamMembers
  };

  var params = _.extend({}, appSettings.list.grant_award);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}
