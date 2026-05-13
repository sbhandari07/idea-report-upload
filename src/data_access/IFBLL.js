import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

import fileNameHelper from "./fileName";

export default {
  createUpdateIF,
  saveOPAttachment,
  getOPRequestFiles,
  deleteOPAttachment,
  getIFByID,
  getIFList,
  getAllIFList
};

async function getAllIFList() {
  let restParams = {
    select: "*",
    order: "ID desc",
    //filter: "yr ge 2024",
    top: 5000,
    apiUrl: appSettings.list.initiative_template.apiUrl,
  };

  let listItems = await spRest.getItemsResults(restParams);

  return listItems;
}

async function getIFList(userId) {
    let restParams = {
      select: "*",
      order: "ID desc",
      filter: "Author eq " + userId,
      //filter: "yr ge 2024",
      top: 5000,
      apiUrl: appSettings.list.initiative_template.apiUrl,
    };
  
    let listItems = await spRest.getItemsResults(restParams);
  
    return listItems;
  }

async function getIFByID(Id) {
    let restParams = {
      select: "*",
      filter: "ID eq " + Id,
      apiUrl: appSettings.list.initiative_template.apiUrl,
    };
  
    let listItems = await spRest.getItemsResults(restParams);
  
    return listItems;
  }

async function createUpdateIF(
  ID,
  isSubmit,
  initiative_name,
  initiative_description,
  collFA,
  timeline,
  strategic_alignment,
  ref_nds,
  nds_description,
  scientific_impact,
  economic_impact,
  env_soc_impact,
  policy_impact,
  colldeliverables,
  collWF,
  collBudget,
  colCC,
  colNS,
  colREV,
  principle,
  outcome,
  link_other_initiative,
  potential
) {
  var formdata = {
    yr: 2024,
    isSubmit: isSubmit,
    initiative_name,
    initiative_description,
    collFA,
    timeline,
    strategic_alignment,
    ref_nds,
    nds_description,
    scientific_impact,
    economic_impact,
    env_soc_impact,
    policy_impact,
    colldeliverables,
    collWF,
    collBudget,
    colCC,
    colNS,
    colREV,
    principle,
    outcome,
    link_other_initiative,
    potential,
  };

  var params = _.extend({}, appSettings.list.initiative_template);

  params.data = formdata;

  if (ID == 0) {
    return spRest.createListItem(params);
  } else {
    params.Id = ID;

    return spRest.updateListItem(params);
  }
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
    apiUrl: appSettings.list.initiative_template.apiUrl,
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
    apiUrl: appSettings.list.initiative_template.apiUrl,
  };

  let listItems = await spRest.getFileAttachments(restParams);

  return listItems;
}

async function deleteOPAttachment(Id, fileName) {
  let restParams = {
    Id: Id,
    apiUrl: appSettings.list.initiative_template.apiUrl,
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
