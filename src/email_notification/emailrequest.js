import * as spRestMail from "@/lib/sp_rest/sp_mail";


export { sendMail };

function sendMail(maildata) {
 
    var sendMailRequest;
  
  // send email
  sendMailRequest = spRestMail.sendEmail({
    to: maildata.to,
    subject: maildata.subject,
    body: maildata.body,
    cc:maildata.cc
  });

  return sendMailRequest;
}