import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

import fileNameHelper from "./fileName";

export default {
  getUploadDocumenstByUser,
  getIdeaList,
  createUpdateIdea,
  getIdeaByID,
  saveAttachment,
  deleteAttachment,
  getRequestFiles,
  getAllIdeaList,
  getIdeaPresentation,
  getProject,
  createUpdateOngoingProject,
  saveOPAttachment,
  getOPRequestFiles,
  deleteOPAttachment,
  getOngoingProjectList,
  getonGoingProjectByID,
  getAllOPList,
  getAllOGProjectList,
  createUpdateProjectYER,
  getProjectYER,
  yerItemsByID,
  saveYERAttachment,
  getYERRequestFiles,
  deleteYERAttachment,
  getMainProjectYER,
  updateReturn,
  yerViewItemsByID,
};

async function updateReturn(requestId) {
  var formdata = {
    isSubmit: "No",
  };

  var params = _.extend({}, appSettings.list.projectYER);

  params.data = formdata;

  params.Id = requestId;

  return spRest.updateListItem(params);
}

async function yerItemsByID(id, userid) {
  let restParams = {
    select: "*",
    filter: "Author eq " + userid + " and projectId eq " + id,
    apiUrl: appSettings.list.projectYER.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function yerViewItemsByID(id, userid) {
  let restParams = {
    select: "*",
    filter: "projectId eq " + id,
    apiUrl: appSettings.list.projectYER.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

function getMainProjectYER(user_id) {
  return getMainProjectYERItems(user_id).then(buildMainYER);
}

async function getMainProjectYERItems(user_id) {
  return await Promise.all([
    getAllOGProjectList(user_id),
    projectYERAll(user_id),
  ]);
}

function buildMainYER(allData) {
  var result = _.map(allData[0], function(requestItem) {


    var project = JSON.parse(requestItem.project);

    var user_review = _.find(allData[1], { projectId: requestItem.ID });

    var final_status = "";

    var delivery = [];

    if (user_review == undefined) {
      final_status = "Not Started";
      delivery = JSON.parse(requestItem.deliverables_1);
    } else {
      if (user_review.isSubmit == "Yes") {
        final_status = "Completed";
      } else {
        final_status = "In Progress";
      }

      if (user_review.deliverable) {
        delivery = JSON.parse(user_review.deliverable);
      } else {
        delivery = JSON.parse(requestItem.deliverables_1);
      }
    }

    var resultRequestItem = {
      category:
        project.Title == "Other" ? requestItem.other_category : project.Title,

      ID: requestItem.ID,

      source: requestItem.source,

      project_brief: requestItem.project_brief,

      applicable_project: requestItem.applicable_project,     

      lpi: requestItem.lpi.Title !== undefined ?  requestItem.lpi.Title : requestItem.Author.Title,

      deliverables: delivery,

      is_submitted: final_status,

      reviewId: user_review ? user_review.ID : 0,
    };

    return resultRequestItem;
  });

  return result;
}

async function projectYERAll(id) {
  let restParams = {
    select: "*",
    order: "ID desc",
    filter: "yr eq 2024",
    top: 5000,
    apiUrl: appSettings.list.projectYER.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

function getProjectYER(user_id) {
  return getProjectYERItems(user_id).then(buildYER);
}

async function getProjectYERItems(user_id) {
  return await Promise.all([
    getYERProjectList(user_id),
    projectYERByLogin(user_id),
  ]);
}

function buildYER(allData) {
  var result = _.map(allData[0], function(requestItem) {
    var project = JSON.parse(requestItem.project);

    var user_review = _.find(allData[1], { projectId: requestItem.ID });

    var final_status = "";

    if (user_review == undefined) {
      final_status = "Nos";
    } else {
      final_status = user_review.isSubmit;
    }

    var resultRequestItem = {
      category:
        project.Title == "Other" ? requestItem.other_category : project.Title,

      ID: requestItem.ID,

      source: requestItem.source,

      project_brief: requestItem.project_brief,

      applicable_project: requestItem.applicable_project,

      lpi: requestItem.lpi.Title !== undefined ?  requestItem.lpi.Title : requestItem.Author.Title,

      deliverables_1: JSON.parse(requestItem.deliverables_1),

      is_submitted: final_status,
    };

    return resultRequestItem;
  });

  return result;
}

async function getYERProjectList(user_id) {
  let restParams = {
    select: "*,Author/Title,lpi/Title",
    order: "ID desc",
    expand: "Author,lpi",
    // filter: "isSubmit eq 'Yes'",
    filter:
      "(Author eq " +
      user_id +
      " or lpi eq " +
      user_id +
      ") and isSubmit eq 'Yes'",
    top: 5000,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function projectYERByLogin(id) {
  let restParams = {
    select: "*",
    order: "ID desc",
    filter: "Author eq " + id + " and yr eq 2024",
    top: 5000,
    apiUrl: appSettings.list.projectYER.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createUpdateProjectYER(
  ID,
  isSubmit,
  project,
  projectId,
  progress_summary,
  team_performance,
  publication,
  invention,
  system,
  consulting,
  startup,
  grant,
  collaborators,
  task,
  risk,
  lessons_learned,
  deliverable,
  category
) {
  var formdata = {
    yr: 2024,
    isSubmit: isSubmit,
    project: project,
    projectId,
    progress_summary,
    team_performance,
    publication,
    invention,
    system,
    consulting,
    startup,
    grant,
    collaborators,
    task,
    risk,
    lessons_learned,
    deliverable,
    category,
  };

  var params = _.extend({}, appSettings.list.projectYER);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}

async function getAllOGProjectList() {
  let restParams = {
    select: "*,Author/Title,lpi/Title,assign_to/ID",
    order: "ID asc",
    expand: "Author,lpi,assign_to",
    filter: "isSubmit eq 'Yes'",
    top: 5000,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllOPList() {
  let restParams = {
    select: "*,Author/Title",
    order: "ID desc",
    expand: "Author",
    top: 5000,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getOngoingProjectList(userId) {
  let restParams = {
    select: "*",
    order: "ID desc",
    filter: "Author eq " + userId,
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getonGoingProjectByID(Id) {
  let restParams = {
    select: "*",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createUpdateOngoingProject(
  ID,
  isSubmit,
  program,
  project,
  project_brief,
  project_duration,
  start_date,
  end_date,
  deliverables_1,
  deliverables_2,
  team_member,
  applicable_project,
  comments,
  source,
  source_details,
  projectObjective,
  other_category
) {
  var formdata = {
    yr: 2024,
    isSubmit: isSubmit,
    program: program,
    project: project,
    project_brief: project_brief,
    project_duration: project_duration,
    start_date: start_date,
    end_date: end_date,
    deliverables_1: deliverables_1,
    deliverables_2: deliverables_2,
    team_member: team_member,
    applicable_project: applicable_project,
    comments: comments,
    source: source,
    source_details: source_details,
    projectObjective: projectObjective,
    other_category: other_category,
  };

  var params = _.extend({}, appSettings.list.ongoing_project);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}

async function getProject() {
  let restParams = {
    select: "*",
    // order: "ID desc",
    top: 5000,
    apiUrl: appSettings.list.project.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getUploadDocumenstByUser(userId) {
  let restParams = {
    select: "*,File/Name",
    expand: "File",
    order: "ID desc",
    filter: "yr ge 2024 and Author eq " + userId,
    top: 5000,
    apiUrl: appSettings.list.document.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getIdeaList(userId) {
  let restParams = {
    select: "*",
    order: "ID desc",
    filter: "yr ge 2024 and Author eq " + userId,
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.idea.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getAllIdeaList() {
  let restParams = {
    select: "*,Author/Title",
    order: "ID desc",
    expand: "Author",
    filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.idea.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createUpdateIdea(
  ID,
  title,
  form,
  brief_overview,
  need_idea,
  proposed_solution,
  technical_aspects,
  primary_deliverables,
  prospects_new_patents,
  success_vision,
  compelling_reasons,
  start_date,
  end_date,
  equipment_list,
  new_position,
  potential_collab,
  kpi,
  ref,
  team_member,
  isSubmit,
  idea_no,
  justification,
  budgetData,
  projectObjective
) {
  var formdata = {
    Title: title,
    yr: 2024,
    form: form,
    brief_overview: brief_overview,
    need_idea: need_idea,
    proposed_solution: proposed_solution,
    technical_aspects: technical_aspects,
    primary_deliverables: primary_deliverables,
    prospects_new_patents: prospects_new_patents,
    success_vision: success_vision,
    compelling_reasons: compelling_reasons,
    start_date: start_date,
    end_date: end_date,
    equipment_list: equipment_list,
    new_position: new_position,
    potential_collab: potential_collab,
    kpi: kpi,
    ref: ref,
    team_member: team_member,
    idea_no: idea_no,
    isSubmit: isSubmit,
    justification: justification,
    budgetData: budgetData,
    projectObjective: projectObjective,
  };

  var params = _.extend({}, appSettings.list.idea);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
}

async function getIdeaByID(Id) {
  let restParams = {
    select: "*",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.idea.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function saveAttachment(Id, collAttachmentsToAdd) {
  var collUsedNames = [];

  let getAllAttachment = await getRequestFiles(Id);

  // get list of file name from existing attachments
  collUsedNames = _.map(getAllAttachment.data.d.results, function(
    attachmentItem
  ) {
    return attachmentItem.FileName;
  });

  var attachItem, uniqueFileName, params;

  // reference to attachment item
  attachItem = collAttachmentsToAdd;

  uniqueFileName = generateUniqueName(attachItem.name, collUsedNames);

  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.idea.apiUrl,
    fileName: uniqueFileName,
    buffer: attachItem.buffer,
  };

  let attachedFile = await spRest.fileAttachment(restParams);

  collUsedNames.push(uniqueFileName);

  return collUsedNames;
}

async function deleteAttachment(Id, fileName) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.idea.apiUrl,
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
    safeFileName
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

async function getRequestFiles(Id) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.idea.apiUrl,
  };

  let listItems = await spRest.getFileAttachments(restParams);

  return listItems;
}

async function getIdeaPresentation(ideaId, doctype) {
  let restParams = {
    select: "ID,Title,File/Name",
    expand: "File",
    filter: "ideaId eq " + ideaId + " and documenttype eq '" + doctype + "'",
    apiUrl: appSettings.list.document.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function saveOPAttachment(Id, collAttachmentsToAdd) {
  var collUsedNames = [];

  let getAllAttachment = await getOPRequestFiles(Id);

  // get list of file name from existing attachments
  collUsedNames = _.map(getAllAttachment.data.d.results, function(
    attachmentItem
  ) {
    return attachmentItem.FileName;
  });

  var attachItem, uniqueFileName, params;

  // reference to attachment item
  attachItem = collAttachmentsToAdd;

  uniqueFileName = generateUniqueName(attachItem.name, collUsedNames);

  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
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
    apiUrl: appSettings.list.ongoing_project.apiUrl,
  };

  let listItems = await spRest.getFileAttachments(restParams);

  return listItems;
}

async function deleteOPAttachment(Id, fileName) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.ongoing_project.apiUrl,
    fileName: fileName,
  };

  let listItems = await spRest.deleteFileAattachment(restParams);

  return listItems;
}

async function saveYERAttachment(Id, collAttachmentsToAdd) {
  var collUsedNames = [];

  let getAllAttachment = await getYERRequestFiles(Id);

  // get list of file name from existing attachments
  collUsedNames = _.map(getAllAttachment.data.d.results, function(
    attachmentItem
  ) {
    return attachmentItem.FileName;
  });

  var attachItem, uniqueFileName, params;

  // reference to attachment item
  attachItem = collAttachmentsToAdd;

  uniqueFileName = generateUniqueName(attachItem.name, collUsedNames);

  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.projectYER.apiUrl,
    fileName: uniqueFileName,
    buffer: attachItem.buffer,
  };

  let attachedFile = await spRest.fileAttachment(restParams);

  collUsedNames.push(uniqueFileName);

  return collUsedNames;
}

async function getYERRequestFiles(Id) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.projectYER.apiUrl,
  };

  let listItems = await spRest.getFileAttachments(restParams);

  return listItems;
}

async function deleteYERAttachment(Id, fileName) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.projectYER.apiUrl,
    fileName: fileName,
  };

  let listItems = await spRest.deleteFileAattachment(restParams);

  return listItems;
}
