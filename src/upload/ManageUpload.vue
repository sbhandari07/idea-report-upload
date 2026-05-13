<template>
  <b-container fluid>

    <b-alert v-if="msgkey === 'Success'" variant="success" show dismissible>Project/Proposal Form submitted successfully
    </b-alert>
    <div class="row">
      <div class="col-md-9 text-left">
        <!-- <b-button variant="primary" style="margin-left: 5px" v-b-modal.modal-prevent-closing><span
            class="oi oi-data-transfer-upload"></span> Upload</b-button> -->
        <b-alert show variant="primary"><b style="color:red">Start Here </b><a href="#/form/new" class="btn btn-primary"
            style="margin-left: 5px">
            <i class="fa-solid fa-square-plus"></i> New Project Proposal Form
          </a></b-alert>



      </div>
    </div>
    <br />

    <b-row>
      <b-col cols="9">
        <b-alert v-model="form.showSucess" variant="success" show dismissible>File uploaded Successfully</b-alert>

        <b-row>
          <b-col cols="3">
            <h4 style="margin-top: 0px; margin-left: 0px">List of Project Proposal</h4>
          </b-col>
          <b-col cols="7">
            <b-form-group label="Filter" label-cols-sm="3" label-align-sm="right" label-size="sm" label-for="filterInput"
              class="mb-0">
              <b-input-group size="sm">
                <b-form-input v-model="filter" type="search" id="filterInput" placeholder="Type to Search"></b-form-input>
                <b-input-group-append>
                  <b-button :disabled="!filter" @click="filter = ''">Clear</b-button>
                </b-input-group-append>
              </b-input-group>
            </b-form-group>
          </b-col>
          <b-col cols="2">
            <button class="btn btn-secondary ml-2" @click="loadData()" title="Refresh">
              <span class="oi oi-reload"></span> Refresh
            </button>
          </b-col>
        </b-row>
        <hr />

        <b-table striped hover bordered head-variant="dark" :items="collModel" :fields="fields" :filter="filter"
          :busy="isItemsLoaded">
          <template v-slot:cell(actions)="row">

            <router-link v-if="row.item.isSubmit == 'No'" title="Edit" class="btn btn-outline-secondary btn-sm"
              :to="'/update/' + row.item.ID">
              <i class="fa-solid fa-pen-to-square"></i>
            </router-link>

            <b-link class="btn btn-outline-secondary btn-sm" style="margin-left:5px" title="View" :href="
              '#/idea/view/' + row.item.ID
            ">
              <span class="oi oi-eye"></span></b-link>

            <b-button variant="primary" style="margin-left: 5px" @click="viewRequest(row.item.Id)"><span
                class="oi oi-data-transfer-upload"></span> Upload </b-button>


          </template>

          <template v-slot:cell(presentation)="row">


            <button @click="viewPresentation(row.item.Id)" class="btn btn-outline-primary btn-sm" title="View"
              style="margin-left: 5px">
              <span class="oi oi-eye mr-1" aria-hidden="true"></span>
              View Presentation

            </button>


          </template>

          <template v-slot:cell(plan)="row">
            <button @click="viewPlan(row.item.Id)" class="btn btn-outline-secondary btn-sm" title="View"
              style="margin-left: 5px">
              <span class="oi oi-eye mr-1" aria-hidden="true"></span>
              View Plan
            </button>
          </template>

          <template v-slot:cell(isSubmit)="row">
            <div v-if="row.item.isSubmit == 'Yes'">
              <b-badge pill variant="success">
                <i class="fa-solid fa-square-check"></i> Submitted
              </b-badge>
            </div>

            <div v-if="row.item.isSubmit == 'No'">
              <b-badge pill variant="warning">
                <i class="fa-solid fa-circle-exclamation"></i>
                Not Submitted
              </b-badge>
            </div>
          </template>

          <template #table-busy>
            <div class="text-center my-2">
              <b-spinner class="align-middle"></b-spinner>
              <strong>Loading...</strong>
            </div>
          </template>
        </b-table>
      </b-col>
      <b-col cols="3"><b-card title="FAQ"
          img-src="https://hbkuedu.sharepoint.com/:i:/r/sites/Qeeri/projects/SiteAssets/SitePages/Project%20Report/project-proposal.png"
          img-alt="Image" img-top tag="FAQ" class="mb-2">
          <hr />
          <p>
            <strong style="color: #760019">Q: How to submit new proposal?
            </strong>
            <span>
              A: Click on "New Project Proposal Form" button on the top.
            </span>
          </p>
          <p>
            <strong style="color: #760019">Q: How to edit the submission?
            </strong>
            <br />
            <span> A: Click on "Edit" icon on right end of the table under Actions column. </span>
          </p>
          <p>
            <strong style="color: #760019">Q: How to view the document?
            </strong>
            <br />
            <span> A: Click on "View" icon on right end of the table under Actions column. </span>
          </p>

        </b-card></b-col>
    </b-row>

    <b-modal id="modal-prevent-closing" ref="modal" title="Upload Form" @show="resetModal" @hidden="resetModal"
      v-model="showRequestDetail" @ok="handleOk" size="xl" :hide-footer="true" :no-close-on-backdrop="true">
      <b-form>
        <b-button v-if="form.isUploading" variant="success" disabled>
          <b-spinner small type="grow"></b-spinner>Loading...
        </b-button>

        <b-form-group>
          <h4>
            <span v-if="form.docno != ''" class="badge badge-secondary badge-pill">Document No : {{ form.docno }}</span>
          </h4>
        </b-form-group>

        <b-form-group label="Select File:" label-for="file-default" label-cols-sm="2">
          <b-form-file id="file-default" @change="onFileSelection" ref="myFileInput"></b-form-file>
        </b-form-group>

        <b-form-group id="input-group-1" label="File Name :" label-for="input-1">
          <b-form-input id="input-1" v-model="form.filename" type="text" @blur="$v.form.filename.$touch()"
            class="form-control" :class="{
              'is-invalid': $v.form.filename.$error,
              'is-valid': !$v.form.filename.$error && $v.form.filename.$dirty,
            }" placeholder="Enter file name" disabled></b-form-input>
          <div class="invalid-feedback" v-if="$v.form.filename.$error">
            Please enter file name.
          </div>
        </b-form-group>

        <b-form-group id="input-group-4" label="Document Type:" label-for="input-5">
          <b-form-select id="input-5" v-model="form.documenttype" @input="$v.form.documenttype.$touch()"
            @blur="$v.form.documenttype.$touch()" :class="{
              'is-invalid': $v.form.documenttype.$error,
              'is-valid':
                !$v.form.documenttype.$error && $v.form.documenttype.$dirty,
            }">
            <template v-slot:first>
              <option value>Choose...</option>
              <option v-for="option in documenttype_options" v-bind:value="option.id" :key="option.id">
                {{ option.text }}
              </option>
            </template>
          </b-form-select>
          <div class="invalid-feedback" v-if="$v.form.documenttype.$error">
            Please choose document type.
          </div>
        </b-form-group>


        
      </b-form>
      <b-button variant="primary" @click="submission">Submit</b-button>
      <b-button variant="danger" style="margin-left: 5px" @click="reset">Reset</b-button>
    </b-modal>

    <b-modal v-model="showPresentation" :title="formTitle" size="xl" ok-only ok-title="Close">
      <IdeaPresentation :ideaId="ideaId" :reportType="doctype" />
    </b-modal>
  </b-container>
</template>
<script>
import { required } from "vuelidate/lib/validators";
import formHelper from "@/helper/ProjectReportBLL";
import dataAccess from "@/data_access/BLL";

import IdeaPresentation from "./IdeaPresentation";

var documenttype_options = [
  { text: "Project Presentation", id: 1, value: "PPT" },
  { text: "Project Plan", id: 2, value: "PLN" },
];

export default {
  name: "app",
  components: {
    IdeaPresentation
  },
  data() {
    return {
      msgkey: this.$route.params.msgkey,
      sensorOptions: [],
      items: [],
      filter: null,
      fields: [
        {
          key: "idea_no",
          sortable: true,
          label: "Project No",
        },
        {
          key: "form.idea",
          sortable: true,
          label: "Proposal Title",
        },
        {
          key: "form.submission_type",
          sortable: true,
          label: "Submission Type",
        },
        {
          key: "form.project_budget",
          sortable: true,
          label: "Estimated Total Project Budget (QAR)",
        },
        // {
        //   key: "form.current_year_budget",
        //   sortable: true,
        //   label: "Estimated Budget for 2024 (QAR)",
        // },
        {
          key: "form.project_duration",
          sortable: true,
          label: "Project Duration",
        },
        {
          key: "start_date",
          sortable: true,
          label: "Start Date",
        },
        {
          key: "end_date",
          sortable: true,
          label: "End Date",
        },

        {
          key: "isSubmit",
          sortable: true,
          label: "Status",
          thStyle: { width: "10%" },
          tdClass: "text-center",
          thClass: "text-center"
        },
        {
          key: "actions",
          sortable: false,
          label: "Actions",
          thStyle: { width: "20%" },
        },
        {
          key: "presentation",
          sortable: false,
          label: "Presentation",
          thStyle: { width: "10%" },
        },
        {
          key: "plan",
          sortable: false,
          label: "Project Plan",
          thStyle: { width: "10%" },
        },
      ],
      collModel: [],
      isItemsLoaded: false,
      form: {
        filename: "",
        fileextension: "",
        idea: "",
        documenttype: "",
        docno: "",
        file: "",
        isExist: false,
        showSucess: false,
        isUploading: false,
        project_budget: void 0,
        project_duration: void 0,
        current_year_budget: void 0,
        new_equipment: "",
        new_headcount: "",
        inhouse_labs: "",
      },
      documenttype_options: documenttype_options,
      showRequestDetail: false,
      showForm: false,
      requestId: void 0,
      showPresentation: false,
      ideaId: void 0,
      doctype: "",
      formTitle: "Project Presentation/Plan",
    };
  },
  validations: {
    form: {
      filename: {
        required,
      },
      documenttype: {
          required,
        },
    },
  },
  watch: {
    "form.idea": function () {


      if (this.form.idea) {
        if (Number.isInteger(this.form.idea.ID)) {
          var result = JSON.parse(this.form.idea.form);

          this.form.project_budget = result.project_budget;
          this.form.current_year_budget = result.current_year_budget;
          this.form.project_duration = result.project_duration;
          this.form.new_equipment = result.new_equipment;
          this.form.new_headcount = result.new_headcount;
          this.form.inhouse_labs = result.inhouse_labs;
          this.form.isExist = true;
        } else {
          this.form.isExist = false;
          this.form.project_budget = void 0;
          this.form.current_year_budget = void 0;
          this.form.project_duration = void 0;
          this.form.new_equipment = "";
          this.form.new_headcount = "";
          this.form.inhouse_labs = "";

          setTimeout(() => {
            this.$v.$reset();
          }, 0);
        }
      } else {
        this.form.isExist = false;
        this.form.project_budget = void 0;
        this.form.current_year_budget = void 0;
        this.form.project_duration = void 0;
        this.form.new_equipment = "";
        this.form.new_headcount = "";
        this.form.inhouse_labs = "";

        setTimeout(() => {
          this.$v.$reset();
        }, 0);
      }
    },
  },
  methods: {
    viewPresentation(id) {
      this.ideaId = id;
      this.showPresentation = true;
      this.doctype = "Project Presentation";
    },
    viewPlan(id) {
      this.ideaId = id;
      this.showPresentation = true;
      this.doctype = "Project Plan";
    },
    viewRequest(requestId) {
      this.requestId = requestId;
      this.showRequestDetail = true;
    },
    reset() {
      this.form.showSucess = false;
      this.form.docno = "";
      this.form.filename = "";
      this.form.idea = "";
      this.form.documenttype = "";
      this.form.file = "";
      this.form.isExist = false;

      this.form.project_budget = void 0;
      this.form.current_year_budget = void 0;
      this.form.project_duration = void 0;
      this.form.new_equipment = "";
      this.form.new_headcount = "";
      this.form.inhouse_labs = "";

      this.$refs.myFileInput.reset();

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
        this.form.isUploading = true;


        var data = {
          documenttype:
            this.documenttype_options[this.form.documenttype - 1].text,
          ideaId: this.requestId,
          yr: new Date().getFullYear(),
        };
        parseFileInfo(this.file).then((fileItem) => {
          formHelper.getDocNo().then((docseg) => {
            this.form.docno =
              "QE-PJS-" +
              this.documenttype_options[this.form.documenttype - 1]
                .value +
              "-" +
              String(docseg).padStart(4, "0");


            data.docno = this.form.docno;

            fileItem.name = data.docno + this.form.fileextension;

            formHelper.saveDocument(fileItem).then((docsaved) => {
              formHelper
                .checkOutDocument(docsaved.ServerRelativeUrl)
                .then((metadatasave) => {
                  formHelper
                    .updateMetadata(docsaved.ServerRelativeUrl, data)
                    .then((metadatasave) => {
                      formHelper
                        .checkInDocument(docsaved.ServerRelativeUrl)
                        .then((metadatasave) => {
                          this.form.docno = "";
                          this.form.filename = "";
                          this.form.idea = "";
                          this.form.documenttype = "";

                          this.form.file = "";

                          this.form.project_budget = void 0;
                          this.form.current_year_budget = void 0;
                          this.form.project_duration = void 0;
                          this.form.new_equipment = "";
                          this.form.new_headcount = "";
                          this.form.inhouse_labs = "";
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

                          this.loadIdeaList();
                        });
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

      parseFileInfo(this.file).then((fileItem) => {
        formHelper.getDocument(fileItem.name).then((exsistdoc) => {
          var fileexsist = false;
          if (exsistdoc == "") {
          } else {
            this.form.isExist = true;

            var doctypelist = documenttype_options.filter(
              (cen) => cen.text == exsistdoc.documenttype
            )[0];

            this.form.documenttype = doctypelist.id;

            this.form.docno = exsistdoc.docno;
            fileexsist = true;
          }
        });
      });
    },
    resetModal() {
      this.form.docno = "";
      this.form.filename = "";
      this.form.idea = "";
      this.form.documenttype = "";
      this.form.file = "";

      this.form.project_budget = void 0;
      this.form.current_year_budget = void 0;
      this.form.project_duration = void 0;
      this.form.new_equipment = "";
      this.form.new_headcount = "";
      this.form.inhouse_labs = "";

      this.form.isExist = false;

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
        .getIdeaList(this.$store.state.currentUser.id)
        .then((data) => {
          var newArr = _.map(data, function (element) {
            return _.extend({}, element, {

              form: JSON.parse(element.form),
            });
          });

          this.collModel = newArr;
          this.isItemsLoaded = false;
        });
    },
    loadIdeaList() {
      dataAccess.getIdeaList().then((items) => {
        this.sensorOptions = items.map((item) =>
          _.pick(item, ["ID", "Title", "form"])
        );

        this.loadData();
      });
    },
  },
  mounted() {

    this.loadData();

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