import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

export default {
  getInitiative,
  getInitiativeMaster,
  createUpdatePI,
  getPIByID,
  getPIList,
  getAllPFList,
  updateApproval,
  getPIListByCoordinator,
  createUpdatePostPI,
  getWFList,
  createWFTask,
  updateWFTask,
  getEmployee,
  getSRDList,
  getTaskByTaskID,
  updateWFProjectRequest,
  updateSBApproval,
  getAllTaskByUser,
  updateAdmin,
  updateRequestor,
  getAllTaskByProjectRequest,
  getBVList,
  getPIV1List,
  getPIV1ByID,
  createMailQueue,
  getAllPFV1List
};


async function createMailQueue(item) {
  var params = _.extend({}, appSettings.list.MailQueue);

  params.data = item;

  return spRest.createListItem(params);
}

async function getEmployee() {
  let restParams = {
    apiUrl: appSettings.list.users.apiUrl,
  };

  let listItems = await spRest.getGroupItemsResults(restParams);

  return listItems;
}

async function getSRDList() {
  let restParams = {
    select: "center,srd/ID,srd/EMail,srd/Title",
    order: "ID desc",
    expand: "srd",
    top: 5000,
    apiUrl: appSettings.list.srd_list.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getBVList() {
  let restParams = {
    select: "Exppl/ID,Exppl/EMail,Exppl/Title",
    expand: "Exppl",
    top: 5000,
    apiUrl: appSettings.list.bv_list.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getWFList() {
  let restParams = {
    select:
      "ID,wf_master_id,step,success_step,failed_step,is_wf_end,is_wf_start,assign_to",
    top: 5000,
    apiUrl: appSettings.list.workflow_details.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createWFTask(item) {
  var formdata = {
    wf_task_id: item.wf_task_id,
    project_req_id: item.project_req_id,
    assigned_toId: item.assigned_to,
    approval_status: item.approval_status,
    // comments: item.comments,
    // approval_date: item.approval_date,
  };

  var params = _.extend({}, appSettings.list.approval_task);

  params.data = formdata;

  return spRest.createListItem(params);
}

async function getTaskByTaskID(Id) {
  let restParams = {
    select: "*,assigned_to/ID,assigned_to/Title,assigned_to/EMail",
    expand: "assigned_to",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.approval_task.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllTaskByProjectRequest(Id) {
  let restParams = {
    select: "*,assigned_to/ID,assigned_to/Title,assigned_to/EMail",
    expand: "assigned_to",
    top: 5000,
    filter: "project_req_id eq " + Id,
    apiUrl: appSettings.list.approval_task.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllTaskByUser(Id) {
  let restParams = {
    select: "*,assigned_to/ID,assigned_to/Title,assigned_to/EMail",
    expand: "assigned_to",
    filter: "assigned_toId eq " + Id,
    top: 5000,
    apiUrl: appSettings.list.approval_task.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function updateWFTask(item, ID) {
  var formdata = {
    approval_status: item.approval_status,
    comments: item.comments,
    approval_date: item.approval_date,
  };

  var params = _.extend({}, appSettings.list.approval_task);

  params.data = formdata;

  params.Id = ID;

  return spRest.updateListItem(params);
}

async function getAllPFList() {
  let restParams = {
    select: "*,lpi/ID,lpi/EMail,lpi/Title",
    order: "ID desc",
    expand: "lpi",
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.project_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllPFV1List() {
  let restParams = {
    select: "*,lpi/ID,lpi/EMail,lpi/Title",
    order: "ID desc",
    expand: "lpi",
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.project_template_v1.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getInitiative() {
  let restParams = {
    select: "*",
    // order: "ID desc",
    top: 5000,
    apiUrl: appSettings.list.initiative_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getInitiativeMaster() {
  let restParams = {
    select: "*,coordinator/ID,coordinator/Title,coordinator/EMail",
    // order: "ID desc",
    expand: "coordinator",
    top: 5000,
    apiUrl: appSettings.list.initiative_master.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getPIList(userId) {
  let restParams = {
    select: "*,Author/ID,Author/Title,Author/EMail",
    expand: "Author",
    order: "ID desc",
    filter: "Author eq " + userId + " or lpiId eq " + userId,
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.project_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getPIV1List(userId) {
  let restParams = {
    select: "*,Author/ID,Author/Title,Author/EMail",
    expand: "Author",
    order: "ID desc",
   // filter: "Author eq " + userId,
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.project_template_v1.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getPIListByCoordinator(userId) {
  let restParams = {
    select: "*",
    order: "ID desc",
    filter:
      "coordinator eq " +
      userId +
      " or cordin1 eq " +
      userId +
      " or cordin2 eq " +
      userId,
    top: 5000,
    apiUrl: appSettings.list.project_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getPIByID(Id) {
  let restParams = {
    select:
      "*,coordinator/ID,Author/ID,Author/Title,Author/EMail,lpi/ID,lpi/EMail,lpi/Title",
    expand: "coordinator,Author,lpi",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.project_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getPIV1ByID(Id) {

  debugger;
  let restParams = {
    select:
      "*,coordinator/ID,Author/ID,Author/Title,Author/EMail,lpi/ID,lpi/EMail,lpi/Title",
    expand: "coordinator,Author,lpi",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.project_template_v1.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createUpdatePI(
  yr,
  ID,
  isSubmit,
  project_title,
  project_duration,
  project_status,
  project_description,
  initiative,
  current_knowledge,
  new_knowledge,
  team_member,
  collWP,
  ref_nds,
  nds_description,
  colldeliverables,
  collWF,
  collBudget,
  lab_equipment,
  collRisk,
  outcome,
  collKPI,
  link_other_initiative,
  project_start,
  project_end,
  ongoing_status,
  wp_no,
  colCC,
  colNS,
  colREV,
  coordinator,
  approval_status,
  lpi,
  wf_task_id,
  current_stage,
  wf_id,
  keywords,
  budgetRequirements,
  revenueRequirements,
  grantsAwarded,
  lab_project,
  ProjectObjectives,
  ProjectScope,
  collMilestones,
  project_acronym,
) {
  var formdata = {
    yr: yr,
    isSubmit: isSubmit,
    project_title,
    project_duration,
    project_status,
    project_description,
    initiative,
    current_knowledge,
    new_knowledge,
    team_member,
    collWP,
    ref_nds,
    nds_description,
    colldeliverables,
    collWF,
    collBudget,
    lab_equipment,
    collRisk,
    outcome,
    collKPI,
    link_other_initiative,
    project_start,
    project_end,
    ongoing_status,
    wp_no,
    colCC,
    colNS,
    colREV,
    lpiId: lpi,
    wf_task_id,
    current_stage,
    wf_id,
    keywords,
    budgetRequirements,
    revenueRequirements,
    grantsAwarded,
    lab_project,
    ProjectObjectives,
    ProjectScope,
    collMilestones,
    project_acronym
  };

  debugger;

  if (coordinator > 0) {
    formdata.coordinatorId = coordinator;
  }

  if (isSubmit == "Yes") {
    formdata.approval_status = approval_status;
  }

  var params = _.extend({}, appSettings.list.project_template);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}

async function updateApproval(status, requestId, comments) {
  var formdata = {};

  if (status == "Approved") {
    formdata.approval_status = "Approved";
  } else {
    formdata.approval_status = "Rejected";
    formdata.isSubmit = "No";
  }

  formdata.approval_comments = comments;

  formdata.current_stage = "";

  var params = _.extend({}, appSettings.list.project_template);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function updateRequestor(requestId, newAuthorEmail) {
  var formdata = {};

  var params = _.extend({}, appSettings.list.project_template);

  params.ID = requestId;

  return spRest.updateAuthor(params, newAuthorEmail);
}

async function updateAdmin(requestId) {
  var formdata = {};

  formdata.approval_status = "Pending";
  formdata.isSubmit = "No";

  formdata.current_stage = "";

  var params = _.extend({}, appSettings.list.project_template);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function updateSBApproval(
  status,
  requestId,
  comments,
  current_stage,
  wf_task_id
) {
  var formdata = {};

  if (status == "Approved") {
    formdata.approval_status = "Approved";
  } else {
    formdata.approval_status = "Rejected";
    formdata.isSubmit = "No";
  }

  formdata.current_stage = current_stage;
  formdata.wf_task_id = wf_task_id;

  formdata.approval_comments = comments;

  var params = _.extend({}, appSettings.list.project_template);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function updateWFProjectRequest(requestId, wf_task_id, current_stage) {
  var formdata = {};

  formdata.wf_task_id = wf_task_id;

  formdata.current_stage = current_stage;

  var params = _.extend({}, appSettings.list.project_template);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function createUpdatePostPI(
  ID,
  isSubmit,
  project_title,
  project_duration,
  project_status,
  project_description,
  initiative,
  current_knowledge,
  new_knowledge,
  team_member,
  collWP,
  ref_nds,
  nds_description,
  colldeliverables,
  collWF,
  collBudget,
  lab_equipment,
  collRisk,
  outcome,
  collKPI,
  link_other_initiative,
  project_start,
  project_end,
  ongoing_status,
  wp_no,
  colCC,
  colNS,
  colREV,
  coordinator,
  lpi,
  keywords
) {
  var formdata = {
    yr: 2024,
    project_title,
    project_duration,
    project_status,
    project_description,
    initiative,
    current_knowledge,
    new_knowledge,
    team_member,
    collWP,
    ref_nds,
    nds_description,
    colldeliverables,
    collWF,
    collBudget,
    lab_equipment,
    collRisk,
    outcome,
    collKPI,
    link_other_initiative,
    project_start,
    project_end,
    ongoing_status,
    wp_no,
    colCC,
    colNS,
    colREV,
    lpiId: lpi,
    keywords,
  };

  if (coordinator > 0) {
    formdata.coordinatorId = coordinator;
  }

  var params = _.extend({}, appSettings.list.project_template);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}
