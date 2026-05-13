<template>
  <b-container fluid>
    <b-alert v-if="msgkey === 'Success'" variant="success" show dismissible
      >Cluster Details Form submitted successfully
    </b-alert>

    <b-row>
      <b-col cols="9">
        <div class="row">
          <div class="col-md text-left">
            <!-- <b-button variant="primary" style="margin-left: 5px" v-b-modal.modal-prevent-closing><span
                class="oi oi-data-transfer-upload"></span> Upload</b-button> -->
            <b-alert show variant="primary"
              ><b style="color: red">Start Here </b
              ><a
                href="#/form/new"
                class="btn btn-primary"
                style="margin-left: 5px"
              >
                <i class="fa-solid fa-square-plus"></i> QEERI-CSE Cluster
                Details Form
              </a></b-alert
            >
          </div>
        </div>
        <br />

        <b-alert v-model="form.showSucess" variant="success" show dismissible
          >File uploaded Successfully</b-alert
        >

        <b-row>
          <b-col cols="3">
            <h4 style="margin-top: 0px; margin-left: 0px">
              List of Ongoing QEERI-CSE Cluster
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

        <template v-slot:cell(collaboration_type)="row">

          <span v-for="(list, index) in row.item.collaboration_type" :key="index">
            <span>{{ list }}</span
            ><span v-if="index + 1 < row.item.collaboration_type.length">, </span>
          </span>

        </template>
          <template v-slot:cell(objective)="row">
            <table style="width: 100%">
              <tr v-for="(item, index) in row.item.objectives" :key="index">
                <td style="width: 60%">{{ item.objective }}</td>
              </tr>
            </table>
          </template>
          <template v-slot:cell(actions)="row">
            <router-link
              v-if="row.item.isSubmit == 'No'"
              title="Edit"
              class="btn btn-outline-secondary btn-sm"
              :to="'/update/' + row.item.ID"
            >
              <i class="fa-solid fa-pen-to-square"></i>
            </router-link>

            <b-link
              class="btn btn-outline-secondary btn-sm"
              style="margin-left: 5px"
              title="View"
              :href="'#/form/view/' + row.item.ID"
            >
              <span class="oi oi-eye"></span
            ></b-link>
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
      <b-col cols="3"
        ><b-card
          title="Cluster QEERI-CSE Updates"
          img-src="https://hbkuedu.sharepoint.com/:i:/r/sites/Qeeri/projects/SiteAssets/SitePages/Project%20Report/cluster.jpg"
          img-alt="Image"
          img-top
          class="mb-2"
        >
          <hr />

          <b-alert show variant="success">
            <span
              >QEERI and HBKU CSE collaborate on various cluster themes,
              including food security, sustainable energy, the environment, and
              water. Specific developments are underway in those themes focusing
              on improving water quality, corrosion inhibition, and developing
              AI tools for corrosion detection. Other teams are working on
              producing hydrogenated water for agricultural and health benefits,
              managing solar radiation's impact on food security, and
              integrating fuel cells for clean power generation. These projects
              utilize shared assets and resources between QEERI and HBKU,
              involving collaborative efforts of researchers and graduate
              students, and are supported by various grants and funding sources.
            </span>
          </b-alert>

          <h3>FAQ</h3>

          <hr />
          <p>
            <strong style="color: #760019"
              >Q: How to submit new cluster details?
            </strong>
            <span>
              A: Click on "QEERI-CSE Cluster Details Form" button on the top.
            </span>
          </p>
          <p>
            <strong style="color: #760019"
              >Q: How to edit the submission?
            </strong>
            <br />
            <span>
              A: Click on "Edit" icon on right end of the table under Actions
              column.
            </span>
          </p>
          <p>
            <strong style="color: #760019"
              >Q: How to view the document?
            </strong>
            <br />
            <span>
              A: Click on "View" icon on right end of the table under Actions
              column.
            </span>
          </p>
        </b-card></b-col
      >
    </b-row>

    <b-modal
      v-model="showPresentation"
      :title="formTitle"
      size="xl"
      ok-only
      ok-title="Close"
    >
      <IdeaPresentation :ideaId="ideaId" :reportType="doctype" />
    </b-modal>
  </b-container>
</template>
  <script>
import { required } from "vuelidate/lib/validators";
import formHelper from "@/helper/ProjectReportBLL";
import dataAccess from "@/data_access/ClusterBLL";

var documenttype_options = [
  { text: "Project Presentation", id: 1, value: "PPT" },
  { text: "Project Plan", id: 2, value: "PLN" },
];

export default {
  name: "app",

  data() {
    return {
      msgkey: this.$route.params.msgkey,
      sensorOptions: [],
      items: [],
      filter: null,
      fields: [
        {
          key: "ID",
          sortable: true,
          label: "#ID",
        },
        {
          key: "collaboration_type",
          sortable: true,
          label: "Activity Type",
        },
        // {
        //   key: "project",
        //   sortable: true,
        //   label: "Project",
        // },
        {
          key: "center",
          sortable: true,
          label: "Center",
        },
        // {
        //   key: "activity_status",
        //   sortable: true,
        //   label: "Activity Status",
        // },
        // {
        //   key: "outcome",
        //   sortable: false,
        //   label: "Outcome",
        // },
        // {
        //   key: "objective",
        //   sortable: false,
        //   label: "Objectives",
        //   thStyle: { width: "35%" },
        // },
        {
          key: "isSubmit",
          sortable: true,
          label: "Status",
          thStyle: { width: "10%" },
          tdClass: "text-center",
          thClass: "text-center",
        },
        {
          key: "actions",
          sortable: false,
          label: "Actions",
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
        .getOngoingClusterList(this.$store.state.currentUser.id)
        .then((data) => {
          var newArr = _.map(data, function (element) {
            return _.extend({}, element, {
              objectives: JSON.parse(element.objectives),
              team_member: JSON.parse(element.team_member),
              assets: JSON.parse(element.assets),
              collaboration_type: JSON.parse(element.collaboration_type),
            });
          });

          this.collModel = newArr;
          this.isItemsLoaded = false;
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