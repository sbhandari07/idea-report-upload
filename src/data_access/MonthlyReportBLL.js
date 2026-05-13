import appSettings from "../monthly_app_settings";
import spRest from "@/lib/sp_rest/sp_rest";

export default {
    getUploadDocumenstByUser,
    get,
    getReporting,
    getStaffDetails,
    getManagement
}

async function getUploadDocumenstByUser(userId) {

    let restParams = {
        select: "*,File/Name,Author/Title",
        expand: "File,Author",
        order: "ID desc",
        filter: "Author eq " + userId,
        top: 5000,
        apiUrl: appSettings.list.document.apiUrl
    };

    let listItems = await spRest.getItemsResults(restParams);

    return listItems;
}

async function getReporting(userId) {

    let restParams = {
        select: "*,staff/Title",
        order: "staff/Title asc",
        expand: "staff",
        filter: "manager eq " + userId,
        top: 5000,
        apiUrl: appSettings.list.staff_reporting.apiUrl
    };

    let listItems = await spRest.getItemsResults(restParams);

    return listItems;
}

async function getStaffDetails(userId) {

    let restParams = {
        select: "*,staff/Title,manager/Title,manager/ID",
        expand: "staff,manager",
        filter: "staff eq " + userId,
        top: 5000,
        apiUrl: appSettings.list.staff_reporting.apiUrl
    };

    let listItems = await spRest.getItemsResults(restParams);

    return listItems;
}

async function getMonthlyReport(monthyear) {
    let restParams = {
        select: "*,File/Name",
        expand: "File",
        order: "ID desc",
        filter: "month eq '" + monthyear + "'",
        top: 5000,
        apiUrl: appSettings.list.document.apiUrl
    };

    let listItems = await spRest.getItemsResults(restParams);

    return listItems;
}

async function getAllRequestItems(user_id, monthyr) {

    return await Promise.all([getReporting(user_id), getMonthlyReport(monthyr)]);

}


function get(user_id, monthyr) {
    return getAllRequestItems(user_id, monthyr).then(buildStatus);
}

function buildStatus(allData) {


    var result = _.map(allData[0], function (requestItem) {


        var staff_report = _.find(allData[1], { AuthorId: requestItem.staffId });
       
        var resultRequestItem = {

            staff_name: requestItem.staff.Title,
            file_name: staff_report ? staff_report.File.Name : "",
            is_submitted: staff_report ? true : false,
            Created: staff_report ? staff_report.Created : "",
            month: staff_report ? staff_report.month : ""
        }

        return resultRequestItem;

    });




    return result;
}


function getManagement(center,monthyr) {
    return getAllMVRequestItems(center,monthyr).then(buildMV);
}

async function getAllMVRequestItems(center,monthyr) {

    return await Promise.all([getMVReporting(center), getMonthlyReport(monthyr)]);

}

async function getMVReporting(center) {

    let restParams;

    if (center == "All") {

        restParams = {
            select: "*,staff/Title,manager/Title",
            order: "staff/Title asc",
            expand: "staff,manager",
            top: 5000,
            apiUrl: appSettings.list.staff_reporting.apiUrl
        };
    }
    else {
        restParams = {
            select: "*,staff/Title,manager/Title",
            order: "staff/Title asc",
            expand: "staff,manager",
            filter: "center eq '" + center + "'",
            top: 5000,
            apiUrl: appSettings.list.staff_reporting.apiUrl
        };
    }

    let listItems = await spRest.getItemsResults(restParams);

    return listItems;
}


function buildMV(allData) {


    var result = _.map(allData[0], function (requestItem) {


        var staff_report = _.find(allData[1], { AuthorId: requestItem.staffId });


        var resultRequestItem = {

            staff_name: requestItem.staff.Title,
            center: requestItem.center,
            report_to_name: requestItem.manager.Title,
            file_name: staff_report ? staff_report.File.Name : "",
            is_submitted: staff_report ? true : false,
            Created: staff_report ? staff_report.Created : "",
            month: staff_report ? staff_report.month : ""
        }

        return resultRequestItem;

    });




    return result;
}


