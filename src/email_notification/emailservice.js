import * as emailNotification from "@/email_notification/emailrequest";

import dataAccess from "@/data_access/PIBLL";

export default {
  sendLPReworkNotification,
  sendForApprovalNotification,
  sendLPApprovedNotification,
  sendProjectForApprovalNotification,
  sendProjectReworkNotification,
  sendProjectApprovedNotification,
  sendReturnedNotification,
  sendLabProjectForApprovalNotification,
};

async function sendLPReworkNotification(to_name, to_email, title, comments) {
  let body;

  let subject;

  body = `<p>Dear ${to_name} </p>

                    <p>Lab Project Planning for the project titled: ${title} is sent back for rework with below comments</p> 

                    <p>${comments}</p>

                    <p>To respond to the reviewer’s comments, please use this <a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppLP/index.aspx#/'>link</a>.</p>
                
                    <p>Best Regards,<br/> QEERI Operations Office</p>`;

  subject = "Lab Project Planning request is sent back for project - " + title;

  // var maildata = {
  //   to: to_email,
  //   subject: subject,
  //   body: body,
  // };

  // return emailNotification.sendMail(maildata);

  return dataAccess.createMailQueue({
    To: to_email,
    Subject: subject,
    BodyHtml: body,
    Category: "Lab Project Update",
    RelatedList: "LabProject", // optional
  });
}

async function sendForApprovalNotification(
  to_name,
  to_email,
  title,
  cc_name,
  cc_email,
  initiative,
  request_id,
) {
  let body;

  let subject;

  body = `<p>Dear  ${to_name},</p>
            
                <p>Please be informed that ${cc_name} has submitted a Lab Project Planning for the project titled : ${title} under Lab - ${initiative} .</p>
                    
                <p>Kindly click this <a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppLP/index.aspx#/lab/approval/${request_id}'>link</a> and endorse the submitted Lab Project Planning request.</p>
                
                <p>Best Regards,<br/> QEERI Operations Office</p>`;

  subject = "Lab Project Planning request approval for project - " + title;

  var maildata = {
    to: to_email,
    subject: subject,
    body: body,
    // cc: cc_email,
  };

  return emailNotification.sendMail(maildata);
}

async function sendLPApprovedNotification(to_name, to_email, title) {
  let body;

  let subject;

  body = `<p>Dear ${to_name} </p>
            
                    <p>Lab Project Planning request for the project - ${title} is approved.</p>

                    <p>Best Regards,<br/> QEERI Operations Office</p>`;

  subject =
    "Lab Project Planning is approved by Thematic Area Lead for project - " +
    title;

  // var maildata = {
  //   to: to_email,
  //   subject: subject,
  //   body: body,
  // };

  // return emailNotification.sendMail(maildata);

  return dataAccess.createMailQueue({
    To: to_email,
    Subject: subject,
    BodyHtml: body,
    Category: "Lab Project Update",
    RelatedList: "LabProject", // optional
  });
}

async function sendLabProjectForApprovalNotification(
  to_name,
  to_email,
  title,
  cc_name,
  cc_email,
  lab,
  request_id,
) {
  let body;

  let subject;

  body = `<p>Dear  ${to_name},</p>
            
                <p>Please be informed that ${cc_name} has submitted a Lab Project Planning for the project titled : ${title} under Lab - ${lab} .</p>
                    
                <p>Kindly click this <a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppLP/index.aspx#/lab/approval/${request_id}'>link</a> and endorse the submitted Lab Project Planning request.</p>

                <p><a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppLP/index.aspx#/lab/approvalall'>Click here</a>  to get pending Approval  list.</>
                
                <p>Best Regards,<br/> QEERI Operations Office</p>`;

  subject = "Lab Project Planning request approval for project - " + title;

  // var maildata = {
  //   to: to_email,
  //   subject: subject,
  //   body: body,
  //   cc: cc_email,
  // };

  // return emailNotification.sendMail(maildata);

  return dataAccess.createMailQueue({
    To: to_email,
    Cc: cc_email,
    Subject: subject,
    BodyHtml: body,
    Category: "Lab Project Update",
    RelatedList: "LabProject", // optional
    RelatedId: request_id, // optional
  });
}

async function sendProjectForApprovalNotification(
  to_name,
  to_email,
  title,
  cc_name,
  cc_email,
  initiative,
  request_id,
) {
  let body;

  let subject;

  body = `<p>Dear  ${to_name},</p>
            
                <p>Please be informed that ${cc_name} has submitted a Project Planning for the project titled : ${title} under Initiative - ${initiative} .</p>
                    
                <p>Kindly click this <a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppPT/index.aspx#/project/approval/${request_id}'>Link</a> and endorse the submitted Initiative Project Planning request.</p>

                <p><a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppPT/index.aspx#/project/approvalall'>Click here</a>  to get pending Approval  list.</>
                
                <p>Best Regards,<br/> QEERI Technical and Research Operations</p>`;

  subject =
    "Initiative Project Planning request approval for project - " + title;

  // var maildata = {
  //   to: to_email,
  //   subject: subject,
  //   body: body,
  //   cc: cc_email,
  // };

  // return emailNotification.sendMail(maildata);

  return dataAccess.createMailQueue({
    To: to_email,
    Cc: cc_email,
    Subject: subject,
    BodyHtml: body,
    Category: "Project Update",
    RelatedList: "ProjectInitiative", // optional
    RelatedId: request_id, // optional
  });
}

async function sendProjectReworkNotification(
  to_name,
  to_email,
  title,
  comments,
) {
  let body;

  let subject;

  body = `<p>Dear ${to_name} </p>

                    <p>Project Planning for the project titled: ${title} is sent back for rework with below comments</p> 

                    <p>${comments}</p>

                    <p>To respond to the reviewer’s comments, please use this <a href='https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppPT/index.aspx#/project/manage'>Link</a>.</p>
                
                    <p>Best Regards,<br/> QEERI Technical and Research Operations</p>`;

  subject = "Project Planning request is sent back for project - " + title;

  // var maildata = {
  //   to: to_email,
  //   subject: subject,
  //   body: body,
  // };

  // return emailNotification.sendMail(maildata);

  return dataAccess.createMailQueue({
    To: to_email,
    Subject: subject,
    BodyHtml: body,
    Category: "Project Update",
    RelatedList: "ProjectInitiative", // optional
  });
}

async function sendProjectApprovedNotification(to_name, to_email, title) {
  let body;

  let subject;

  body = `<p>Dear ${to_name} </p>
            
                    <p>Project Planning request for the project - ${title} is approved.</p>

                    <p>Best Regards,<br/> QEERI Technical and Research Operations</p>`;

  subject = "Project Planning is approved for project - " + title;

  // var maildata = {
  //   to: to_email,
  //   subject: subject,
  //   body: body,
  // };

  // return emailNotification.sendMail(maildata);

  return dataAccess.createMailQueue({
    To: to_email,
    Subject: subject,
    BodyHtml: body,
    Category: "Project Update",
    RelatedList: "ProjectInitiative", // optional
  });
}

async function sendReturnedNotification(to_name, to_email, title) {
  let body;

  let subject;

  body = `<p>Dear ${to_name} </p>
            
                    <p>Project Planning request for the project - ${title} is returned for modification. Kindly resubmit these project with updates before 3 pm today, 16 September 2025</p>

                    <p>Best Regards,<br/> QEERI Technical and Research Operations</p>`;

  subject = "Project - " + title + " returned for modification";

  var maildata = {
    to: to_email,
    subject: subject,
    body: body,
  };

  return emailNotification.sendMail(maildata);
}
