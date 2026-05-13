<template>
  <b-container fluid>
    <div class="row">
      <div class="col-md-9 text-left">
        <b-button
          variant="primary"
          style="margin-left: 5px"
          v-b-modal.modal-prevent-closing
          ><span class="oi oi-data-transfer-upload"></span> Upload</b-button
        >
      </div>
    </div>
    <br />

    <b-row>
      <b-col cols="9">
        <b-alert v-model="form.showSucess" variant="success" show dismissible
          >File uploaded Successfully</b-alert
        >

        <b-row>
          <b-col cols="3">
            <h4 style="margin-top: 0px; margin-left: 0px">
              My Monthly Reports
            </h4>
          </b-col>
          <b-col cols="7">
            <b-form-group
              label="Filter"
              label-cols-sm="3"
              label-align-sm="right"
              label-size="sm"
              label-for="filterInput"
              class="mb-0"
            >
              <b-input-group size="sm">
                <b-form-input
                  v-model="filter"
                  type="search"
                  id="filterInput"
                  placeholder="Type to Search"
                ></b-form-input>
                <b-input-group-append>
                  <b-button :disabled="!filter" @click="filter = ''"
                    >Clear</b-button
                  >
                </b-input-group-append>
              </b-input-group>
            </b-form-group>
          </b-col>
          <b-col cols="2">
            <button
              class="btn btn-secondary ml-2"
              @click="loadData()"
              title="Refresh"
            >
              <span class="oi oi-reload"></span> Refresh
            </button>
          </b-col>
        </b-row>
        <hr />

        <b-table
          striped
          hover
          bordered
          head-variant="dark"
          :items="collModel"
          :fields="fields"
          :filter="filter"
          :busy="isItemsLoaded"
        >
          <template v-slot:cell(Create)="row">
            <span>{{ row.item.Created | formatDate }}</span>
          </template>
          <template v-slot:cell(Status)="row">
            <h5>
              <b-badge v-if="setdate(row.item)" variant="danger"
                ><span class="oi oi-thumb-down"></span> Delay</b-badge
              >
            </h5>
            <h5>
              <b-badge v-if="!setdate(row.item)" variant="success"
                ><span class="oi oi-thumb-up"></span> On-time</b-badge
              >
            </h5>
          </template>
          <template v-slot:cell(actions)="row">
            <b-link
              class="btn btn-outline-secondary btn-sm"
              :href="
                'http://hbku-portal/sites/QEERI/App-Operation/MonthlyReport/' +
                row.item.File.Name
              "
              target="_blank"
            >
              <span class="oi oi-eye"></span
            ></b-link>
            <a
              :href="
                'http://hbku-portal/sites/QEERI/App-Operation/MonthlyReport/' +
                row.item.File.Name
              "
              download
              class="btn btn-outline-secondary btn-sm"
              style="margin-left: 5px"
              ><span class="oi oi-data-transfer-download"></span
            ></a>
          </template>

          <template #table-busy>
            <div class="text-center my-2">
              <b-spinner class="align-middle"></b-spinner>
              <strong>Loading...</strong>
            </div>
          </template>
        </b-table>
      </b-col>
      <b-col cols="3"
        ><b-card
          title="Frequently Asked Questions"
          img-src="http://hbku-portal/sites/QEERI/Style%20Library/monthly-report.jpg"
          img-alt="Image"
          img-top
          class="mb-2"
        >
          <hr />
          <p>
            <strong style="color: #760019"
              >Q: How to upload new document?
            </strong>
            <span>
              A: Click on "Upload" button on the top left . Upload the document
              and select reporting month/year.
            </span>
          </p>
          <p>
            <strong style="color: #760019"
              >Q: How to view / Download the document?
            </strong>
            <br />
            <span>
              A: Click on "View" icon under attachment columns to view document.
              "Download" icon to download respective file
            </span>
          </p>
          <p>
            <strong style="color: #760019"
              >Q: In case Manager name is Missing / Incorrect or any other
              technical issue?
            </strong>
            <br />
            <span> A: Please contact our Sharepoint Admin.</span>
          </p>
        </b-card></b-col
      >
    </b-row>

    <b-modal
      id="modal-prevent-closing"
      ref="modal"
      title="Upload Form"
      @show="resetModal"
      @hidden="resetModal"
      @ok="handleOk"
      size="lg"
      :hide-footer="true"
    >
      <b-form>
        <b-alert show variant="info"
          >Note : File name of the Monthly Report file to be in a consistent
          format always, and saved as
          <b>"YourName_Monthly Report_YYYYMM.pdf"</b></b-alert
        >
        <b-alert show variant="danger"
          >In case Manager name is Missing / Incorrect then contact sharepoint
          admin</b-alert
        >
        <b-button v-if="form.isUploading" variant="success" disabled>
          <b-spinner small type="grow"></b-spinner>Loading...
        </b-button>

        <b-form-group>
          <h4>
            <span
              v-if="form.docno != ''"
              class="badge badge-secondary badge-pill"
              >Document No : {{ form.docno }}</span
            >
          </h4>
        </b-form-group>
        <b-form-group
          id="input-group-2"
          label="Reporting Manager :"
          label-for="input-2"
        >
          <b-form-input
            id="input-2"
            v-model="form.manager"
            type="text"
            disabled
            style="font-size: 14pt; font-weight: bolder"
          ></b-form-input>
        </b-form-group>

        <b-form-group
          label="Select File:"
          label-for="file-default"
          label-cols-sm="2"
        >
          <b-form-file
            id="file-default"
            @change="onFileSelection"
            ref="myFileInput"
          ></b-form-file>
        </b-form-group>

        <b-form-group
          id="input-group-1"
          label="File Name :"
          label-for="input-1"
        >
          <b-form-input
            id="input-1"
            v-model="form.filename"
            type="text"
            @blur="$v.form.filename.$touch()"
            class="form-control"
            :class="{
              'is-invalid': $v.form.filename.$error,
              'is-valid': !$v.form.filename.$error && $v.form.filename.$dirty,
            }"
            placeholder="Enter file name"
            disabled
          ></b-form-input>
          <div class="invalid-feedback" v-if="$v.form.filename.$error">
            Please select file.
          </div>
        </b-form-group>

        <b-form-group id="input-group-2" label="Reporting Month :">
          <datepicker
            class="form-control"
            :config="monthSelect"
            v-model="form.report_month"
            @blur="$v.form.report_month.$touch()"
            :class="{
              'is-invalid': $v.form.report_month.$error,
              'is-valid':
                !$v.form.report_month.$error && $v.form.report_month.$dirty,
            }"
          ></datepicker>
          <div class="invalid-feedback" v-if="$v.form.report_month.$error">
            Select reporting month.
          </div>
        </b-form-group>

        <b-button variant="primary" @click="submission">Submit</b-button>
        <b-button variant="danger" style="margin-left: 5px" @click="reset"
          >Reset</b-button
        >
      </b-form>
    </b-modal>
  </b-container>
</template>
<script>
import { required } from "vuelidate/lib/validators";
import formHelper from "@/helper/MonthlyUploadBLL";
import dataAccess from "@/data_access/MonthlyReportBLL";

import moment from "moment";

import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect/index.js";
import "flatpickr/dist/plugins/monthSelect/style.css";

export default {
  name: "app",
  components: {},
  data() {
    return {
      monthSelect: {
        plugins: [
          new monthSelectPlugin({
            shorthand: true,
            dateFormat: "M/Y",
          }),
        ],
      },
      items: [],
      filter: null,
      fields: [
        {
          key: "File.Name",
          sortable: true,
          label: "File Name",
        },
        {
          key: "month",
          sortable: true,
          label: "Month/Year",
        },
        {
          key: "Status",
          sortable: false,
          label: "Submission Status",
        },
        {
          key: "Create",
          sortable: false,
          label: "Upload Date",
        },
        {
          key: "actions",
          sortable: false,
          label: "Attachment",
        },
      ],
      collModel: [],
      isItemsLoaded: false,
      form: {
        report_month: moment().format("MMM/YYYY"),
        filename: "",
        fileextension: "",
        docno: "",
        file: "",
        isExist: false,
        showSucess: false,
        isUploading: false,
        manager: "",
        managerID: 0,
      },
    };
  },
  validations: {
    form: {
      filename: {
        required,
      },
      report_month: {
        required,
      },
    },
  },
  watch: {},
  methods: {
    setdate(item) {
      
      var targetdate = moment(String("24/" + item.month));

      var actualdate = moment(String(item.Created));

      var uploadyear = moment(String(item.Created)).year();

      if (uploadyear > 2021) {
        if (actualdate > targetdate) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    reset() {
      this.form.showSucess = false;
      this.form.docno = "";
      this.form.filename = "";
      this.form.file = "";
      this.form.isExist = false;
      this.form.report_month = "";

      this.$refs.myFileInput.reset();
      this.form.report_month = moment().format("MMM/YYYY");

      setTimeout(() => {
        this.$v.$reset();
      }, 0);
    },
    submission() {
      this.form.showSucess = false;

      this.$v.form.$touch();

      if (this.$v.form.$invalid) {
        return;
      } else {
        if (this.form.managerID == 0) {
          return;
        }
        this.form.isUploading = true;

        var data = {
          month: this.form.report_month,
          managerId: this.form.managerID,
        };
        parseFileInfo(this.file).then((fileItem) => {
          formHelper.saveDocument(fileItem).then((docsaved) => {
            formHelper
              .checkOutDocument(docsaved.ServerRelativeUrl)
              .then((metadatasave) => {
                formHelper
                  .updateMetadata(docsaved.ServerRelativeUrl, data)
                  .then((metadatasave) => {
                    formHelper
                      .checkInDocument(docsaved.ServerRelativeUrl)
                      .then((finalsave) => {
                        this.form.docno = "";
                        this.form.filename = "";

                        this.form.file = "";

                        this.form.report_month = "";

                        this.form.showSucess = true;
                        this.$refs.myFileInput.reset();

                        this.form.isExist = false;
                        this.form.isUploading = false;

                        setTimeout(() => {
                          this.$v.$reset();
                        }, 0);

                        this.$nextTick(() => {
                          this.$bvModal.hide("modal-prevent-closing");
                        });

                        this.loadData();
                      });
                  });
              });
          });
        });
      }
    },
    onFileSelection(event) {
      this.form.docno = "";
      this.form.filename = "";

      this.form.showSucess = false;

      this.form.isExist = false;
      this.form.isUploading = false;

      var fileElement = event.target;

      var file = fileElement.files[0];

      this.form.filename = file.name.substr(0, file.name.lastIndexOf("."));

      this.form.fileextension = file.name.substr(
        file.name.lastIndexOf("."),
        file.name.length - 1
      );

      this.file = file;
    },
    resetModal() {
      this.form.docno = "";
      this.form.filename = "";
      this.form.center = "";
      this.form.program = "";
      this.form.documenttype = "";
      this.form.file = "";
      this.form.isExist = false;

      this.form.report_month = moment().format("MMM/YYYY");

      setTimeout(() => {
        this.$v.$reset();
      }, 0);
    },
    handleOk(bvModalEvt) {
      // Prevent modal from closing
      bvModalEvt.preventDefault();
    },
    loadData() {
      this.collModel = [];
      this.isItemsLoaded = true;
      dataAccess
        .getUploadDocumenstByUser(this.$store.state.currentUser.id)
        .then((data) => {
          this.collModel = data;
          this.isItemsLoaded = false;
        });
    },
  },
  mounted() {
    dataAccess
      .getStaffDetails(this.$store.state.currentUser.id)
      .then((data) => {
        if (data.length > 0) {
          this.form.manager = data[0].manager.Title;
          this.form.managerID = data[0].manager.ID;
        }

        return dataAccess.getUploadDocumenstByUser(
          this.$store.state.currentUser.id
        );
      })
      .then((fileData) => {
        if (fileData) {
          this.collModel = fileData;
          this.isItemsLoaded = false;
        }
      });
  },
};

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

function convertKbToMb(kbValue) {
  // convert to MB size
  var mbValue = kbValue / (1024 * 1024);

  // round off
  var mbValueRoundOff = parseFloat(mbValue.toFixed(2));

  return mbValueRoundOff;
}
</script>