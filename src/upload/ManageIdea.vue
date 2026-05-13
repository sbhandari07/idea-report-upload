<template>
    <b-container fluid>
  
      <b-alert v-if="msgkey === 'Success'" variant="success" show dismissible>Idea/Proposal Form submitted successfully
      </b-alert>
      <div class="row">
        <div class="col-md-9 text-left">
          <!-- <b-button variant="primary" style="margin-left: 5px" v-b-modal.modal-prevent-closing><span
              class="oi oi-data-transfer-upload"></span> Upload</b-button> -->
          <b-alert show variant="primary"><b>For new Idea/Proposal submission. Click this </b><a href="#/form/new"
              class="btn btn-primary" style="margin-left: 5px">
              <i class="fa-solid fa-square-plus"></i> New Idea/Proposal
            </a></b-alert>
  
  
  
        </div>
      </div>
      <br />
  
      <b-row>
        <b-col cols="9">
          <b-alert v-model="form.showSucess" variant="success" show dismissible>File uploaded Successfully</b-alert>
  
          <b-row>
            <b-col cols="3">
              <h4 style="margin-top: 0px; margin-left: 0px">List of Idea/Proposal</h4>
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
  
              <b-link class="btn btn-outline-secondary btn-sm" style="margin-left:5px" :href="
                '#/idea/view/' + row.item.ID
              " >
                <span class="oi oi-eye"></span></b-link>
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
            img-src="https://intranet.qf.org.qa/private/qeeri/projects/SiteAssets/SitePages/Project%20Report/Ideasubmission.jpg"
            img-alt="Image" img-top tag="FAQ" class="mb-2">
            <hr />
            <p>
              <strong style="color: #760019">Q: How to submit new proposal?
              </strong>
              <span>
                A: Click on "New Idea/Proposal" button on the top.
              </span>
            </p>
            <p>
              <strong style="color: #760019">Q: How to edit the submission?
              </strong>
              <br />
              <span> A: Click on "Eidt" icon on right end of the table under Actions column. </span>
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
        @ok="handleOk" size="xl" :hide-footer="true" :no-close-on-backdrop="true">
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
  
          <b-form-group id="input-group-2" label="Proposal Title (Please type title, incase not available in the list):"
            label-for="input-2">
            <v-select label="Title" :options="sensorOptions" @input="$v.form.idea.$touch()" @blur="$v.form.idea.$touch()"
              :taggable="true" v-model="form.idea" :create-option="
                (option) => ({
                  ID: option,
                  Title: option,
                })
              "></v-select>
            <div style="
                              width: 100%;
                              margin-top: 0.25rem;
                              font-size: 80%;
                              color: #dc3545;
                            " v-if="$v.form.idea.$error">
              Please choose Proposal Title.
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
  
          <b-row>
            <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Estimated Total Project Budget over Project
                Duration (Amount in
                QAR) :</label>
              <b-form-input id="input-5" v-model="form.project_budget" type="text" class="form-control"
                placeholder="Enter Estimated Total Project Budget" :disabled="form.isExist"></b-form-input>
              <!-- <div class="invalid-feedback" v-if="$v.form.project_budget.$error">
                Please enter Estimated Total Project Budget.
              </div> -->
            </b-col>
            <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Estimated Budget Amount for 2024 (Amount in
                QAR) :</label>
              <b-form-input id="input-7" v-model="form.current_year_budget" type="text"
                @blur="$v.form.current_year_budget.$touch()" class="form-control" :class="{
                  'is-invalid': $v.form.current_year_budget.$error,
                  'is-valid':
                    !$v.form.current_year_budget.$error &&
                    $v.form.current_year_budget.$dirty,
                }" placeholder="Enter Estimated Budget Amount for 2024" :disabled="form.isExist"></b-form-input>
              <div class="invalid-feedback" v-if="$v.form.current_year_budget.$error">
                Please enter Estimated Budget Amount for 2023.
              </div>
            </b-col>
          </b-row>
          <br />
  
          <b-row>
            <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Project Duration (In Years) :</label>
              <b-form-input id="input-6" v-model="form.project_duration" type="text"
                @blur="$v.form.project_duration.$touch()" class="form-control" :class="{
                  'is-invalid': $v.form.project_duration.$error,
                  'is-valid':
                    !$v.form.project_duration.$error &&
                    $v.form.project_duration.$dirty,
                }" :disabled="form.isExist" placeholder="Enter Project Duration"></b-form-input>
              <div class="invalid-feedback" v-if="$v.form.project_duration.$error">
                Please enter Project Duration.
              </div>
            </b-col>
          </b-row>
          <br />
          <b-row>
            <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">New Capital Equipment needed?</label>
              <b-form-select id="input-8" v-model="form.new_equipment" @input="$v.form.new_equipment.$touch()"
                @blur="$v.form.new_equipment.$touch()" :class="{
                  'is-invalid': $v.form.new_equipment.$error,
                  'is-valid':
                    !$v.form.new_equipment.$error && $v.form.new_equipment.$dirty,
                }" :disabled="form.isExist">
                <template v-slot:first>
                  <option value>Choose...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </template>
              </b-form-select>
              <div class="invalid-feedback" v-if="$v.form.new_equipment.$error">
                Please choose New Capital Equipment needed.
              </div>
            </b-col>
            <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">New Headcount needed?</label>
              <b-form-select id="input-9" v-model="form.new_headcount" @input="$v.form.new_headcount.$touch()"
                @blur="$v.form.new_headcount.$touch()" :class="{
                  'is-invalid': $v.form.new_headcount.$error,
                  'is-valid':
                    !$v.form.new_headcount.$error && $v.form.new_headcount.$dirty,
                }" :disabled="form.isExist">
                <template v-slot:first>
                  <option value>Choose...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </template>
              </b-form-select>
              <div class="invalid-feedback" v-if="$v.form.new_equipment.$error">
                Please choose New Headcount needed.
              </div>
            </b-col>
          </b-row>
          <br />
          <b-form-group id="input-group-10" label="Use of In-House QEERI labs? :" label-for="input-10">
            <b-form-select id="input-8" v-model="form.inhouse_labs" @input="$v.form.inhouse_labs.$touch()"
              @blur="$v.form.inhouse_labs.$touch()" :class="{
                'is-invalid': $v.form.inhouse_labs.$error,
                'is-valid':
                  !$v.form.inhouse_labs.$error && $v.form.inhouse_labs.$dirty,
              }" :disabled="form.isExist">
              <template v-slot:first>
                <option value>Choose...</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </template>
            </b-form-select>
            <div class="invalid-feedback" v-if="$v.form.inhouse_labs.$error">
              Please choose Use of In-House QEERI labs.
            </div>
          </b-form-group>
        </b-form>
        <b-button variant="primary" @click="submission">Submit</b-button>
        <b-button variant="danger" style="margin-left: 5px" @click="reset">Reset</b-button>
      </b-modal>
    </b-container>
  </template>
  <script>
  import { required } from "vuelidate/lib/validators";
  import formHelper from "@/helper/ProjectReportBLL";
  import dataAccess from "@/data_access/BLL";
  
  var documenttype_options = [
    { text: "Idea Presentation", id: 1, value: "PPT" },
    { text: "Idea Plan", id: 2, value: "PLN" },
  ];
  
  export default {
    name: "app",
    components: {},
    data() {
      return {
        msgkey: this.$route.params.msgkey,
        sensorOptions: [],
        items: [],
        filter: null,
        fields: [
          {
            key: "form.idea",
            sortable: true,
            label: "Proposal Title",
          },
          {
            key: "yr",
            sortable: true,
            label: "Year",
          },
          {
            key: "form.project_budget",
            sortable: true,
            label: "Estimated Total Project Budget (QAR)",
          },
          {
            key: "form.current_year_budget",
            sortable: true,
            label: "Estimated Budget for 2023 (QAR)",
          },
          {
            key: "form.project_duration",
            sortable: true,
            label: "Project Duration",
          },
          {
            key: "form.new_equipment",
            sortable: true,
            label: "New Capital Equipment",
          },
          {
            key: "form.new_headcount",
            sortable: true,
            label: "New Headcount needed",
          },
          {
            key: "form.inhouse_labs",
            sortable: true,
            label: "Use of In-House QEERI labs",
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
      };
    },
    validations: {
      form: {
        filename: {
          required,
        },
        idea: {
          required,
        },
        documenttype: {
          required,
        },
        project_duration: {
          required,
        },
        current_year_budget: {
          required,
        },
        new_equipment: {
          required,
        },
        new_headcount: {
          required,
        },
        inhouse_labs: {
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
  
        this.$v.form.idea.$touch();
  
        if (this.$v.form.$invalid) {
          return;
        } else {
          this.form.isUploading = true;
  
          if (!Number.isInteger(this.form.idea.ID)) {
            dataAccess
              .createIdea(this.form.idea.Title, JSON.stringify(this.form))
              .then((response) => {
                var data = {
                  idea: JSON.stringify(this.form.idea),
                  documenttype:
                    this.documenttype_options[this.form.documenttype - 1].text,
                  ideaId: response.data.d.Id,
                  yr: new Date().getFullYear(),
                  form: JSON.stringify(this.form),
                };
                parseFileInfo(this.file).then((fileItem) => {
                  formHelper.getDocNo().then((docseg) => {
                    this.form.docno =
                      "QE-IDEA-" +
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
              });
          } else {
            var data = {
              idea: JSON.stringify(this.form.idea),
              documenttype:
                this.documenttype_options[this.form.documenttype - 1].text,
              ideaId: this.form.idea.ID,
              yr: new Date().getFullYear(),
              form: JSON.stringify(this.form),
            };
            parseFileInfo(this.file).then((fileItem) => {
              formHelper.getDocNo().then((docseg) => {
                this.form.docno =
                  "QE-IDEA-" +
                  this.documenttype_options[this.form.documenttype - 1].value +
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
  
                              this.loadData();
                            });
                        });
                    });
                });
              });
            });
          }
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