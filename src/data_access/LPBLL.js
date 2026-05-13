import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

import fileNameHelper from "./fileName";

export default {
  createUpdateLP,
  getLPList,
  getLPListByCoordinator,
  getLPByID,
  getLabMaster,
  createUpdatePostLP,
  getAllLPList,
  getLabList,
  getAllPFList,
  saveOPAttachment,
  getOPRequestFiles,
  deleteOPAttachment,
  createWFTask,
  getTaskByTaskID,
  getAllTaskByLPRequest,
  updateWFTask,
  updateWFLPRequest,
  updateApproval,
  getAllLabProjectList,
  getAllTaskByUser,
  updateSBApproval,
  updateLPReturn,
  createMailQueue
};

async function createMailQueue(item) {
  var params = _.extend({}, appSettings.list.MailQueue);

  params.data = item;

  return spRest.createListItem(params);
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

  var params = _.extend({}, appSettings.list.lp_approval_task);

  params.data = formdata;

  return spRest.createListItem(params);
}

async function getAllTaskByUser(Id) {
  let restParams = {
    select: "*,assigned_to/ID,assigned_to/Title,assigned_to/EMail",
    expand: "assigned_to",
    filter: "assigned_toId eq " + Id,
    top: 5000,
    apiUrl: appSettings.list.lp_approval_task.apiUrl,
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

  var params = _.extend({}, appSettings.list.lp_approval_task);

  params.data = formdata;

  params.Id = ID;

  return spRest.updateListItem(params);
}

async function getTaskByTaskID(Id) {
  let restParams = {
    select: "*,assigned_to/ID,assigned_to/Title,assigned_to/EMail",
    expand: "assigned_to",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.lp_approval_task.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllTaskByLPRequest(Id) {
  let restParams = {
    select: "*,assigned_to/ID,assigned_to/Title,assigned_to/EMail",
    expand: "assigned_to",
    top: 5000,
    filter: "project_req_id eq " + Id,
    apiUrl: appSettings.list.lp_approval_task.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function updateWFLPRequest(requestId, wf_task_id, current_stage) {
  var formdata = {};

  formdata.wf_task_id = wf_task_id;

  formdata.current_stage = current_stage;

  var params = _.extend({}, appSettings.list.lab_project);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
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

  var params = _.extend({}, appSettings.list.lab_project);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function updateSBApproval(
  status,
  requestId,
  comments,
  current_stage,
  wf_task_id,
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

  var params = _.extend({}, appSettings.list.lab_project);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function updateLPReturn(id, payload) {
  var params = _.extend({}, appSettings.list.lab_project);

  params.data = payload;

  params.Id = id;

  return spRest.updateListItem(params);
}

async function createUpdateLP(
  ID,
  isSubmit,
  lab,
  thematic,
  thematic_area,
  project_title,
  work_type,
  service_associated,
  associated_project,
  wt_description,
  wt_start_dt,
  wt_end_dt,
  priority_level,
  client_company,
  client_contact,
  client_email,
  revenue_amt,
  service_focalpoint,
  test_area,
  test_equipment,
  resources_needed,
  eng_requirements,
  est_total_budget,
  data_reporting,
  lab_equipment,
  pi_name,
  collWP,
  colldeliverables,
  collBudget,
  colCC,
  colNS,
  wp_no,
  approver,
  approval_status,
  main_lab,
  team_member,
  wf_task_id,
  current_stage,
  wf_id,
) {
  var formdata = {
    yr: 2025,
    isSubmit: isSubmit,
    lab,
    thematic,
    thematic_area,
    project_title,
    work_type,
    service_associated,
    associated_project,
    wt_description,
    wt_start_dt,
    wt_end_dt,
    priority_level,
    client_company,
    client_contact,
    client_email,
    revenue_amt,
    service_focalpoint,
    test_area,
    test_equipment,
    resources_needed,
    eng_requirements,
    est_total_budget,
    data_reporting,
    lab_equipment,
    pi_name,
    collWP,
    colldeliverables,
    collBudget,
    colCC,
    colNS,
    wp_no,
    main_lab,
    team_member,
    wf_task_id,
    current_stage,
    wf_id,
  };

  debugger;

  if (approver > 0) {
    formdata.coordinatorId = approver;
  }

  if (isSubmit == "Yes") {
    formdata.approval_status = approval_status;

    //  formdata.approvaltask = "Approver 1";
    //  formdata.approver1Status = "Pending";
    //  formdata.approver2Status = "";
  }

  var params = _.extend({}, appSettings.list.lab_project);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}

async function getLPList(userId) {
  let restParams = {
    select: "*,Author/ID,Author/Title,Author/EMail",
    expand: "Author",
    order: "ID desc",
    filter: "Author eq " + userId,
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.lab_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getLPListByCoordinator(userId) {
  let restParams = {
    select: "*,coordinator/ID,Author/ID,Author/Title,Author/EMail",
    expand: "coordinator,Author",
    order: "ID desc",
    filter: "isSubmit eq 'Yes'",
    top: 5000,
    apiUrl: appSettings.list.lab_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getLPByID(Id) {
  let restParams = {
    select: "*,coordinator/ID,Author/ID,Author/Title,Author/EMail",
    expand: "coordinator,Author",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.lab_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getLabMaster() {
  let restParams = {
    select: "*,Approver/ID,Approver/Title,Approver/EMail",
    // order: "ID desc",
    expand: "Approver",
    top: 5000,
    apiUrl: appSettings.list.lab_master.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

// async function updateApproval(status, requestId, comments, approvaltask) {
//   var formdata = {};

//   if (approvaltask == "Approver 1") {
//     if (status == "Approved") {
//       formdata.approvaltask = "Approver 2";
//       formdata.approver1Status = "Approved";
//       formdata.approver2Status = "Pending";
//     } else {
//       formdata.approval_status = "Rejected";
//       formdata.isSubmit = "No";
//       formdata.approvaltask = "";
//       formdata.approver1Status = "Rework";
//     }

//     formdata.approver1Comments = comments;
//   } else {
//     if (status == "Approved") {
//       formdata.approvaltask = "";
//       formdata.approver2Status = "Approved";
//       formdata.approval_status = "Approved";
//     } else {
//       formdata.approval_status = "Rejected";
//       formdata.isSubmit = "No";
//       formdata.approvaltask = "";
//       formdata.approver2Status = "Rework";
//     }

//     formdata.approver2Comments = comments;
//   }

//   var params = _.extend({}, appSettings.list.lab_project);

//   params.data = formdata;

//   params.Id = requestId;

//   return spRest.updateListItem(params);
// }

async function createUpdatePostLP(
  ID,
  isSubmit,
  lab,
  thematic,
  thematic_area,
  project_title,
  work_type,
  service_associated,
  associated_project,
  wt_description,
  wt_start_dt,
  wt_end_dt,
  priority_level,
  client_company,
  client_contact,
  client_email,
  revenue_amt,
  service_focalpoint,
  test_area,
  test_equipment,
  resources_needed,
  eng_requirements,
  est_total_budget,
  data_reporting,
  lab_equipment,
  pi_name,
  collWP,
  colldeliverables,
  collBudget,
  colCC,
  colNS,
  wp_no,
  approver,
) {
  var formdata = {
    yr: 2025,
    lab,
    thematic,
    thematic_area,
    project_title,
    work_type,
    service_associated,
    associated_project,
    wt_description,
    wt_start_dt,
    wt_end_dt,
    priority_level,
    client_company,
    client_contact,
    client_email,
    revenue_amt,
    service_focalpoint,
    test_area,
    test_equipment,
    resources_needed,
    eng_requirements,
    est_total_budget,
    data_reporting,
    lab_equipment,
    pi_name,
    collWP,
    colldeliverables,
    collBudget,
    colCC,
    colNS,
    wp_no,
  };

  if (approver > 0) {
    formdata.coordinatorId = approver;
  }

  var params = _.extend({}, appSettings.list.lab_project);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}

async function getAllLPList() {
  let restParams = {
    select: "*,coordinator/ID,Author/ID,Author/Title,Author/EMail",
    order: "Modified desc",
    filter: "approval_status eq 'Approved' and isDeleted eq 'No'",
    top: 5000,
    apiUrl: appSettings.list.lab_project.apiUrl,
    expand: "coordinator,Author",
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllLabProjectList() {
  let restParams = {
    select: "*",
    order: "Modified desc",
    top: 5000,
    apiUrl: appSettings.list.lab_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getLabList() {
  let restParams = {
    select: "*",
    top: 5000,
    apiUrl: appSettings.list.lab_list.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllPFList() {
  let restParams = {
    select: "*",
    order: "ID desc",
    filter: "isDeleted eq 'No'",
    top: 5000,
    apiUrl: appSettings.list.project_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function saveOPAttachment(Id, collAttachmentsToAdd) {
  var collUsedNames = [];

  let getAllAttachment = await getOPRequestFiles(Id);

  // get list of file name from existing attachments
  collUsedNames = _.map(getAllAttachment.data.d.results, function(
    attachmentItem,
  ) {
    return attachmentItem.FileName;
  });

  var attachItem, uniqueFileName, params;

  // reference to attachment item
  attachItem = collAttachmentsToAdd;

  uniqueFileName = generateUniqueName(attachItem.name, collUsedNames);

  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.lab_project.apiUrl,
    fileName: uniqueFileName,
    buffer: attachItem.buffer,
  };

  let attachedFile = await spRest.fileAttachment(restParams);

  collUsedNames.push(uniqueFileName);

  return collUsedNames;
}

async function getOPRequestFiles(Id) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.lab_project.apiUrl,
  };

  let listItems = await spRest.getFileAttachments(restParams);

  return listItems;
}

async function deleteOPAttachment(Id, fileName) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.lab_project.apiUrl,
    fileName: fileName,
  };

  let listItems = await spRest.deleteFileAattachment(restParams);

  return listItems;
}

// ensures file has unique name
// to resolve conflict, suffix numeric number
function generateUniqueName(checkName, collUsedNames) {
  // counting
  var count;

  // new file name
  var generatedFileName; // this needs to be build

  // fix to a proper file name
  var safeFileName, safeFileNameAndExtension;

  safeFileName = fileNameHelper.getSafeFileName(checkName);

  if (!isFileNameInUse(safeFileName)) {
    // this is unique name
    return safeFileName;
  }

  // safe safe file name and extesion
  safeFileNameAndExtension = fileNameHelper.getFileNameAndExtension(
    safeFileName,
  );

  // build a unique name by suffix a number
  for (count = 1; true; count++) {
    generatedFileName =
      safeFileNameAndExtension.name +
      "_" +
      count +
      "." +
      safeFileNameAndExtension.ext;

    if (isFileNameInUse(generatedFileName)) {
      // continue
    } else {
      // exit loop, no more check required
      break;
    }
  }

  // return generated file name
  return generatedFileName;

  // returns true or false if file name already used
  // (in collection)
  function isFileNameInUse(fileName) {
    return _.indexOf(collUsedNames, fileName) >= 0;
  }
}
