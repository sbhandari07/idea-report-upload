<template>
  <div>
    <b-container fluid>
      <b-overlay :show="show" rounded="sm">
        <b-card v-if="isLoad" border-variant="dark">
          <b-row class="border-bottom bg-light p-2">
            <b-col md="11">
              <h3 style="margin-top: 0px; margin-left: 0px">Approval Form</h3>
            </b-col>
            <b-col md="1">
              <button
                class="btn btn-secondary ml-2"
                style="margin-bottom: 5px"
                @click="$router.go(-1)"
                title="Back"
              >
                <i class="fa-solid fa-circle-arrow-left"></i> Back
              </button>
            </b-col>
          </b-row>
          <hr />

          <b-row>
            <b-col md="8">
              <div>
                <LabFormDetails :RequestId="requestId" />
              </div>
            </b-col>

            <b-col md="4">
              <b-card
                bg-variant="default"
                header="Approval Section"
                class="text-left"
                header-bg-variant="info"
                no-body
                header-text-variant="white"
                style="margin-top: 5px"
                v-if="
                  approval_status == 'Pending' &&
                  approver1Status == 'Pending' &&
                  $store.state.isCurrentApprover1
                "
              >
                <b-card-body style="background-color: #d1ecf1">
                  <div class="form-group">
                    <label>Comments</label>
                    <b-form-group>
                      <b-form-textarea
                        id="textarea"
                        rows="4"
                        v-model="voting_comments"
                      ></b-form-textarea>
                    </b-form-group>
                  </div>

                  <b-row>
                    <b-col>
                      <b-button
                        pill
                        variant="success"
                        @click="submit('Approved')"
                      >
                        <i class="fa-solid fa-thumbs-up"></i> Approved
                      </b-button>
                      <b-button
                        pill
                        variant="danger"
                        style="margin-left: 5px"
                        @click="submit('Rejected')"
                      >
                        <i class="fa-solid fa-thumbs-down"></i> Reject/Re-work
                      </b-button>
                    </b-col>
                  </b-row>
                </b-card-body>
              </b-card>

              <b-card
                bg-variant="default"
                header="Approval Section"
                class="text-left"
                header-bg-variant="info"
                no-body
                header-text-variant="white"
                style="margin-top: 5px"
                v-if="
                  approval_status == 'Pending' &&
                  approver2Status == 'Pending' &&
                  $store.state.isCurrentApprover2
                "
              >
                <b-card-body style="background-color: #d1ecf1">
                  <div class="form-group">
                    <label>Comments</label>
                    <b-form-group>
                      <b-form-textarea
                        id="textarea"
                        rows="4"
                        v-model="voting_comments"
                      ></b-form-textarea>
                    </b-form-group>
                  </div>

                  <b-row>
                    <b-col>
                      <b-button
                        pill
                        variant="success"
                        @click="submit('Approved')"
                      >
                        <i class="fa-solid fa-thumbs-up"></i> Approved
                      </b-button>
                      <b-button
                        pill
                        variant="danger"
                        style="margin-left: 5px"
                        @click="submit('Rejected')"
                      >
                        <i class="fa-solid fa-thumbs-down"></i> Reject/Re-work
                      </b-button>
                    </b-col>
                  </b-row>
                </b-card-body>
              </b-card>

              <b-card
                border-variant="success"
                header-bg-variant="success"
                header="Approval Status"
                class="text-left"
                no-body
                header-text-variant="white"
                v-if="approval_status == 'Approved'"
                style="margin-top: 5px"
              >
                <b-card-body style="background-color: #d4edda">
                  <h2>
                    Request is approved
                    <b-badge pill variant="success">
                      <i class="fa-solid fa-thumbs-up"></i>
                    </b-badge>
                  </h2>
                </b-card-body>
              </b-card>

              <b-card
                border-variant="danger"
                header-bg-variant="danger"
                header="Approval Status"
                class="text-left"
                no-body
                header-text-variant="white"
                v-if="approval_status == 'Rejected'"
                style="margin-top: 5px"
              >
                <b-card-body style="background-color: #f8d7da">
                  <h2>
                    Request is sent back
                    <b-badge pill variant="danger">
                      <i class="fa-solid fa-thumbs-down"></i>
                    </b-badge>
                  </h2>
                </b-card-body>
              </b-card>
            </b-col>
          </b-row>
        </b-card>

        <template #overlay>
          <div class="text-center">
            <b-icon icon="stopwatch" font-scale="3" animation="cylon"></b-icon>
            <p id="cancel-label">Please wait...</p>
          </div>
        </template>
      </b-overlay>
    </b-container>
  </div>
</template>    
<style scoped>
textarea.form-control.is-invalid {
  border: 1.3px solid red !important;
}

.form-control {
  display: block;
  width: 100%;
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: #495057;
  background-color: #fff;
  background-clip: padding-box;
  border: 1.3px solid black !important;
  border-radius: 0.25rem;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.col {
  position: relative;
  width: 100%;
  padding-right: 0px !important;
  padding-left: 0px !important;
}

.col-md-3 {
  position: relative;
  width: 100%;
  padding-right: 15px !important;
  padding-left: 0px !important;
}

.col-md-4 {
  position: relative;
  width: 100%;
  padding-right: 15px !important;
  padding-left: 0px !important;
}

.row {
  display: flex;
  flex-wrap: wrap;
  margin-right: 0px !important;
  margin-left: 0px !important;
}

.bg-light {
  background-color: #dbd8d7 !important;
  box-shadow: 0 1px 5px;
}
</style>
    <script>
import LabFormDetails from "./LabFormDetails";
import dataAccess from "@/data_access/LPBLL";

import emailNotification from "@/email_notification/emailservice";

import appSettings from "../app_settings";

// maximum file size allowed (in bytes)
const MAX_FILE_SIZE = 5242880;
const MAX_FILE_SIZE_TITLE = "5MB";

export default {
  components: {
    LabFormDetails,
  },
  data() {
    return {
      show: false,
      voting_comments: "",
      voting_result: "",
      isLoad: true,
      requestId: 0,
      form: {},
      collModel: [],
      formlog: [],
      attachments: [],
      isDataLoaded: false,
      requestor_email: "",
      comments: "",
      requestFCId: 0,
      FDattachments: [],
      review_status: "",
      approvaltask: "",
      hsse_status: "",
      techops_status: "",
      hsse_comments: "",
      to_comments: "",
      requestFCId: 0,
      FDattachments: [],
      approval_status: "",

      requestor_name: "",
      requestor_email: "",
      title: "",

      approvaltask: "",
      approver1Status: "",
      approver1Comments: "",
      approver2Status: "",
      approver2Comments: "",

      project_title: "",
      lab: "",
    };
  },
  mounted() {
    loadBudgetData(this);

    this.show = false;
  },
  methods: {
    submit(status) {
      this.show = true;

      dataAccess.getLPByID(this.requestId).then((data) => {
        this.approval_status = data[0].approval_status;

        if (this.approval_status == "Pending") {
          doSave(this, status)
            .then((response) => {
              if (response.status === 201 || response.status === 204) {
                if (this.approvaltask == "Approver 1") {
                  if (status == "Rejected") {
                    emailNotification.sendReworkNotification(
                      this.requestor_name,
                      this.requestor_email,
                      this.title,
                      this.voting_comments
                    );
                  } else {
                    emailNotification.sendForApprovalNotification(
                      appSettings.list.approver2.name,
                      appSettings.list.approver2.email,
                      this.project_title,
                      this.requestor_name,
                      this.requestor_email,
                      this.lab,
                      this.requestId
                    );
                  }
                } else {
                  if (status == "Rejected") {
                    emailNotification.sendReworkNotification(
                      this.requestor_name,
                      this.requestor_email,
                      this.title,
                      this.voting_comments
                    );
                  } else {
                    emailNotification.sendApprovedNotification(
                      this.requestor_name,
                      this.requestor_email,
                      this.title
                    );
                  }
                }
              }
              this.approval_status = status;
              this.to_comments = this.voting_comments;
            })
            .then(() => {
              this.show = false;
            });
        }
      });
    },
  },
};

function loadBudgetData(v) {
  v.show = true;

  v.requestId = parseInt(v.$route.params.id);

  dataAccess.getLPByID(v.requestId).then((response) => {
    v.approval_status = response[0].approval_status;

    v.to_comments = response[0].approval_comments;

    v.requestor_name = response[0].Author.Title;
    v.requestor_email = response[0].Author.EMail;

    v.title = response[0].project_title;

    v.approvaltask = response[0].approvaltask;
    v.approver1Status = response[0].approver1Status;
    v.approver1Comments = response[0].approver1Comments;
    v.approver2Status = response[0].approver2Status;
    v.approver2Comments = response[0].approver2Comments;

    v.project_title = response[0].project_title;

    v.lab = response[0].lab;
  });
}

function doSave(vm, status) {
  return dataAccess
    .updateApproval(status, vm.requestId, vm.voting_comments, vm.approvaltask)
    .then((response) => {
      return response;
    })
    .catch((error) => toastError(vm, error));
}

function toastSavedSuccess(vm, msg) {
  vm.$bvToast.toast(msg, {
    autoHideDelay: 6000,
    title: `Success`,
    variant: "success",
    toaster: "b-toaster-top-center",
    solid: true,
  });
}

function toastError(vm, error) {
  // use default error message if not available
  if (!error) {
    error = "An error occured";
  }

  // show toast
  vm.$bvToast.toast(error, {
    autoHideDelay: 3000,
    title: `Error`,
    variant: "danger",
    toaster: "b-toaster-top-center",
    solid: true,
  });
}

/**
 * parse file details
 */
function parseFileInfo(file) {
  var fileBuffer = getFileBuffer(file);

  // get file buffer and then resolve
  return fileBuffer.then(function (fileBuffer) {
    var fileresp = {
      size: convertKbToMb(file.size),
      name: file.name,
      buffer: fileBuffer,
    };

    return fileresp;
  });
}

/**
 *
 */
function getFileBuffer(file) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result);
    };

    reader.onerror = reject;

    reader.readAsArrayBuffer(file);
  });
}

/**
 * returns true if valid or false
 * alert on invalid
 * params {Number} fileSize file size in bytes
 */
function checkIfValidFileSize(fileSize, vm) {
  // get flag if file size in limit
  var isFileSizeInLimit = fileSize <= MAX_FILE_SIZE;

  // get file size in MB
  var providedFileSizeInMb = convertKbToMb(fileSize);

  if (!isFileSizeInLimit) {
    var message = `Maximum allowed file size is ${MAX_FILE_SIZE_TITLE}\nYou selected ${providedFileSizeInMb}MB`;

    toastError(vm, message);
  }

  return isFileSizeInLimit;
}

function convertKbToMb(kbValue) {
  // convert to MB size
  var mbValue = kbValue / (1024 * 1024);

  // round off
  var mbValueRoundOff = parseFloat(mbValue.toFixed(2));

  return mbValueRoundOff;
}
</script>
    