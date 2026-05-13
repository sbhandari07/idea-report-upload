<template>
  <div>
    <b-container fluid>
      <b-overlay :show="show" rounded="sm">
        <b-row class="border-bottom bg-light p-2">
          <b-col cols="11">
            <h3 style="margin-top: 0px; margin-left: 0px">
              <i class="fa-solid fa-magnifying-glass-chart"></i> Initiative Form
            </h3>
          </b-col>
          <b-col
            ><button
              class="btn btn-secondary ml-2"
              style="margin-bottom: 5px"
              @click="$router.go(-1)"
              title="Back"
            >
              <i class="fa-solid fa-circle-arrow-left"></i> Back
            </button></b-col
          >
        </b-row>
        <hr />

        <b-form-group
          id="input-group-2"
          label="Initiative Name :"
          label-for="input-2"
          style="margin-top: 10px"
        >
          <b-form-input
            class="form-control"
            v-model="initiative_name"
            placeholder="Initiative Name"
            @input="$v.initiative_name.$touch()"
            @blur="$v.initiative_name.$touch()"
            :class="{
              'is-invalid': $v.initiative_name.$error,
              'is-valid':
                !$v.initiative_name.$error && $v.initiative_name.$dirty,
            }"
          ></b-form-input>

          <div class="invalid-feedback" v-if="$v.initiative_name.$error">
            Enter Initiative Name.
          </div>
        </b-form-group>

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Initiative Description (in less
              than 250 words)
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="initiative_description"
              placeholder="In less than 250 words, describe the initiative, what it aims to do, the main areas of focus and key performance indicators"
              @input="$v.initiative_description.$touch()"
              @blur="$v.initiative_description.$touch()"
              :class="{
                'is-invalid': $v.initiative_description.$error,
                'is-valid':
                  !$v.initiative_description.$error &&
                  $v.initiative_description.$dirty,
              }"
            ></b-form-textarea>
            <div
              class="invalid-feedback"
              v-if="!$v.initiative_description.required"
            >
              Please Describe.
            </div>
            <div
              class="invalid-feedback"
              style="display: block"
              v-if="!$v.initiative_description.initiativeDescriptionMax"
            >
              Describe in 250 words.
            </div>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Key Research Focus Areas (List
              5 relevant keywords to identify the specific research areas the
              initiative will target)
            </h6>
          </template>

          <div class="row">
            <div class="form-inline">
              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="focus_area"
                style="width: 800px"
                placeholder="Focus Area"
              ></b-form-input>
            </div>

            <button @click="addFA()" type="button" class="btn btn-info btn-sm">
              <i class="fa-solid fa-square-plus"></i> Add Focus Area
            </button>
          </div>

          <div
            class="invalid-feedback"
            style="display: block; font-size: 18px; font-weight: bold"
            v-if="isFAError"
          >
            Please enter Focus Area.
          </div>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Focus Area</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in collFA" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.focus_area }}</td>
                  <td class="text-no-wrap">
                    <button
                      @click="deleteFA(index, item)"
                      class="btn btn-outline-secondary btn-sm"
                      type="button"
                      title="Delete"
                    >
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>

          <div v-if="isFADel">
            <b-modal
              v-model="isFADel"
              title="Delete Confirmation"
              ok-title="Delete"
              ok-variant="danger"
              @ok="getFAConfirmation"
            >
              <p>Are you sure to delete following?</p>
              <pre>{{ faData.focus_area }}</pre>
            </b-modal>
          </div>
        </b-card>

        <b-row style="margin-top: 10px">
          <b-col cols="9"
            ><label class="mr-sm-2" for="inline-form-custom-select-pref"
              >Initiative Timeline :</label
            >
            <b-form-radio-group
              :options="timeline_options"
              name="radio-inline"
              v-model="timeline"
              :class="{
                'form-control is-invalid': $v.timeline.$error,
                'form-control is-valid':
                  !$v.timeline.$error && $v.timeline.$dirty,
              }"
            ></b-form-radio-group>
            <div
              style="
                width: 100%;
                margin-top: 0.25rem;
                font-size: 80%;
                color: #dc3545;
                font-size: x-large;
              "
              v-if="$v.timeline.$error"
            >
              Select Timeline.
            </div>
          </b-col>
        </b-row>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Strategic Alignment
            </h6>
          </template>

          <!-- <div class="row">
            <b-form-textarea
              id="textarea"
              rows="5"
              v-model="strategic_alignment"
              @input="$v.strategic_alignment.$touch()"
              @blur="$v.strategic_alignment.$touch()"
              :class="{
                'is-invalid': $v.strategic_alignment.$error,
                'is-valid':
                  !$v.strategic_alignment.$error &&
                  $v.strategic_alignment.$dirty,
              }"
            ></b-form-textarea>
            <div
              class="invalid-feedback"
              v-if="!$v.strategic_alignment.required"
            >
              Please Describe.
            </div>
          </div> -->

          <div class="row">
            <b-col style="padding-left: 0px">
              <b-form-group
                id="input-group-2"
                label="Refer National Development Strategy :"
                label-for="input-2"
              >
                <b-form-input
                  class="form-control"
                  v-model="ref_nds"
                  placeholder="Provide the reference number"
                ></b-form-input>
              </b-form-group>
            </b-col>
          </div>

          <div class="row">
            <b-col style="padding-left: 0px">
              <b-form-group
                id="input-group-2"
                label="Description :"
                label-for="input-2"
                style="margin-top: 10px"
              >
                <b-form-textarea
                  id="textarea"
                  rows="3"
                  v-model="nds_description"
                  placeholder="Highlight how the initiative supports national targets, identify national champions, and list key stakeholders with their specific roles and contributions."
                ></b-form-textarea>
              </b-form-group>
            </b-col>
          </div>
        </b-card>

        <br />

        <h4 class="border-bottom bg-light p-2">
          Potential Impacts (100 words max each category):
        </h4>

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Scientific Impact
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="scientific_impact"
              placeholder="How the initiative will contribute to advancing scientific research."
              @input="$v.scientific_impact.$touch()"
              @blur="$v.scientific_impact.$touch()"
              :class="{
                'is-invalid': $v.scientific_impact.$error,
                'is-valid':
                  !$v.scientific_impact.$error && $v.scientific_impact.$dirty,
              }"
            ></b-form-textarea>
            <div class="invalid-feedback" v-if="!$v.scientific_impact.required">
              Please Describe.
            </div>
            <div
              class="invalid-feedback"
              style="display: block"
              v-if="!$v.scientific_impact.scientificImpactMax"
            >
              Describe in 100 words.
            </div>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Economic Impact
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="economic_impact"
              placeholder="Potential economic benefits, such as new market opportunities."
              @input="$v.economic_impact.$touch()"
              @blur="$v.economic_impact.$touch()"
              :class="{
                'is-invalid': $v.economic_impact.$error,
                'is-valid':
                  !$v.economic_impact.$error && $v.economic_impact.$dirty,
              }"
            ></b-form-textarea>
            <div class="invalid-feedback" v-if="!$v.economic_impact.required">
              Please Describe.
            </div>
            <div
              class="invalid-feedback"
              style="display: block"
              v-if="!$v.economic_impact.economicImpactMax"
            >
              Describe in 100 words.
            </div>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Environmental/Social Impact
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="env_soc_impact"
              placeholder="How the initiative might influence sustainability, or wellbeing."
              @input="$v.env_soc_impact.$touch()"
              @blur="$v.env_soc_impact.$touch()"
              :class="{
                'is-invalid': $v.env_soc_impact.$error,
                'is-valid':
                  !$v.env_soc_impact.$error && $v.env_soc_impact.$dirty,
              }"
            ></b-form-textarea>
            <div class="invalid-feedback" v-if="!$v.env_soc_impact.required">
              Please Describe.
            </div>
            <div
              class="invalid-feedback"
              style="display: block"
              v-if="!$v.env_soc_impact.envsocImpactMax"
            >
              Describe in 100 words.
            </div>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Policy Impact:
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="policy_impact"
              placeholder="If relevant, how the outcomes could inform or shape national policies."
            ></b-form-textarea>
            <div
              class="invalid-feedback"
              style="display: block"
              v-if="!$v.policy_impact.policyImpactMax"
            >
              Describe in 100 words.
            </div>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Key Deliverables/Milestones
              (Minimum 3)
            </h6>
          </template>

          <div class="row">
            <div
              class="form-inline"
              style="width: 100%; align-items: flex-start"
            >
              <label class="sr-only" for="inline-form-input-name"
                >Deliverable</label
              >
              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="deliverable_name"
                style="width: 400px"
                placeholder="Deliverable Name"
              ></b-form-input>

              <b-form-select
                v-model="deliverable_type"
                style="margin-right: 5px"
                id="input-dt"
              >
                <b-form-select-option value=""
                  >Deliverable Type</b-form-select-option
                >
                <b-form-select-option value="Technology"
                  >Technology</b-form-select-option
                >
                <b-form-select-option value="Software"
                  >Software</b-form-select-option
                >
                <b-form-select-option value="Data">Data</b-form-select-option>
                <b-form-select-option value="Report"
                  >Report</b-form-select-option
                >
                <b-form-select-option value="Journal Publication"
                  >Journal Publication</b-form-select-option
                >

                <b-form-select-option value="Other">Other</b-form-select-option>
              </b-form-select>

              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="deliverable_type_oth"
                style="width: 250px"
                placeholder="Specify Other"
                v-if="deliverable_type == 'Other'"
              ></b-form-input>

              <b-form-textarea
                id="textarea"
                style="width: 20%; margin-right: 5px"
                rows="3"
                v-model="deliverable_description"
                placeholder="Deliverable Description"
              >
              </b-form-textarea>

              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="deliverable_rp"
                style="width: 250px"
                placeholder="Responsible Person"
              ></b-form-input>

              <label class="sr-only" for="inline-form-input-name"
                >Due Date</label
              >
              <datepicker
                class="form-control"
                v-model="deliverable_dt"
                placeholder="Deliverable date"
                style="border: 1px solid black; margin-right: 5px"
              >
              </datepicker>

              <button
                @click="addDeliverable()"
                type="button"
                class="btn btn-info btn-sm"
              >
                <i class="fa-solid fa-square-plus"></i> Add Deliverable
              </button>
            </div>
          </div>

          <div
            class="invalid-feedback"
            style="display: block; font-size: 18px; font-weight: bold"
            v-if="isdeliverableError"
          >
            Please enter Deliverable Name, Deliverable Type, Responsible Person,
            Deliverable date.
          </div>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 85%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Deliverable Name</th>
                  <th class="text-no-wrap">Deliverable Type</th>
                  <th class="text-no-wrap">Deliverable Description</th>
                  <th class="text-no-wrap">Responsible Person</th>
                  <th class="text-no-wrap">Deliverable Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in colldeliverables" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.deliverable_name }}</td>
                  <td v-if="item.deliverable_type !== 'Other'">
                    {{ item.deliverable_type }}
                  </td>
                  <td v-if="item.deliverable_type == 'Other'">
                    {{ item.deliverable_type_oth }}
                  </td>
                  <td>{{ item.deliverable_description }}</td>
                  <td>{{ item.deliverable_rp }}</td>
                  <td>{{ item.deliverable_dt }}</td>
                  <td class="text-no-wrap">
                    <button
                      @click="deleteDeliverable(index, item)"
                      class="btn btn-outline-secondary btn-sm"
                      type="button"
                      title="Delete"
                    >
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>

          <div
            class="invalid-feedback"
            style="display: block"
            v-if="!$v.colldeliverables.vMinimum"
          >
            Minimum 3 Deliverables are mandatory .
          </div>

          <div v-if="isDeliverableDel">
            <b-modal
              v-model="isDeliverableDel"
              title="Delete Confirmation"
              ok-title="Delete"
              ok-variant="danger"
              @ok="getDeliverableConfirmation"
            >
              <p>Are you sure to delete following?</p>
              <pre>{{ deliverableData.deliverable_name }}</pre>
            </b-modal>
          </div>
        </b-card>

        <br />

        <h4 class="border-bottom bg-light p-2">Resource Requirements:</h4>

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
          style="margin-top: 10px"
        >
          <template #header>
            <h6 class="mb-0"><span class="oi oi-target"></span> Workforce</h6>
          </template>

          <div class="row">
            <div class="form-inline" style="width: 100%">
              <b-form-select v-model="category" id="input-role">
                <b-form-select-option value="">Category</b-form-select-option>
                <b-form-select-option value="FTE">FTE</b-form-select-option>
                <b-form-select-option value="NFTE">NFTE</b-form-select-option>
                <b-form-select-option value="Contractor"
                  >Contractor</b-form-select-option
                >
              </b-form-select>

              <b-form-select
                v-model="grade"
                id="input-66"
                style="margin-left: 5px; margin-right: 5px"
              >
                <b-form-select-option value="">Grade</b-form-select-option>
                <b-form-select-option value="9">9</b-form-select-option>
                <b-form-select-option value="10">10</b-form-select-option>
                <b-form-select-option value="11">11</b-form-select-option>
                <b-form-select-option value="12">12</b-form-select-option>
                <b-form-select-option value="13">13</b-form-select-option>
                <b-form-select-option value="14">14</b-form-select-option>
                <b-form-select-option value="15">15</b-form-select-option>
                <b-form-select-option value="16">16</b-form-select-option>
                <b-form-select-option value="17">17</b-form-select-option>
                <b-form-select-option value="18">18</b-form-select-option>
              </b-form-select>

              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="wf_description"
                style="width: 40%"
                placeholder="Title Description"
              ></b-form-input>

              <b-form-select
                v-model="eType"
                id="input-3"
                style="margin-left: 5px; margin-right: 5px"
              >
                <b-form-select-option value="">Type</b-form-select-option>
                <b-form-select-option value="National"
                  >National</b-form-select-option
                >
                <b-form-select-option value="Expat">Expat</b-form-select-option>
              </b-form-select>

              <b-form-select
                v-model="position_category"
                id="input-36"
                style="margin-left: 5px; margin-right: 5px"
              >
                <b-form-select-option value=""
                  >Position Category</b-form-select-option
                >
                <b-form-select-option value="Core">Core</b-form-select-option>
                <b-form-select-option value="Support"
                  >Support</b-form-select-option
                >
              </b-form-select>

              <datepicker
                class="form-control"
                v-model="wf_hire"
                placeholder="Hire Date"
                style="border: 1px solid black; margin-right: 5px"
              >
              </datepicker>
            </div>
          </div>
          <div class="row" style="margin-top: 20px">
            <div
              class="form-inline"
              style="width: 100%; align-items: flex-start"
            >
              <b-form-input
                id="inline-2025"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cntFY2025"
                style="width: 15%"
                type="number"
                min="0"
                placeholder="FY 2025 Count"
              ></b-form-input>
              <b-form-input
                id="inline-2026"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cntFY2026"
                style="width: 15%"
                type="number"
                min="0"
                placeholder="FY 2026 Count"
              ></b-form-input>
              <b-form-input
                id="inline-2027"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cntFY2027"
                style="width: 15%"
                type="number"
                min="0"
                placeholder="FY 2027 Count"
              ></b-form-input>
              <b-form-input
                id="inline-2028"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cntFY2028"
                style="width: 15%"
                type="number"
                min="0"
                placeholder="FY 2028 Count"
              ></b-form-input>
              <b-form-input
                id="inline-2029"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cntFY2029"
                style="width: 15%"
                type="number"
                min="0"
                placeholder="FY 2029 Count"
              ></b-form-input>
              <button
                @click="addWF()"
                type="button"
                class="btn btn-primary btn-sm"
              >
                <i class="fa-solid fa-square-plus"></i> Add Workforce
              </button>
            </div>
          </div>
          <div
            class="invalid-feedback"
            style="display: block; font-size: 18px; font-weight: bold"
            v-if="isWFError"
          >
            Please select category, position category & enter Title description.
          </div>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 100%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Category</th>
                  <th class="text-no-wrap">Grade</th>
                  <th class="text-no-wrap">Description</th>
                  <th class="text-no-wrap">Type</th>
                  <th class="text-no-wrap">Position</th>
                  <th class="text-no-wrap">Hire Date</th>
                  <th class="text-no-wrap">FY25</th>
                  <th class="text-no-wrap">FY26</th>
                  <th class="text-no-wrap">FY27</th>
                  <th class="text-no-wrap">FY28</th>
                  <th class="text-no-wrap">FY29</th>
                  <th class="text-no-wrap">5 Year total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in collWF" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.category }}</td>
                  <td>{{ item.grade }}</td>
                  <td>{{ item.wf_description }}</td>
                  <td>{{ item.eType }}</td>
                  <td>{{ item.position_category }}</td>
                  <td>{{ item.wf_hire }}</td>
                  <td>{{ item.cntFY2025 }}</td>
                  <td>{{ item.cntFY2026 }}</td>
                  <td>{{ item.cntFY2027 }}</td>
                  <td>{{ item.cntFY2028 }}</td>
                  <td>{{ item.cntFY2029 }}</td>
                  <td>{{ total_wf(item) }}</td>
                  <td class="text-no-wrap">
                    <button
                      @click="deleteWF(index, item)"
                      class="btn btn-outline-secondary btn-sm"
                      type="button"
                      title="Delete"
                    >
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>

          <div v-if="isWFDel">
            <b-modal
              v-model="isWFDel"
              title="Delete Confirmation"
              ok-title="Delete"
              ok-variant="danger"
              @ok="getWFConfirmation"
            >
              <p>Are you sure to delete following?</p>
              <pre>{{ wfData.wf_description }}</pre>
            </b-modal>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
          style="margin-top: 10px"
        >
          <template #header>
            <h6 class="mb-0"><span class="oi oi-target"></span> Budget</h6>
          </template>

          <table class="table table-bordered" style="width: 75%">
            <thead class="thead-light">
              <tr>
                <th style="width: 14.28%">QAR</th>
                <th style="width: 14.28%">FY25</th>
                <th style="width: 14.28%">FY26</th>
                <th style="width: 14.28%">FY27</th>
                <th style="width: 14.28%">FY28</th>
                <th style="width: 14.28%">FY29</th>
                <th style="width: 14.32%">5 Year total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in collBudget" :key="index">
                <td style="font-weight: bold">{{ item.type }}</td>
                <td>
                  <input
                    v-model.number="item.fy25"
                    class="form-control"
                    type="number"
                    min="0"
                  />
                </td>
                <td>
                  <input
                    v-model.number="item.fy26"
                    class="form-control"
                    type="number"
                  />
                </td>
                <td>
                  <input
                    v-model.number="item.fy27"
                    class="form-control"
                    type="number"
                  />
                </td>
                <td>
                  <input
                    v-model.number="item.fy28"
                    class="form-control"
                    type="number"
                  />
                </td>
                <td>
                  <input
                    v-model.number="item.fy29"
                    class="form-control"
                    type="number"
                  />
                </td>
                <td>{{ total_rowbudget(item) }}</td>
              </tr>
            </tbody>
            <tfoot role="rowgroup" class>
              <tr role="row" class>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  Net Funding
                </td>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  {{ total_colbudget(25) }}
                </td>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  {{ total_colbudget(26) }}
                </td>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  {{ total_colbudget(27) }}
                </td>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  {{ total_colbudget(28) }}
                </td>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  {{ total_colbudget(29) }}
                </td>
                <td
                  role="columnheader"
                  scope="colspan"
                  class="text-left table-secondary"
                  style="font-weight: bold"
                >
                  {{ total_budget() }}
                </td>
              </tr>
            </tfoot>
          </table>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Capital Cost Breakdown
            </h6>
          </template>

          <div class="row">
            <div
              class="form-inline"
              style="width: 100%; align-items: flex-start"
            >
              <label class="sr-only" for="inline-form-input-name"
                >Deliverable</label
              >
              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cc_item_description"
                style="width: 600px"
                placeholder="Item Description"
              ></b-form-input>

              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="cc_amt"
                style="width: 400px"
                placeholder="Amount"
                type="number"
                min="0"
              ></b-form-input>

              <b-form-select
                v-model="cc_year"
                id="input-role"
                style="margin-right: 5px"
              >
                <b-form-select-option value=""
                  >Year of Expenditure</b-form-select-option
                >
                <b-form-select-option value="FY25">FY25</b-form-select-option>
                <b-form-select-option value="FY26">FY26</b-form-select-option>
                <b-form-select-option value="FY27">FY27</b-form-select-option>
                <b-form-select-option value="FY28">FY28</b-form-select-option>
                <b-form-select-option value="FY29">FY29</b-form-select-option>
              </b-form-select>

              <button
                @click="addCC()"
                type="button"
                class="btn btn-info btn-sm"
              >
                <i class="fa-solid fa-square-plus"></i> Add Capital Cost
              </button>
            </div>
          </div>

          <div
            class="invalid-feedback"
            style="display: block; font-size: 18px; font-weight: bold"
            v-if="isCCError"
          >
            Please enter Item Description, Amount & Tear of Expenditure
            description.
          </div>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 85%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Item Description</th>
                  <th class="text-no-wrap">Amount</th>
                  <th class="text-no-wrap">Year of Expenditure</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in colCC" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.cc_item_description }}</td>
                  <td>{{ item.cc_amt }}</td>
                  <td>{{ item.cc_year }}</td>
                  <td class="text-no-wrap">
                    <button
                      @click="deleteCC(index, item)"
                      class="btn btn-outline-secondary btn-sm"
                      type="button"
                      title="Delete"
                    >
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>

          <div v-if="isCCDel">
            <b-modal
              v-model="isCCDel"
              title="Delete Confirmation"
              ok-title="Delete"
              ok-variant="danger"
              @ok="getCCConfirmation"
            >
              <p>Are you sure to delete following?</p>
              <pre>{{ ccData.cc_item_description }}</pre>
            </b-modal>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Non-Staff Breakdown
            </h6>
          </template>

          <div class="row">
            <div
              class="form-inline"
              style="width: 100%; align-items: flex-start"
            >
              <label class="sr-only" for="inline-form-input-name"
                >Deliverable</label
              >
              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="ns_item_description"
                style="width: 600px"
                placeholder="Item Description"
              ></b-form-input>

              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="ns_amt"
                style="width: 400px"
                placeholder="Amount"
                type="number"
                min="0"
              ></b-form-input>

              <b-form-select
                v-model="ns_year"
                id="input-role"
                style="margin-right: 5px"
              >
                <b-form-select-option value=""
                  >Year of Expenditure</b-form-select-option
                >
                <b-form-select-option value="FY25">FY25</b-form-select-option>
                <b-form-select-option value="FY26">FY26</b-form-select-option>
                <b-form-select-option value="FY27">FY27</b-form-select-option>
                <b-form-select-option value="FY28">FY28</b-form-select-option>
                <b-form-select-option value="FY29">FY29</b-form-select-option>
              </b-form-select>

              <button
                @click="addNS()"
                type="button"
                class="btn btn-info btn-sm"
              >
                <i class="fa-solid fa-square-plus"></i> Add Non-Staff Breakdown
              </button>
            </div>
          </div>

          <div
            class="invalid-feedback"
            style="display: block; font-size: 18px; font-weight: bold"
            v-if="isNSError"
          >
            Please enter Item Description, Amount & Tear of Expenditure
            description.
          </div>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 85%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Item Description</th>
                  <th class="text-no-wrap">Amount</th>
                  <th class="text-no-wrap">Year of Expenditure</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in colNS" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.ns_item_description }}</td>
                  <td>{{ item.ns_amt }}</td>
                  <td>{{ item.ns_year }}</td>
                  <td class="text-no-wrap">
                    <button
                      @click="deletNS(index, item)"
                      class="btn btn-outline-secondary btn-sm"
                      type="button"
                      title="Delete"
                    >
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>

          <div v-if="isNSDel">
            <b-modal
              v-model="isNSDel"
              title="Delete Confirmation"
              ok-title="Delete"
              ok-variant="danger"
              @ok="getNSConfirmation"
            >
              <p>Are you sure to delete following?</p>
              <pre>{{ nsData.ns_item_description }}</pre>
            </b-modal>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Revenue Breakdown
            </h6>
          </template>

          <div class="row">
            <div
              class="form-inline"
              style="width: 100%; align-items: flex-start"
            >
              <label class="sr-only" for="inline-form-input-name"
                >Deliverable</label
              >
              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="rev_item_description"
                style="width: 600px"
                placeholder="Item Description"
              ></b-form-input>

              <b-form-input
                id="inline-form-input-name"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="rev_amt"
                style="width: 400px"
                placeholder="Amount"
              ></b-form-input>

              <b-form-select
                v-model="rev_year"
                id="input-role"
                style="margin-right: 5px"
              >
                <b-form-select-option value=""
                  >Year of Expenditure</b-form-select-option
                >
                <b-form-select-option value="FY25">FY25</b-form-select-option>
                <b-form-select-option value="FY26">FY26</b-form-select-option>
                <b-form-select-option value="FY27">FY27</b-form-select-option>
                <b-form-select-option value="FY28">FY28</b-form-select-option>
                <b-form-select-option value="FY29">FY29</b-form-select-option>
              </b-form-select>

              <button
                @click="addREV()"
                type="button"
                class="btn btn-info btn-sm"
              >
                <i class="fa-solid fa-square-plus"></i> Add Revenue Breakdown
              </button>
            </div>
          </div>

          <div
            class="invalid-feedback"
            style="display: block; font-size: 18px; font-weight: bold"
            v-if="isREVError"
          >
            Please enter Item Description, Amount & Tear of Expenditure
            description.
          </div>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 85%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Item Description</th>
                  <th class="text-no-wrap">Amount</th>
                  <th class="text-no-wrap">Year of Expenditure</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in colREV" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.rev_item_description }}</td>
                  <td>{{ item.rev_amt }}</td>
                  <td>{{ item.rev_year }}</td>
                  <td class="text-no-wrap">
                    <button
                      @click="deletREV(index, item)"
                      class="btn btn-outline-secondary btn-sm"
                      type="button"
                      title="Delete"
                    >
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>

          <div v-if="isREVDel">
            <b-modal
              v-model="isREVDel"
              title="Delete Confirmation"
              ok-title="Delete"
              ok-variant="danger"
              @ok="getREVConfirmation"
            >
              <p>Are you sure to delete following?</p>
              <pre>{{ revData.rev_item_description }}</pre>
            </b-modal>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Principle Relevance and
              Percentage Weighting for the Initiative (Determine the relevance
              of each principle to the initiative and assign appropriate
              weightings.)
            </h6>
            <h6 class="mb-0">Total Weighting percentage should be 100%</h6>
          </template>

          <div class="row">
            <div class="col-9">
              <b-table-simple style="width: 50%">
                <b-tbody>
                  <b-tr>
                    <b-td
                      style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      "
                    >
                      <span>Sustainability </span></b-td
                    >
                    <b-td style="width: 25%">
                      <!-- <div class="input-group">
                        <b-form-input
                          v-model="principle.sustainability"
                          type="number"
                          min="0"
                          max="100"
                        ></b-form-input>
                      </div> -->
                      <vue-number
                        v-model="principle.sustainability"
                        v-bind="number"
                      ></vue-number>
                    </b-td>
                  </b-tr>
                  <b-tr>
                    <b-td
                      style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      "
                    >
                      <span>Nexus </span></b-td
                    >
                    <b-td style="width: 25%">
                      <!-- <div class="input-group">
                        <b-form-input
                          v-model="principle.nexus"
                          type="number"
                          min="0"
                          max="100"
                        >
                        </b-form-input></div
                    > -->

                      <vue-number
                        v-model="principle.nexus"
                        v-bind="number"
                      ></vue-number>
                    </b-td>
                  </b-tr>
                  <b-tr>
                    <b-td
                      style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      "
                    >
                      <span>Circularity </span></b-td
                    >
                    <b-td style="width: 25%">
                      <!-- <div class="input-group">
                        <b-form-input
                          v-model="principle.circularity"
                          type="number"
                          min="0"
                          max="100"
                        ></b-form-input></div
                    > -->

                      <vue-number
                        v-model="principle.circularity"
                        v-bind="number"
                      ></vue-number>
                    </b-td>
                  </b-tr>
                  <b-tr>
                    <b-td
                      style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      "
                    >
                      <span>Resilience </span></b-td
                    >
                    <b-td style="width: 25%">
                      <!-- <div class="input-group">
                        <b-form-input
                          v-model="principle.resilience"
                          type="number"
                          min="0"
                          max="100"
                        ></b-form-input></div
                    > -->

                      <vue-number
                        v-model="principle.resilience"
                        v-bind="number"
                      ></vue-number>
                    </b-td>
                  </b-tr>
                  <b-tr>
                    <b-td
                      style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      "
                    >
                      <span>Local context </span></b-td
                    >
                    <b-td style="width: 25%">
                      <!--                       
                      <div class="input-group">
                        <b-form-input
                          v-model="principle.local_context"
                          type="number"
                          min="0"
                          max="100"
                        ></b-form-input></div
                    > -->

                      <vue-number
                        v-model="principle.local_context"
                        v-bind="number"
                      ></vue-number>
                    </b-td>
                  </b-tr>
                </b-tbody>
              </b-table-simple>
            </div>
          </div>
        </b-card>

        <br />
        <h4 class="border-bottom bg-light p-2">
          Outcomes (Specify target numbers for each expected applicable
          outcome):
        </h4>

        <div class="row">
          <div class="col-9">
            <b-table-simple>
              <b-tbody>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of high impact peer-reviewed publications
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.publication"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Number of inventions/patents submitted </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.patents"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of Master's and PhD Students
                      supervised/co-supervised
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.supervised"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Total amount and number of external research grants
                      secured
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.grants"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of startups from QEERI protected inventions
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.startups"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Number of systems or products piloted </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.piloted"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of systems or products established
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.established"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of consulting / volunteering services provided to
                      local stakeholders
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.consulting"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span> Number of practices influenced </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.practices"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Number of policies influenced </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.policies"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Active joint research projects (research, advisory)
                      within EES
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.ees"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Active joint research projects (research, advisory) with
                      Education City Partners
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.ec_partners"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Active joint research projects (research, advisory) with
                      collaborating Partner/s in Qatar
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.qatar_partners"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Active joint research projects (research, advisory) with
                      international stakeholders/industry
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.internation_partners"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >QAR funding received (internal / external)
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.funding"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of technologies achieving TRL 6 or higher
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.trl6"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span
                      >Number of active partners involved in the initiative
                    </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.active_partners"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Number of new partnerships established </span></b-td
                  >
                  <b-td style="width: 25%"
                    ><div class="input-group">
                      <b-form-input
                        v-model="outcome.partnership"
                        type="number"
                        min="0"
                      ></b-form-input></div
                  ></b-td>
                </b-tr>
              </b-tbody>
            </b-table-simple>
          </div>
        </div>

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Link to Other Initiatives
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="link_other_initiative"
              placeholder="Identify dependent initiatives and categorize degree of dependency (low - medium - high). List and describe the number of 1-2-3 degree integrations. Define the type of dependency (e.g., data, technology, etc.)
"
            ></b-form-textarea>
          </div>
        </b-card>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> Potential future growth areas
              (250 words)
            </h6>
          </template>

          <div class="row">
            <b-form-textarea
              id="textarea"
              rows="3"
              v-model="potential"
              placeholder="Identify and describe potential areas that the initiative may consider in the future ensuring they are within the defined scope and strategy."
            ></b-form-textarea>
            <div
              class="invalid-feedback"
              style="display: block"
              v-if="!$v.potential.potentialImpactMax"
            >
              Describe in 250 words.
            </div>
          </div>
        </b-card>

        <br />

        <h5>Attach Gantt Charts</h5>

        <b-alert v-if="isFileError" show dismissible>
          <b style="color: red">{{ fileerrormsg }}</b>
        </b-alert>

        <b-form-file
          id="file-default"
          ref="file-input"
          @change="onFileSelection"
          style="width: 50%"
        ></b-form-file>
        <br />

        <b-list-group style="width: 50%; margin-top: 5px">
          <b-list-group-item class="list-group-item bg-dark text-white p-2"
            >Files</b-list-group-item
          >

          <b-list-group-item
            variant="light"
            v-for="(f, index) in existFile"
            :key="index"
          >
            <i class="fa-solid fa-link"></i>
            <a
              target="_blank"
              :href="'https://hbkuedu.sharepoint.com' + f.ServerRelativeUrl"
            >
              {{ f.FileName }}
            </a>

            <button
              @click="deleteAttachment(f)"
              class="btn btn-sm btn-secondary ml-2"
              v-if="!is_submitted"
            >
              <i class="fa-solid fa-rectangle-xmark"></i>
            </button>
          </b-list-group-item>
        </b-list-group>

        <b-list-group style="width: 50%; margin-top: 5px">
          <b-list-group-item
            variant="light"
            v-for="(f, file) in files"
            :key="file"
          >
            <i class="fa-solid fa-link"></i>
            <span>
              {{ f.name }}
            </span>

            <button
              @click="removeFile(file)"
              class="btn btn-sm btn-secondary ml-2"
            >
              <i class="fa-solid fa-rectangle-xmark"></i>
            </button>
          </b-list-group-item>
        </b-list-group>

        <!-- Delete Attachment Confirmation Modal -->
        <div v-if="confirmDeleteAttach">
          <b-modal
            v-model="confirmDeleteAttach"
            title="Save Confirmation"
            ok-title="Confirm"
            ok-variant="success"
            @cancel="confirmDeleteAttach == false"
            @ok="confirmAttachDelete(deleteItem)"
          >
            <p>Are you sure to delete selected attachment?</p>
          </b-modal>
        </div>
        <!-- Delete Attachment Confirmation Modal [end]-->

        <hr />
        <div
          class="invalid-feedback"
          style="display: block; font-size: 18px; font-weight: bold"
          v-if="$v.$error"
        >
          Make sure all mandatory fields (Marked with red) are updated.
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: center">
          <button
            class="btn btn-warning"
            @click="draft()"
            style="margin-bottom: 10px"
            type="button"
          >
            Save as draft
            <span class="oi oi-data-transfer-download"></span>
          </button>

          <button
            class="btn btn-primary"
            @click="submission()"
            style="margin-bottom: 10px; margin-left: 5px"
            type="button"
          >
            Submit
            <span class="oi oi-check"></span>
          </button>

          <a
            href="#/"
            class="btn btn-danger"
            style="margin-bottom: 10px; margin-left: 5px"
          >
            Cancel <span class="oi oi-circle-x"></span>
          </a>
        </div>

        <br />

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
.table td,
.table th {
  padding: 0rem;
  vertical-align: middle;
  border-top: 1px solid #dee2e6;
}

.table .thead-light th {
  color: #495057;
  background-color: lightslategrey;
  border-color: #dee2e6;
}
</style>
<script>
import { required, requiredIf } from "vuelidate/lib/validators";

import dataAccess from "@/data_access/IFBLL";

import { component as VueNumber } from "@coders-tm/vue-number-format";
// maximum file size allowed (in bytes)
const MAX_FILE_SIZE = 5242880;
const MAX_FILE_SIZE_TITLE = "5MB";

function vMinimum(value) {
  if (!_.isArray(this.colldeliverables) || this.colldeliverables.length < 3) {
    return false;
  } else {
    return true;
  }
}

function initiativeDescriptionMax(value) {
  if (this.initiative_description) {
    var total = this.initiative_description.split(" ").length;

    if (total > 250) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function scientificImpactMax(value) {
  if (this.scientific_impact) {
    var total = this.scientific_impact.split(" ").length;

    if (total > 100) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function economicImpactMax(value) {
  if (this.economic_impact) {
    var total = this.economic_impact.split(" ").length;

    if (total > 100) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function envsocImpactMax(value) {
  if (this.env_soc_impact) {
    var total = this.env_soc_impact.split(" ").length;

    if (total > 100) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function policyImpactMax(value) {
  if (this.policy_impact) {
    var total = this.policy_impact.split(" ").length;

    if (total > 100) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function potentialImpactMax(value) {
  if (this.potential) {
    var total = this.potential.split(" ").length;

    if (total > 250) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

export default {
  components: {
    VueNumber,
  },
  data() {
    return {
      number: {
        suffix: "%",
        masked: false,
      },
      show: false,
      requestId: 0,
      is_submitted: false,
      files: [],
      existFile: [],
      confirmDeleteAttach: false,
      deleteItem: {},
      isFileError: false,
      initiative_name: "",
      initiative_description: "",
      timeline: "",
      timeline_options: [
        { text: "Medium-Term (3-4 years)", value: "Medium-Term (3-4 years)" },
        { text: "Long-Term (5+ years)", value: "Long-Term (5+ years)" },
      ],
      strategic_alignment: "",
      ref_nds: "",
      nds_description: "",
      scientific_impact: "",
      economic_impact: "",
      env_soc_impact: "",
      policy_impact: "",

      link_other_initiative: "",
      potential: "",

      colldeliverables: [],

      deliverable_name: "",
      deliverable_type: "",
      deliverable_type_oth: "",
      deliverable_description: "",
      deliverable_rp: "",
      deliverable_dt: "",

      isDeliverableDel: false,
      deliverableData: null,
      deliverableIndex: null,

      collFA: [],
      focus_area: "",

      isFADel: false,
      faData: null,
      faIndex: null,

      category: "",
      grade: "",
      wf_description: "",
      position_category: "",
      wf_hire: "",
      eType: "",
      cntFY2025: null,
      cntFY2026: null,
      cntFY2027: null,
      cntFY2028: null,
      cntFY2029: null,

      collWF: [],

      isWFDel: false,
      wfData: null,
      wfIndex: null,

      cc_item_description: "",
      cc_amt: null,
      cc_year: "",

      colCC: [],

      isCCDel: false,
      ccData: null,
      ccIndex: null,

      ns_item_description: "",
      ns_amt: null,
      ns_year: "",

      colNS: [],

      isNSDel: false,
      nsData: null,
      nsIndex: null,

      rev_item_description: "",
      rev_amt: null,
      rev_year: "",

      colREV: [],

      isREVDel: false,
      revData: null,
      revIndex: null,

      isFAError: false,
      isdeliverableError: false,
      isWFError: false,
      isCCError: false,
      isNSError: false,
      isREVError: false,

      outcome: {
        publication: null,
        patents: null,
        supervised: null,
        grants: null,
        startups: null,
        piloted: null,
        established: null,
        consulting: null,
        practices: null,
        policies: null,
        ees: null,
        ec_partners: null,
        qatar_partners: null,
        internation_partners: null,
        funding: null,
        trl6: null,
        active_partners: null,
        partnership: null,
      },

      principle: {
        sustainability: null,
        nexus: null,
        circularity: null,
        resilience: null,
        local_context: null,
      },

      collBudget: [],
    };
  },
  validations: {
    initiative_name: {
      required,
    },
    initiative_description: {
      required,
      initiativeDescriptionMax,
    },
    timeline: {
      required,
    },
    // strategic_alignment: {
    //   required,
    // },
    scientific_impact: {
      required,
      scientificImpactMax,
    },
    economic_impact: {
      required,
      economicImpactMax,
    },
    env_soc_impact: {
      required,
      envsocImpactMax,
    },
    colldeliverables: { vMinimum },
    policy_impact: {
      policyImpactMax,
    },
    potential: {
      potentialImpactMax,
    },
  },
  methods: {
    addFA() {
      this.isFAError = false;

      if (this.focus_area) {
        var fa = {
          focus_area: this.focus_area,
        };

        this.collFA.push(fa);

        this.focus_area = "";
      } else {
        this.isFAError = true;
      }
    },
    deleteFA(index, data) {
      this.isFADel = true;
      this.faData = data;
      this.faIndex = index;
    },
    getFAConfirmation() {
      this.collFA.splice([this.faIndex], 1);
      this.isFADel = false;
      this.faData = null;
      this.faIndex = null;
    },
    addDeliverable() {
      this.isdeliverableError = false;

      if (
        this.deliverable_name &&
        this.deliverable_dt &&
        this.deliverable_rp &&
        this.deliverable_type
      ) {
        var deliverable = {
          deliverable_name: this.deliverable_name,
          deliverable_type: this.deliverable_type,
          deliverable_type_oth: this.deliverable_type_oth,
          deliverable_description: this.deliverable_description,
          deliverable_rp: this.deliverable_rp,
          deliverable_dt: this.deliverable_dt,
        };

        this.colldeliverables.push(deliverable);

        this.deliverable_name = "";
        this.deliverable_type = "";
        this.deliverable_type_oth = "";
        this.deliverable_description = "";
        this.deliverable_rp = "";
        this.deliverable_dt = "";
      } else {
        this.isdeliverableError = true;
      }
    },
    deleteDeliverable(index, data) {
      this.isDeliverableDel = true;
      this.deliverableData = data;
      this.deliverableIndex = index;
    },
    getDeliverableConfirmation() {
      this.colldeliverables.splice([this.deliverableIndex], 1);
      this.isDeliverableDel = false;
      this.deliverableData = null;
      this.deliverableIndex = null;
    },
    addWF() {
      this.isWFError = false;

      if (this.category && this.wf_description && this.position_category) {
        var wf = {
          category: this.category,
          grade: this.category,
          wf_description: this.wf_description,
          position_category: this.position_category,
          wf_hire: this.wf_hire,
          eType: this.eType,
          cntFY2025: this.cntFY2025,
          cntFY2026: this.cntFY2026,
          cntFY2027: this.cntFY2027,
          cntFY2028: this.cntFY2028,
          cntFY2029: this.cntFY2029,
        };

        this.collWF.push(wf);

        this.category = "";
        this.grade = "";
        this.wf_description = "";
        this.position_category = "";
        this.wf_hire = "";
        this.eType = "";
        this.cntFY2025 = null;
        this.cntFY2026 = null;
        this.cntFY2027 = null;
        this.cntFY2028 = null;
        this.cntFY2029 = null;
      } else {
        this.isWFError = true;
      }
    },
    deleteWF(index, data) {
      this.isWFDel = true;
      this.wfData = data;
      this.wfIndex = index;
    },
    getWFConfirmation() {
      this.collWF.splice([this.wfIndex], 1);
      this.isWFDel = false;
      this.wfData = null;
      this.wfIndex = null;
    },
    total_wf(row_item) {
      return (
        Number(row_item.cntFY2025) +
        Number(row_item.cntFY2026) +
        Number(row_item.cntFY2027) +
        Number(row_item.cntFY2028) +
        Number(row_item.cntFY2029)
      );
    },
    addCC() {
      this.isCCError = false;

      if (this.cc_item_description && this.cc_amt && this.cc_year) {
        var cc = {
          cc_item_description: this.cc_item_description,
          cc_amt: this.cc_amt,
          cc_year: this.cc_year,
        };

        this.colCC.push(cc);

        this.cc_item_description = "";
        this.cc_amt = "";
        this.cc_year = "";
      } else {
        this.isCCError = true;
      }
    },
    deleteCC(index, data) {
      this.isCCDel = true;
      this.ccData = data;
      this.ccIndex = index;
    },
    getCCConfirmation() {
      this.colCC.splice([this.ccIndex], 1);
      this.isCCDel = false;
      this.ccData = null;
      this.ccIndex = null;
    },
    addNS() {
      this.isNSError = false;

      if (this.ns_item_description && this.ns_amt && this.ns_year) {
        var ns = {
          ns_item_description: this.ns_item_description,
          ns_amt: this.ns_amt,
          ns_year: this.ns_year,
        };

        this.colNS.push(ns);

        this.ns_item_description = "";
        this.ns_amt = "";
        this.ns_year = "";
      } else {
        this.isNSError = true;
      }
    },
    deletNS(index, data) {
      this.isNSDel = true;
      this.nsData = data;
      this.nsIndex = index;
    },
    getNSConfirmation() {
      this.colNS.splice([this.nsIndex], 1);
      this.isNSDel = false;
      this.nsData = null;
      this.nsIndex = null;
    },
    addREV() {
      this.isREVError = false;

      if (this.rev_item_description && this.rev_amt && this.rev_year) {
        var rev = {
          rev_item_description: this.rev_item_description,
          rev_amt: this.rev_amt,
          rev_year: this.rev_year,
        };

        this.colREV.push(rev);

        this.rev_item_description = "";
        this.rev_amt = "";
        this.rev_year = "";
      } else {
        this.isREVError = true;
      }
    },
    deletREV(index, data) {
      this.isREVDel = true;
      this.revData = data;
      this.revIndex = index;
    },
    getREVConfirmation() {
      this.colREV.splice([this.revIndex], 1);
      this.isREVDel = false;
      this.revData = null;
      this.revIndex = null;
    },
    total_rowbudget(row_item) {
      return (
        row_item.fy25 +
        row_item.fy26 +
        row_item.fy27 +
        row_item.fy28 +
        row_item.fy29
      );
    },
    total_colbudget(yr) {
      var total = 0;

      if (yr == 25) {
        _.forEach(this.collBudget, (item) => {
          if (item.type == "Revenue") {
            total -= _.toNumber(item.fy25);
          } else {
            total += _.toNumber(item.fy25);
          }
        });
      }

      if (yr == 26) {
        _.forEach(this.collBudget, (item) => {
          if (item.type == "Revenue") {
            total -= _.toNumber(item.fy26);
          } else {
            total += _.toNumber(item.fy26);
          }
        });
      }

      if (yr == 27) {
        _.forEach(this.collBudget, (item) => {
          if (item.type == "Revenue") {
            total -= _.toNumber(item.fy27);
          } else {
            total += _.toNumber(item.fy27);
          }
        });
      }

      if (yr == 28) {
        _.forEach(this.collBudget, (item) => {
          if (item.type == "Revenue") {
            total -= _.toNumber(item.fy28);
          } else {
            total += _.toNumber(item.fy28);
          }
        });
      }

      if (yr == 29) {
        _.forEach(this.collBudget, (item) => {
          if (item.type == "Revenue") {
            total -= _.toNumber(item.fy29);
          } else {
            total += _.toNumber(item.fy29);
          }
        });
      }

      return total;
    },
    total_budget() {
      var total = 0;

      _.forEach(this.collBudget, (item) => {
        if (item.type == "Revenue") {
          total -= _.toNumber(item.fy25);
          total -= _.toNumber(item.fy26);
          total -= _.toNumber(item.fy27);
          total -= _.toNumber(item.fy28);
          total -= _.toNumber(item.fy29);
        } else {
          total += _.toNumber(item.fy25);
          total += _.toNumber(item.fy26);
          total += _.toNumber(item.fy27);
          total += _.toNumber(item.fy28);
          total += _.toNumber(item.fy29);
        }
      });
      return total;
    },
    draft() {
      this.show = true;

      dataAccess
        .createUpdateIF(
          this.requestId,
          "No",
          this.initiative_name,
          this.initiative_description,
          JSON.stringify(this.collFA),
          this.timeline,
          this.strategic_alignment,
          this.ref_nds,
          this.nds_description,
          this.scientific_impact,
          this.economic_impact,
          this.env_soc_impact,
          this.policy_impact,
          JSON.stringify(this.colldeliverables),
          JSON.stringify(this.collWF),
          JSON.stringify(this.collBudget),
          JSON.stringify(this.colCC),
          JSON.stringify(this.colNS),
          JSON.stringify(this.colREV),
          JSON.stringify(this.principle),
          JSON.stringify(this.outcome),
          this.link_other_initiative,
          this.potential
        )
        .then((response) => {
          if (response.status === 201) {
            this.requestId = response.data.d.Id;
          }

          return this._savePending();
        })
        .then((success) => {
          return dataAccess.getOPRequestFiles(this.requestId);
        })
        .then((fileData) => {
          if (fileData.data.d.results.length > 0) {
            this.existFile = fileData.data.d.results;
          }
          // this.$refs["file-input"].reset();

          this.files = [];

          toastSavedSuccess(this, "Succcesfully saved form in draft mode");

          this.show = false;
        });
    },
    submission() {
      this.$v.$touch();
      // this.$v.form.idea.$touch();

      if (this.$v.$invalid) {
        return;
      } else {
        this.show = true;

        dataAccess
          .createUpdateIF(
            this.requestId,
            "Yes",
            this.initiative_name,
            this.initiative_description,
            JSON.stringify(this.collFA),
            this.timeline,
            this.strategic_alignment,
            this.ref_nds,
            this.nds_description,
            this.scientific_impact,
            this.economic_impact,
            this.env_soc_impact,
            this.policy_impact,
            JSON.stringify(this.colldeliverables),
            JSON.stringify(this.collWF),
            JSON.stringify(this.collBudget),
            JSON.stringify(this.colCC),
            JSON.stringify(this.colNS),
            JSON.stringify(this.colREV),
            JSON.stringify(this.principle),
            JSON.stringify(this.outcome),
            this.link_other_initiative,
            this.potential
          )
          .then((response) => {
            if (response.status === 201 || response.status === 204) {
              this.is_submitted = true;
            }

            return this._savePending();
          })
          .then((success) => {
            this.show = false;

            this.$router.push({
              name: "Home-msg",
              params: {
                msgkey: "Success",
              },
            });
          });
      }
    },
    async _savePending() {
      for (const item of this.files) {
        await dataAccess.saveOPAttachment(this.requestId, item);
      }
    },
    onFileSelection(event) {
      this.show = true;
      this.isFileError = false;

      var fileElement = event.target;

      var file = fileElement.files[0];

      var match = new RegExp("[~#%&{}+|]|\\.\\.|^\\.|\\.$").test(file.name);
      if (match) {
        //alert("Ivalid file name. The name of the attached file contains invalid characters.");
        this.isFileError = true;
        fileElement.value = null;
        this.show = false;
        return;
      }
      var isValidFileSize = checkIfValidFileSize(file.size, this);

      if (!isValidFileSize) {
        fileElement.value = null;
        this.show = false;
        return;
      }

      parseFileInfo(file)
        .then((fileItem) => {
          this.files.push(fileItem);
          this.show = false;
        })
        .finally(() => {});
      fileElement.value = null;
    },
    removeFile(index) {
      this.files.splice(index, 1);
    },
    deleteAttachment(item) {
      this.confirmDeleteAttach = true;
      this.deleteItem = item;
    },
    confirmAttachDelete(item) {
      this.show = true;
      dataAccess
        .deleteOPAttachment(this.requestId, item.FileName)
        .then((sampleContent) => {
          return dataAccess.getOPRequestFiles(this.requestId);
        })
        .then((fileData) => {
          this.existFile = fileData.data.d.results;

          this.show = false;
        });
    },
  },
  mounted() {
    for (var i = 1; i < 5; i++) {
      var typelist;

      if (i == 1) {
        typelist = "Revenue";
      } else if (i == 2) {
        typelist = "Staff Cost";
      } else if (i == 3) {
        typelist = "Non-staff cost";
      } else if (i == 4) {
        typelist = "Capital Cost";
      }

      var cc = {
        type: typelist,
        fy25: null,
        fy26: null,
        fy27: null,
        fy28: null,
        fy29: null,
      };

      this.collBudget.push(cc);
    }

    LoadForm(this);
  },
};

function LoadForm(v) {
  v.show = true;

  debugger;

  if (v.$route.params.id) {
    v.requestId = parseInt(v.$route.params.id);

    dataAccess
      .getIFByID(v.requestId)
      .then((response) => {
        debugger;
        v.initiative_name = response[0].initiative_name;

        v.initiative_description = response[0].initiative_description;

        if (response[0].collFA) {
          v.collFA = JSON.parse(response[0].collFA);
        }

        v.timeline = response[0].timeline;

        v.strategic_alignment = response[0].strategic_alignment;

        v.ref_nds = response[0].ref_nds;

        v.nds_description = response[0].nds_description;

        v.scientific_impact = response[0].scientific_impact;

        v.economic_impact = response[0].economic_impact;

        v.env_soc_impact = response[0].env_soc_impact;

        v.policy_impact = response[0].policy_impact;

        if (response[0].colldeliverables) {
          v.colldeliverables = JSON.parse(response[0].colldeliverables);
        }

        console.log(JSON.parse(response[0].principle));

        if (response[0].collWF) {
          v.collWF = JSON.parse(response[0].collWF);
        }

        if (response[0].collBudget) {
          v.collBudget = JSON.parse(response[0].collBudget);
        }

        if (response[0].colCC) {
          v.colCC = JSON.parse(response[0].colCC);
        }

        if (response[0].colNS) {
          v.colNS = JSON.parse(response[0].colNS);
        }

        if (response[0].colREV) {
          v.colREV = JSON.parse(response[0].colREV);
        }

        if (response[0].principle) {
          v.principle = JSON.parse(response[0].principle);
        }

        if (response[0].outcome) {
          v.outcome = JSON.parse(response[0].outcome);
        }

        v.link_other_initiative = response[0].link_other_initiative;

        v.potential = response[0].potential;

        if (response[0].isSubmit == "Yes") {
          v.is_submitted = true;
        }

        return dataAccess.getOPRequestFiles(v.requestId);
      })
      .then((fileData) => {
        if (fileData.data.d.results.length > 0) {
          v.existFile = fileData.data.d.results;
        }
        // v.$refs["file-input"].reset();

        v.show = false;
      });
  } else {
    v.show = false;
  }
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

function toastSavedSuccess(vm, msg) {
  vm.$bvToast.toast(msg, {
    autoHideDelay: 8000,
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
</script>