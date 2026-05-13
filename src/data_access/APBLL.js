import appSettings from "../app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

import fileNameHelper from "./fileName";

export default {
  getMainProjectYER,
};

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


function getMainProjectYER(user_id) {
  return getMainProjectYERItems(user_id).then(buildMainYER);
}

async function getMainProjectYERItems(user_id) {
  return await Promise.all([
    getAllOGProjectList(user_id),
    projectYERAll(user_id),
    user_id
  ]);
}

function buildMainYER(allData) {
 

  var mArray = allData[0].filter(function(itm) {
    return itm.assign_to.results !== undefined;
  });

  var filteredArray = mArray.filter(function(itm) {
    return itm.assign_toId.results.includes(allData[2]);
  });

  

  var result = _.map(filteredArray, function(requestItem) {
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

      lpi:
        requestItem.lpi.Title !== undefined
          ? requestItem.lpi.Title
          : requestItem.Author.Title,

      deliverables: delivery,

      is_submitted: final_status,

      reviewId: user_review ? user_review.ID : 0,
    };

    return resultRequestItem;
  });

  return result;
}
