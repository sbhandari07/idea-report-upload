<template>
  <div id="app">
    <b-container fluid>
      <div class="row">
        <div class="col-md-9 text-left">
          <b-button
            variant="primary"
            style="margin-left: 5px"
            v-b-modal.modal-prevent-closing
            ><span class="oi oi-data-transfer-upload"></span> New Project
            Code</b-button
          >
        </div>
      </div>
      <br />

      <b-row>
        <b-col cols="9">
          <b-alert v-model="showSucess" variant="success" show dismissible
            >File uploaded Successfully</b-alert
          >

          <b-row>
            <b-col cols="3">
              <h4 style="margin-top: 0px; margin-left: 0px">
                Project Code List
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
          
            img-alt="Image"
            img-top
            class="mb-2"
          >
            <hr />
            <p>
              <strong style="color: #760019"
                >Q: How to Generate new project code?
              </strong>
              <span>
                A: Click on "New Project Code" button on the top left . Update required metadata and click on "Generate".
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
        title="Project Code"
       
        @hidden="resetModal"
        @ok="handleOk"
        size="lg"
        :hide-footer="true"
      >
        <div class="card bg-light mb-3" style="margin-top: 15px">
          <h5 class="card-header">Project Code Generator</h5>

          <div class="card-body">
            <div
              translate="translate"
              class="bd-example vue-example vue-example-b-form notranslate"
            >
              <div>
                <b-form-group>
                  <h4>
                    <span
                      v-if="codeStatus"
                      class="badge badge-success badge-pill"
                      >Project Code : {{ new_code }}</span
                    >
                  </h4>
                </b-form-group>
                <!-- Content here -->
                <b-form>
                  <b-form-group
                    id="input-group-1"
                    label="Project Title :"
                    label-for="input-1"
                  >
                    <b-form-input
                      id="input-1"
                      v-model="project_title"
                      type="text"
                      @blur="$v.project_title.$touch()"
                      class="form-control"
                      :class="{
                        'is-invalid': $v.project_title.$error,
                        'is-valid':
                          !$v.project_title.$error && $v.project_title.$dirty,
                      }"
                      placeholder="Enter Project Title"
                    ></b-form-input>
                    <div
                      class="invalid-feedback"
                      v-if="$v.project_title.$error"
                    >
                      Enter Project Title.
                    </div>
                  </b-form-group>

                  <b-form-group
                    id="input-group-2"
                    label="Project Code (Max 5 Characters) :"
                    label-for="input-2"
                  >
                    <b-form-input
                      id="input-2"
                      v-model="project_code"
                      type="text"
                      maxlength="5"
                      @blur="$v.project_code.$touch()"
                      class="form-control"
                      :class="{
                        'is-invalid': $v.project_code.$error,
                        'is-valid':
                          !$v.project_code.$error && $v.project_code.$dirty,
                      }"
                      placeholder="Enter Project Code"
                      style="width: 250px"
                    ></b-form-input>
                    <div class="invalid-feedback" v-if="$v.project_code.$error">
                      Enter Project Code.
                    </div>
                  </b-form-group>

                  <b-form-group
                    id="input-group-3"
                    label="Initial Funding :"
                    style="
                      color: darkred !important;
                      font-weight: bolder !important;
                    "
                  >
                    <datepicker
                      class="form-control"
                      :config="monthSelect"
                      v-model="start_year"
                      @blur="$v.start_year.$touch()"
                      :class="{
                        'is-invalid': $v.start_year.$error,
                        'is-valid':
                          !$v.start_year.$error && $v.start_year.$dirty,
                      }"
                    ></datepicker>
                    <div class="invalid-feedback" v-if="$v.start_year.$error">
                      Select Initial Funding.
                    </div>
                  </b-form-group>

                  <b-form-group
                    id="input-group-4"
                    label="Initiative :"
                    label-for="input-4"
                  >
                    <b-form-select
                      id="input-4"
                      v-model="initiative"
                      @input="$v.initiative.$touch()"
                      @blur="$v.initiative.$touch()"
                      :class="{
                        'is-invalid': $v.initiative.$error,
                        'is-valid':
                          !$v.initiative.$error && $v.initiative.$dirty,
                      }"
                    >
                      <template v-slot:first>
                        <option value>Choose...</option>
                        <option
                          v-for="option in initiative_options"
                          v-bind:value="option"
                          :key="option.id"
                        >
                          {{ option.text }}
                        </option>
                      </template>
                    </b-form-select>
                    <div class="invalid-feedback" v-if="$v.initiative.$error">
                      Select Initiative.
                    </div>
                  </b-form-group>

                  <b-button variant="primary" @click="submission"
                    >Generate Code</b-button
                  >
                  <b-button
                    variant="danger"
                    style="margin-left: 10px"
                    @click="reset"
                    >Reset</b-button
                  >
                </b-form>
              </div>
            </div>
          </div>
        </div>
      </b-modal>
    </b-container>
  </div>
</template>
<script>
import { required, requiredIf } from "vuelidate/lib/validators";

import moment from "moment";

import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect/index.js";
import "flatpickr/dist/plugins/monthSelect/style.css";

import dataAccess from "@/data_access/CodeBLL";

var initiative_options = [
  { text: "MAT-Materials for Harsh Environments", id: 1, value: "MATHE" },
  { text: "MAT-Materials Discovery", id: 2, value: "MATD" },
  { text: "FUE-Carbon Capture and Utilization", id: 3, value: "FUECC" },
  { text: "FUE-Clean Fuels", id: 4, value: "FUECF" },
  { text: "WAT-Water Quality", id: 5, value: "WATWQ" },
  {
    text: "WAT-Desalination and Brine Management",
    id: 6,
    value: "WATDE",
  },
  {
    text: "WAT Wastewater Treatment and Resource Recovery",
    id: 7,
    value: "WATTR",
  },
  { text: "ELE-Renewable Energy Systems", id: 8, value: "ELERE" },
  { text: "ELE-Grid Edge Technologies", id: 9, value: "ELEGE" },
  { text: "ENV-Cooling and Thermal Comfort", id: 10, value: "ENVTC" },
  {
    text: "ENV-Air Quality",
    id: 11,
    value: "ENVAQ",
  },
  { text: "ENV-Climate Change", id: 12, value: "ENVCC" },
];

export default {
  name: "app",
  data() {
    return {
      showSucess: false,
      items: [],
      filter: null,
      fields: [
        {
          key: "project_title",
          sortable: true,
          label: "Project Title",
        },
        {
          key: "project_no",
          sortable: true,
          label: "Project Number",
        },
        {
          key: "project_code",
          sortable: true,
          label: "Project Code",
        },
        {
          key: "initiative_name",
          sortable: false,
          label: "Initiative",
        },
        {
          key: "Create",
          sortable: false,
          label: "Upload Date",
        },
      ],
      collModel: [],
      isItemsLoaded: false,
      monthSelect: {
        plugins: [
          new monthSelectPlugin({
            shorthand: true,
            dateFormat: "M/Y",
          }),
        ],
      },
      project_title: "",
      project_code: "",
      initiative: {},
      start_year: moment().startOf("year").format("MMM/YYYY"),
      cost_center: "QEE314",
      initiative_options: initiative_options,
      new_code: "",
      project_type: "",
      codeStatus: false,
    };
  },
  validations: {
    project_title: {
      required,
    },
    project_code: {
      required,
    },
    start_year: {
      required,
    },
    initiative: {
      required,
    },
  },
  methods: {
    handleOk(bvModalEvt) {
      // Prevent modal from closing
      bvModalEvt.preventDefault();
    },
    resetModal() {
      this.reset();
      this.loadData();
    },
    reset() {
      this.project_title = "";
      this.project_code = "";
      this.initiative = {};
      
      this.start_year = moment().startOf("year").format("MMM/YYYY");

      this.$nextTick(() => {
        this.$v.$reset();
      });
    },
    submission() {
      this.codeStatus = false;
      dataAccess.getCodeList().then((docseg) => {
        var total_docs = docseg.length + 1;

        this.new_code =
          this.cost_center +
          "-" +
          this.initiative.value +
          "-" +
          moment(this.start_year).format("MMYY") +
          "-" +
          this.project_code +
          "-" +
          String(total_docs).padStart(3, "0");

        dataAccess
          .createProjectCode(
            this.project_title,
            JSON.stringify(this.initiative),
            this.project_code,
            this.start_year,
            this.cost_center,
            this.project_type,
            this.new_code,
            this.initiative.text
          )
          .then((response) => {
            this.codeStatus = true;

            this.reset();

            
          });
      });
    },
    loadData() {
      this.collModel = [];
      this.isItemsLoaded = true;
      dataAccess
        .getMyCodeList(this.$store.state.currentUser.id)
        .then((data) => {
          this.collModel = data;
          this.isItemsLoaded = false;
        });
    },
  },
  mounted() {
    this.loadData();
  },
};
</script>