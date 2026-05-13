import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

import fileNameHelper from "./fileName";

export default {
  createUpdateCluster,
  getClusterCSEByID,
  saveAttachment,
  getRequestFiles,
  deleteAttachment,
  getOngoingClusterList,
  getAllOngoingClusterList
};

async function getOngoingClusterList(userId) {
    let restParams = {
      select: "*",
      order: "ID desc",
      filter: "Author eq " + userId,
      //filter: "yr ge 2024",
      top: 5000,
      apiUrl: appSettings.list.cse_cluster.apiUrl,
    };
  
    let listItems = await spRest.getItemsResults(restParams);
  
    return listItems;
  }

  async function getAllOngoingClusterList(userId) {
    let restParams = {
      select: "*,sub_by/Title",
      order: "ID desc",
      expand: "sub_by",
      //filter: "yr ge 2024",
      top: 5000,
      apiUrl: appSettings.list.cse_cluster.apiUrl,
    };
  
    let listItems = await spRest.getItemsResults(restParams);
  
    return listItems;
  }

async function getClusterCSEByID(Id) {
  let restParams = {
    select: "*",
    filter: "ID eq " + Id,
    apiUrl: appSettings.list.cse_cluster.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function createUpdateCluster(
  ID,
  isSubmit,
  center,
  project,
  activity_status,
  outcome,
  source,
  source_details,
  class_conducted,
  student_supervised,
  papers_published,
  objectives,
  team_member,
  assets,
  collaboration_type
) {
  var formdata = {
    yr: 2024,
    isSubmit: isSubmit,
    center,
    project,
    activity_status,
    outcome,
    source,
    source_details,
    class_conducted,
    student_supervised,
    papers_published,
    objectives,
    team_member,
    assets,
    collaboration_type
  };

  var params = _.extend({}, appSettings.list.cse_cluster);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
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
      apiUrl: appSettings.list.cse_cluster.apiUrl,
      fileName: uniqueFileName,
      buffer: attachItem.buffer,
    };
  
    let attachedFile = await spRest.fileAttachment(restParams);
  
    collUsedNames.push(uniqueFileName);
  
    return collUsedNames;
  }

  async function getRequestFiles(Id) {
    let restParams = {
      Id: Id,
      apiUrl: appSettings.list.cse_cluster.apiUrl,
    };
  
    let listItems = await spRest.getFileAttachments(restParams);
  
    return listItems;
  }

  async function deleteAttachment(Id, fileName) {
    let restParams = {
      Id: Id,
      apiUrl: appSettings.list.cse_cluster.apiUrl,
      fileName: fileName,
    };
  
    let listItems = await spRest.deleteFileAattachment(restParams);
  
    return listItems;
  }
