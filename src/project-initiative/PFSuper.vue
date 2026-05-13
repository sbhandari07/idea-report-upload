<template>
    <div>
      <b-container fluid>
        <b-overlay :show="show" rounded="sm">
          <div class="mb-2">
            <b-row class="border-bottom bg-light p-2">
              <b-col cols="11">
                <h3 style="margin-top: 0px; margin-left: 0px">
                  <i class="fa-solid fa-magnifying-glass-chart"></i> Project Form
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
              label="Project Title :"
              label-for="input-2"
              style="margin-top: 10px"
            >
              <b-form-input
                class="form-control"
                v-model="project_title"
                placeholder="Project Title"
                @input="$v.project_title.$touch()"
                @blur="$v.project_title.$touch()"
                :class="{
                  'is-invalid': $v.project_title.$error,
                  'is-valid': !$v.project_title.$error && $v.project_title.$dirty,
                }"
              ></b-form-input>
  
              <div class="invalid-feedback" v-if="$v.project_title.$error">
                Enter Project Title.
              </div>
            </b-form-group>
  
            <b-row>
              <b-form-group
                id="input-group-39"
                label="Project Start :"
                label-for="input-3"
                style="margin-top: 10px; margin-left: 13px"
              >
                <datepicker
                  class="form-control"
                  v-model="project_start"
                  placeholder="Project Start"
                  style="border: 1px solid black; margin-right: 5px"
                  @input="$v.project_start.$touch()"
                  @blur="$v.project_start.$touch()"
                  :class="{
                    'is-invalid': $v.project_start.$error,
                    'is-valid':
                      !$v.project_start.$error && $v.project_start.$dirty,
                  }"
                ></datepicker>
                <div class="invalid-feedback" v-if="$v.project_start.$error">
                  Select Project Start Date.
                </div>
              </b-form-group>
              <b-form-group
                id="input-group-36"
                label="Project End :"
                label-for="input-3"
                style="margin-top: 10px; margin-left: 13px"
              >
                <datepicker
                  class="form-control"
                  v-model="project_end"
                  placeholder="Project End"
                  style="border: 1px solid black; margin-right: 5px"
                  @input="$v.project_end.$touch()"
                  @blur="$v.project_end.$touch()"
                  :class="{
                    'is-invalid': $v.project_end.$error,
                    'is-valid': !$v.project_end.$error && $v.project_end.$dirty,
                  }"
                >
                </datepicker>
                <div class="invalid-feedback" v-if="$v.project_end.$error">
                  Select Project End Date.
                </div>
              </b-form-group>
              <b-form-group
                id="input-group-3"
                label="Project Duration(In Years) :"
                label-for="input-3"
                style="margin-top: 10px; margin-left: 13px"
              >
                <b-form-input
                  class="form-control"
                  type="number"
                  v-model="project_duration"
                  placeholder="Project Duration"
                  style="width: 300px"
                  :class="{
                    'is-invalid': $v.project_duration.$error,
                    'is-valid':
                      !$v.project_duration.$error && $v.project_duration.$dirty,
                  }"
                ></b-form-input>
                <div class="invalid-feedback">
                  Project duration max up to 3 years.
                </div>
              </b-form-group>
            </b-row>
  
            <b-form-group
              id="input-group-in"
              label="Initiative:"
              label-for="input-3"
            >
              <div
                style="width: 100%; height: 50px"
                :class="{
                  'form-control is-invalid': $v.initiative.$error,
                  'form-control is-valid':
                    !$v.initiative.$error && $v.initiative.$dirty,
                }"
              >
                <v-select
                  label="initiative_name"
                  :options="initiative_options"
                  v-model="initiative"
                  @input="$v.initiative.$touch()"
                  @blur="$v.initiative.$touch()"
                  placeholder="Search & Choose"
                ></v-select>
              </div>
              <div class="invalid-feedback" v-if="$v.initiative.$error">
                Select Initiative.
              </div>
            </b-form-group>
  
            <b-row>
              <b-form-group
                id="input-group-4"
                label="Project Status :"
                label-for="input-4"
                style="margin-left: 13px; width: 300px"
              >
                <b-form-select
                  v-model="project_status"
                  id="input-ps"
                  @input="$v.project_status.$touch()"
                  @blur="$v.project_status.$touch()"
                  :class="{
                    'form-control is-invalid': $v.project_status.$error,
                    'form-control is-valid':
                      !$v.project_status.$error && $v.project_status.$dirty,
                  }"
                >
                  <b-form-select-option value=""
                    >Project Status</b-form-select-option
                  >
                  <b-form-select-option value="New">New</b-form-select-option>
                  <b-form-select-option value="Previously Ongoing"
                    >Previously Ongoing</b-form-select-option
                  >
                </b-form-select>
                <div class="invalid-feedback" v-if="$v.project_status.$error">
                  Select Project Status.
                </div>
              </b-form-group>
              <b-form-group
                id="input-group-st"
                label="Ongoing Status :"
                label-for="input-4"
                style="margin-left: 13px; width: 300px"
                v-if="project_status == 'Previously Ongoing'"
              >
                <b-form-select v-model="ongoing_status" id="input-os">
                  <b-form-select-option value=""
                    >Ongoing Status</b-form-select-option
                  >
                  <b-form-select-option value="Ongoing Approved Project"
                    >Ongoing Approved Project</b-form-select-option
                  >
                  <b-form-select-option value="Ongoing Activity"
                    >Ongoing Activity</b-form-select-option
                  >
                  <b-form-select-option value="Ongoing Work Package"
                    >Ongoing Work Package</b-form-select-option
                  >
                </b-form-select>
              </b-form-group>
            </b-row>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Project Description (in less
                  than 250 words)
                </h6>
              </template>
  
              <div class="row">
                <b-form-textarea
                  id="textarea"
                  rows="3"
                  v-model="project_description"
                  placeholder="In less than 250 words, describe the project, the problem it is trying to solve and what it aims to do"
                  @input="$v.project_description.$touch()"
                  @blur="$v.project_description.$touch()"
                  :class="{
                    'is-invalid': $v.project_description.$error,
                    'is-valid':
                      !$v.project_description.$error &&
                      $v.project_description.$dirty,
                  }"
                ></b-form-textarea>
                <div
                  class="invalid-feedback"
                  v-if="!$v.project_description.required"
                >
                  Please Describe.
                </div>
                <div
                  class="invalid-feedback"
                  style="display: block"
                  v-if="!$v.project_description.projectDescriptionMax"
                >
                  Describe in 250 words.
                </div>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Current Knowledge - What do
                  we know (in less than 250 words)
                </h6>
              </template>
  
              <div class="row">
                <b-form-textarea
                  id="textarea"
                  rows="3"
                  v-model="current_knowledge"
                  placeholder="Summarise the existing knowledge or research related to the project (previous or existing QEERI Projects). Highlight any studies that are directly related (published papers)"
                  @input="$v.current_knowledge.$touch()"
                  @blur="$v.current_knowledge.$touch()"
                  :class="{
                    'is-invalid': $v.current_knowledge.$error,
                    'is-valid':
                      !$v.current_knowledge.$error && $v.current_knowledge.$dirty,
                  }"
                ></b-form-textarea>
                <div
                  class="invalid-feedback"
                  v-if="!$v.current_knowledge.required"
                >
                  Please Describe.
                </div>
                <div
                  class="invalid-feedback"
                  style="display: block"
                  v-if="!$v.current_knowledge.currentKnowledgeMax"
                >
                  Describe in 250 words.
                </div>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> New Knowledge - What do we
                  know (in less than 250 words)
                </h6>
              </template>
  
              <div class="row">
                <b-form-textarea
                  id="textarea"
                  rows="3"
                  v-model="new_knowledge"
                  placeholder="Summarise research gaps and aim of project. Define specific research objectives."
                  @input="$v.new_knowledge.$touch()"
                  @blur="$v.new_knowledge.$touch()"
                  :class="{
                    'is-invalid': $v.new_knowledge.$error,
                    'is-valid':
                      !$v.new_knowledge.$error && $v.new_knowledge.$dirty,
                  }"
                ></b-form-textarea>
                <div class="invalid-feedback" v-if="!$v.new_knowledge.required">
                  Please Describe.
                </div>
                <div
                  class="invalid-feedback"
                  style="display: block"
                  v-if="!$v.new_knowledge.newKnowledgeMax"
                >
                  Describe in 250 words.
                </div>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Work Packages
                </h6>
              </template>
  
              <button @click="newWP()" class="btn btn-secondary btn-sm mb-2">
                <span class="oi oi-plus mr-1" aria-hidden="true"></span>Add New
                Work Package
              </button>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 85%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Workpackage Title</th>
                      <th class="text-no-wrap">Leader</th>
                      <th class="text-no-wrap">Start Date</th>
                      <th class="text-no-wrap">End date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody v-if="collWP.length > 0">
                    <tr v-for="(item, index) in collWP" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.wp_title }}</td>
                      <td>{{ item.wp_leader }}</td>
                      <td>{{ item.wp_start_dt }}</td>
                      <td>{{ item.wp_end_dt }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="editWP(index)"
                          class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit"
                        >
                          <span
                            class="oi oi-pencil mr-1"
                            aria-hidden="true"
                          ></span>
                        </button>
                        <button
                          @click="deleteMWP(index, item)"
                          class="btn btn-outline-secondary btn-sm"
                          type="button"
                          title="Delete"
                        >
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-if="collWP.length == 0">
                    <tr colspan="6">
                      <td>No Work package data !</td>
                    </tr>
                  </tbody>
                </table>
              </b-row>
  
              <div v-if="isMWPDel">
                <b-modal
                  v-model="isMWPDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getMWPConfirmation"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ mwpData.wp_title }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Team Members
                </h6>
              </template>
  
              <div class="row">
                <div class="form-inline">
                  <label class="sr-only" for="inline-form-input-name">Name</label>
                  <b-form-input
                    id="inline-form-input-name"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="member"
                    placeholder="Name"
                  ></b-form-input>
  
                  <label class="sr-only" for="inline-form-input-name">Role</label>
                  <!-- <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="role"
                          placeholder="Role"></b-form-input> -->
  
                  <b-form-select
                    v-model="role"
                    id="input-role"
                    style="margin-right: 15px; width: 250px"
                  >
                    <b-form-select-option value="">Role</b-form-select-option>
                    <b-form-select-option value="LPI">LPI</b-form-select-option>
                    <b-form-select-option value="PI">PI</b-form-select-option>
                    <b-form-select-option value="Post Doc"
                      >Post Doc</b-form-select-option
                    >
                    <b-form-select-option value="RA">RA</b-form-select-option>
                    <b-form-select-option value="Technician"
                      >Technician</b-form-select-option
                    >
                    <b-form-select-option value="Engineer"
                      >Engineer</b-form-select-option
                    >
                    <b-form-select-option value="Student"
                      >Student</b-form-select-option
                    >
                  </b-form-select>
  
                  <b-form-input
                    id="inline-form-input-ta"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="time_allocation"
                    placeholder="Time Allocation"
                  ></b-form-input>
                </div>
  
                <button
                  @click="addMember()"
                  type="button"
                  class="btn btn-primary btn-sm"
                >
                  <i class="fa-solid fa-square-plus"></i> Add Team Member
                </button>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 75%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Name</th>
                      <th class="text-no-wrap">Role</th>
                      <th class="text-no-wrap">Time Allocation</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in team_member" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.member }}</td>
                      <td>{{ item.role }}</td>
                      <td>{{ item.time_allocation }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteMember(index, item)"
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
  
              <div v-if="isMemberDel">
                <b-modal
                  v-model="isMemberDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getMemberConfirmation"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ memberData.member }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Strategic Alignment
                </h6>
              </template>
  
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
                      placeholder="Identify the national champions and list key stakeholders with their specific roles and contributions."
                    ></b-form-textarea>
                  </b-form-group>
                </b-col>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Key Deliverables or
                  Milestones for the project (Minimum 3)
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
  
                    <b-form-select-option value="Other"
                      >Other</b-form-select-option
                    >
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
                Please enter Deliverable Name, Deliverable Type, Responsible
                Person, Deliverable date.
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
                    <b-form-select-option value="Expat"
                      >Expat</b-form-select-option
                    >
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
                Please select category, position category & enter Title
                description.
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
                    <i class="fa-solid fa-square-plus"></i> Add Non-Staff
                    Breakdown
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
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Lab and Equipment use
                </h6>
              </template>
  
              <div class="row">
                <b-form-textarea
                  id="textarea"
                  rows="3"
                  v-model="lab_equipment"
                  placeholder="List the relevant affiliated/associated labs. Provide the existing lab assets/equipment that will be used.
  "
                ></b-form-textarea>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Risk Management
                </h6>
              </template>
  
              <div class="row">
                <div
                  class="form-inline"
                  style="width: 100%; align-items: flex-start"
                >
                  <b-form-textarea
                    id="textarea"
                    style="width: 25%; margin-right: 5px"
                    rows="3"
                    v-model="project_risk"
                    placeholder="Risk Description"
                  >
                  </b-form-textarea>
  
                  <b-form-select
                    v-model="risk_impact"
                    id="input-3"
                    style="margin-right: 5px"
                  >
                    <b-form-select-option value="">Impact</b-form-select-option>
                    <b-form-select-option value="Negligible"
                      >Negligible</b-form-select-option
                    >
                    <b-form-select-option value="Marginal"
                      >Marginal</b-form-select-option
                    >
                    <b-form-select-option value="Moderate"
                      >Moderate</b-form-select-option
                    >
                    <b-form-select-option value="Major"
                      >Major</b-form-select-option
                    >
                    <b-form-select-option value="Catastrophic"
                      >Catastrophic</b-form-select-option
                    >
                  </b-form-select>
  
                  <b-form-select
                    v-model="risk_frequency"
                    id="input-3"
                    style="margin-right: 5px; width: 10%"
                  >
                    <b-form-select-option value=""
                      >Likelihood</b-form-select-option
                    >
                    <b-form-select-option value="High">High</b-form-select-option>
                    <b-form-select-option value="Medium"
                      >Medium</b-form-select-option
                    >
                    <b-form-select-option value="Low">Low</b-form-select-option>
                  </b-form-select>
  
                  <b-form-textarea
                    id="textarea"
                    style="width: 25%; margin-right: 5px"
                    rows="3"
                    v-model="risk_mitigation"
                    placeholder="Mitigation Plan"
                  >
                  </b-form-textarea>
  
                  <button
                    @click="addRisk()"
                    type="button"
                    class="btn btn-primary btn-sm"
                  >
                    <i class="fa-solid fa-square-plus"></i> Add Risk
                  </button>
                </div>
              </div>
  
              <div
                class="invalid-feedback"
                style="display: block; font-size: 18px; font-weight: bold"
                v-if="isRiskError"
              >
                Please enter Risks.
              </div>
  
              <b-row>
                <table
                  v-if="collRisk.length > 0"
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 75%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Risks</th>
                      <th class="text-no-wrap">Likelihood</th>
                      <th class="text-no-wrap">Impact</th>
                      <th class="text-no-wrap">Mitigation Plan</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in collRisk" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.project_risk }}</td>
                      <td>{{ item.risk_frequency }}</td>
                      <td>{{ item.risk_impact }}</td>
                      <td>{{ item.risk_mitigation }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteRisk(index, item)"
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
  
              <div v-if="isRiskDel">
                <b-modal
                  v-model="isRiskDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getRiskConfirmation"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ riskData.project_risk }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <br />
            <h4 class="border-bottom bg-light p-2">
              Outcomes (Specify target numbers for each expected outcome):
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
                          >Number of external research grants secured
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
                          >Total amount of external research grants secured
                        </span></b-td
                      >
                      <b-td style="width: 25%"
                        ><div class="input-group">
                          <b-form-input
                            v-model="outcome.grants_amt"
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
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Success Metrics - Identify
                  the criteria for measuring the scuccess of the project
                </h6>
              </template>
  
              <div class="row">
                <div class="form-inline">
                  <b-form-input
                    id="inline-form-input-name"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="kpi"
                    style="width: 800px"
                    placeholder="KPI"
                  ></b-form-input>
  
                  <b-form-input
                    id="inline-form-input-kpitarget"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="kpi_target"
                    style="width: 200px"
                    placeholder="Target"
                    type="number"
                  ></b-form-input>
  
                  <datepicker
                    class="form-control"
                    v-model="target_dt"
                    placeholder="Target date"
                    style="border: 1px solid black; margin-right: 5px"
                  >
                  </datepicker>
                </div>
  
                <button
                  @click="addKPI()"
                  type="button"
                  class="btn btn-info btn-sm"
                >
                  <i class="fa-solid fa-square-plus"></i> Add KPI
                </button>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 75%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">KPI</th>
                      <th class="text-no-wrap">Target</th>
                      <th class="text-no-wrap">Target Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in collKPI" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.kpi }}</td>
                      <td>{{ item.kpi_target }}</td>
                      <td>{{ item.target_dt }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteKPI(index, item)"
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
  
              <div v-if="isKPIDel">
                <b-modal
                  v-model="isKPIDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getKPIConfirmation"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ kpiData.kpi }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Timeline & Milestones
                </h6>
              </template>
              <div class="container">
                <div ref="ganttContainer" class="left-container"></div>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Link to Other
                  Initiatives/Projects
                </h6>
              </template>
  
              <div class="row">
                <b-form-textarea
                  id="textarea"
                  rows="3"
                  v-model="link_other_initiative"
                  placeholder="List and describe the number of degree integrations. State and describe the type of dependancy (data or tech.. Etc.)
  "
                ></b-form-textarea>
              </div>
            </b-card>
  
            <hr />
            <div
              class="invalid-feedback"
              style="display: block; font-size: 18px; font-weight: bold"
              v-if="$v.$error"
            >
              Make sure all mandatory fields (Marked with red) are updated.
            </div>
            <div
              style="
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                margin-top: 10px;
              "
            >
              <button
                class="btn btn-warning"
                @click="draft()"
                style="margin-bottom: 10px"
                type="button"
              >
                Updated
                <span class="oi oi-data-transfer-download"></span>
              </button>
  
             
  
              <a
                href="#/project/manage"
                class="btn btn-danger"
                style="margin-bottom: 10px; margin-left: 5px"
              >
                Cancel <span class="oi oi-circle-x"></span>
              </a>
            </div>
          </div>
  
          <b-modal
            :no-close-on-backdrop="true"
            title="Upload Form"
            @ok="saveWP"
            size="xl"
            :hide-footer="false"
            v-model="formParams.showForm"
            ok-title="Save"
          >
            <h4 class="border-bottom bg-light p-2">Work Package Form</h4>
  
            <div class="row">
              <div class="form-group col">
                <label style="font-weight: bolder; color: darkred">
                  Work Package No -
                  <span v-if="wpmode == 'New'">{{ wp_no }}</span>
                  <span v-if="wpmode == 'Edit'">{{ edit_wp_no }}</span>
                </label>
              </div>
            </div>
  
            <b-form-group
              id="input-group-wp1"
              label="Work Package Title :"
              label-for="input-4"
            >
              <b-form-input
                class="form-control"
                v-model="wp_title"
                placeholder="Work Package Title"
              ></b-form-input>
            </b-form-group>
  
            <b-form-group
              id="input-group-wp3"
              label="Description :"
              label-for="input-4"
              style="margin-top: 10px"
            >
              <b-form-textarea
                id="textarea"
                rows="3"
                v-model="wp_desc"
                placeholder="Brief description of the work package"
              ></b-form-textarea>
            </b-form-group>
  
            <b-row>
              <div class="form-group col">
                <b-form-group
                  id="input-group-wp2"
                  label="Work Package Leader :"
                  label-for="input-4"
                >
                  <b-form-input
                    class="form-control"
                    v-model="wp_leader"
                    placeholder="Work Package Leader"
                  ></b-form-input>
                </b-form-group>
              </div>
              <div class="form-group col">
                <b-form-group
                  id="input-group-wp3"
                  label="Start Date :"
                  label-for="input-4"
                >
                  <datepicker
                    class="form-control"
                    v-model="wp_start_dt"
                    placeholder="Start Date"
                    style="border: 1px solid black; margin-right: 5px"
                  >
                  </datepicker>
                </b-form-group>
              </div>
              <div class="form-group col">
                <b-form-group
                  id="input-group-wp3"
                  label="End Date :"
                  label-for="input-4"
                >
                  <datepicker
                    class="form-control"
                    v-model="wp_end_dt"
                    placeholder="End Date"
                    style="border: 1px solid black; margin-right: 5px"
                  >
                  </datepicker>
                </b-form-group>
              </div>
            </b-row>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Work Package Objectives.
                </h6>
              </template>
  
              <div class="row">
                <div class="form-inline">
                  <label class="sr-only" for="inline-form-input-name"
                    >Objective</label
                  >
                  <b-form-input
                    id="inline-form-input-name"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="objective_wp"
                    style="width: 900px"
                    placeholder="Objective"
                  ></b-form-input>
                </div>
  
                <button
                  @click="addObjectiveWP()"
                  type="button"
                  class="btn btn-primary btn-sm"
                >
                  <i class="fa-solid fa-square-plus"></i> Add Objective
                </button>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 50%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Objective</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in collObjective" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.objective_wp }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteObjectiveWP(index, item)"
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
  
              <div v-if="isobjWPDel">
                <b-modal
                  v-model="isobjWPDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getObjectiveWPConfirmation"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ objWPData.objective_wp }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Team Members
                </h6>
              </template>
  
              <div class="row">
                <div class="form-inline">
                  <label class="sr-only" for="inline-form-input-name">Name</label>
                  <b-form-input
                    id="inline-form-input-name"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_member"
                    placeholder="Name"
                  ></b-form-input>
  
                  <b-form-select
                    v-model="wp_role"
                    id="input-role"
                    style="margin-right: 15px; width: 250px"
                  >
                    <b-form-select-option value="">Role</b-form-select-option>
                    <b-form-select-option value="LPI">LPI</b-form-select-option>
                    <b-form-select-option value="PI">PI</b-form-select-option>
                    <b-form-select-option value="Post Doc"
                      >Post Doc</b-form-select-option
                    >
                    <b-form-select-option value="RA">RA</b-form-select-option>
                    <b-form-select-option value="Technician"
                      >Technician</b-form-select-option
                    >
                    <b-form-select-option value="Engineer"
                      >Engineer</b-form-select-option
                    >
                    <b-form-select-option value="Student"
                      >Student</b-form-select-option
                    >
                  </b-form-select>
  
                  <b-form-input
                    id="inline-form-input-ta"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_time_allocation"
                    placeholder="Time Allocation"
                  ></b-form-input>
                </div>
  
                <button
                  @click="addMemberWP()"
                  type="button"
                  class="btn btn-primary btn-sm"
                >
                  <i class="fa-solid fa-square-plus"></i> Add Team Member
                </button>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 75%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Name</th>
                      <th class="text-no-wrap">Role</th>
                      <th class="text-no-wrap">Time Allocation</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in wp_team_member" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.wp_member }}</td>
                      <td>{{ item.wp_role }}</td>
                      <td>{{ item.wp_time_allocation }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteMemberWP(index, item)"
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
  
              <div v-if="wp_isMemberDel">
                <b-modal
                  v-model="wp_isMemberDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getMemberConfirmationWP"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ wp_memberData.wp_member }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Work Package Task Breakdown
                </h6>
              </template>
  
              <div class="row">
                <div
                  class="form-inline"
                  style="width: 100%; align-items: flex-start"
                >
                  <b-form-input
                    id="inline-form-input-tn"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_task_name"
                    placeholder="Task Name"
                  ></b-form-input>
  
                  <b-form-input
                    id="inline-form-input-tl"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_task_leader"
                    placeholder="Task Leader"
                  ></b-form-input>
  
                  <b-form-textarea
                    id="textarea"
                    style="width: 25%; margin-right: 5px"
                    rows="3"
                    v-model="wp_del_desc"
                    placeholder="Work Package Deliverable Description"
                  >
                  </b-form-textarea>
  
                  <datepicker
                    class="form-control"
                    v-model="wp_expected_dt"
                    placeholder="Expected date"
                    style="border: 1px solid black; margin-right: 5px"
                  >
                  </datepicker>
  
                  <button
                    @click="addTBWP()"
                    type="button"
                    class="btn btn-info btn-sm"
                  >
                    <i class="fa-solid fa-square-plus"></i> Add Task Breakdown
                  </button>
                </div>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 100%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Task Name</th>
                      <th class="text-no-wrap">Task Leader</th>
                      <th class="text-no-wrap">Deliverable Description</th>
                      <th class="text-no-wrap">Expected Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in wp_task_breakdown" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.wp_task_name }}</td>
                      <td>{{ item.wp_task_leader }}</td>
                      <td>{{ item.wp_del_desc }}</td>
                      <td>{{ item.wp_expected_dt }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteTBWP(index, item)"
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
  
              <div v-if="wp_isTaskDel">
                <b-modal
                  v-model="wp_isTaskDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getTBConfirmationWP"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ wp_taskData.wp_task_name }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-form-group
              id="input-group-wp6"
              label="Dependencies :"
              label-for="input-4"
              style="margin-top: 10px"
            >
              <b-form-textarea
                id="textarea"
                rows="3"
                v-model="wp_dependencies"
                placeholder="List any dependencies or linkages to other work package. Describe any interdependencies on external factors (i.e. agreement, data, equipment etc.)"
              ></b-form-textarea>
            </b-form-group>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Work Package Deliverable
                </h6>
              </template>
  
              <div class="row">
                <div
                  class="form-inline"
                  style="width: 100%; align-items: flex-start"
                >
                  <b-form-input
                    id="inline-form-input-name"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_del_name"
                    style="width: 400px"
                    placeholder="Deliverable Name"
                  ></b-form-input>
  
                  <b-form-select
                    v-model="wp_del_type"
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
  
                    <b-form-select-option value="Other"
                      >Other</b-form-select-option
                    >
                  </b-form-select>
  
                  <b-form-input
                    id="inline-form-input-n"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_del_type_oth"
                    style="width: 250px"
                    placeholder="Specify Other"
                    v-if="wp_del_type == 'Other'"
                  ></b-form-input>
  
                  <b-form-textarea
                    id="textarea"
                    style="width: 20%; margin-right: 5px"
                    rows="3"
                    v-model="wp_del_description"
                    placeholder="Deliverable Description"
                  >
                  </b-form-textarea>
  
                  <b-form-input
                    id="inline-form-input-na"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_del_rp"
                    style="width: 250px"
                    placeholder="Responsible Person"
                  ></b-form-input>
  
                  <datepicker
                    class="form-control"
                    v-model="wp_del_ed"
                    placeholder="Expected Date"
                    style="border: 1px solid black; margin-right: 5px"
                  >
                  </datepicker>
  
                  <button
                    @click="addDelWP()"
                    type="button"
                    class="btn btn-info btn-sm"
                  >
                    <i class="fa-solid fa-square-plus"></i> Add Deliverable
                  </button>
                </div>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 100%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Deliverable Name</th>
                      <th class="text-no-wrap">Deliverable Type</th>
                      <th class="text-no-wrap">Deliverable Description</th>
                      <th class="text-no-wrap">Responsible Person</th>
                      <th class="text-no-wrap">Expected Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in wp_del_breakdown" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.wp_del_name }}</td>
                      <td v-if="item.wp_del_type !== 'Other'">
                        {{ item.wp_del_type }}
                      </td>
                      <td v-if="item.wp_del_type == 'Other'">
                        {{ item.wp_del_type_oth }}
                      </td>
                      <td>{{ item.wp_del_description }}</td>
                      <td>{{ item.wp_del_rp }}</td>
                      <td>{{ item.wp_del_ed }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteDelWP(index, item)"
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
  
              <div v-if="wp_isSDDel">
                <b-modal
                  v-model="wp_isSDDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getDelConfirmationWP"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ wp_delData.wp_del_name }}</pre>
                </b-modal>
              </div>
            </b-card>
  
            <b-card
              bg-variant="light"
              border-variant="info"
              header-bg-variant="info"
              header-text-variant="white"
              style="margin-top: 10px"
            >
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Success Metrics
                </h6>
              </template>
  
              <div class="row">
                <div class="form-inline">
                  <b-form-input
                    id="inline-form-input-name"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_kpi"
                    style="width: 600px"
                    placeholder="KPI"
                  ></b-form-input>
  
                  <b-form-input
                    id="inline-form-input-tar"
                    class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="wp_target"
                    style="width: 200px"
                    placeholder="KPI Target"
                    type="number"
                  ></b-form-input>
  
                  <datepicker
                    class="form-control"
                    v-model="wp_target_dt"
                    placeholder="Target date"
                    style="border: 1px solid black; margin-right: 5px"
                  >
                  </datepicker>
                </div>
  
                <button
                  @click="addWPKPI()"
                  type="button"
                  class="btn btn-info btn-sm"
                >
                  <i class="fa-solid fa-square-plus"></i> Add KPI
                </button>
              </div>
  
              <b-row>
                <table
                  class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 75%"
                >
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">KPI</th>
                      <th class="text-no-wrap">Target</th>
                      <th class="text-no-wrap">Target Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in wp_collKPI" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.wp_kpi }}</td>
                      <td>{{ item.wp_target }}</td>
                      <td>{{ item.wp_target_dt }}</td>
                      <td class="text-no-wrap">
                        <button
                          @click="deleteWPKPI(index, item)"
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
  
              <div v-if="wp_isKPIDel">
                <b-modal
                  v-model="wp_isKPIDel"
                  title="Delete Confirmation"
                  ok-title="Delete"
                  ok-variant="danger"
                  @ok="getWPKPIConfirmation"
                >
                  <p>Are you sure to delete following?</p>
                  <pre>{{ wp_kpiData.wp_kpi }}</pre>
                </b-modal>
              </div>
            </b-card>
          </b-modal>
        </b-overlay>
      </b-container>
    </div>
  </template>
  <style>
  @import "~dhtmlx-gantt/codebase/dhtmlxgantt.css";
  
  @media (min-width: 1200px) {
    .modal-xl {
      max-width: 1300px !important;
    }
  }
  
  .container {
    height: 30vh;
    width: 100%;
  }
  .left-container {
    overflow: hidden;
    position: relative;
    height: 100%;
    width: 1550px;
  }
  
  .gantt_grid_scale,
  .gantt_task_scale,
  .gantt_task_vscroll {
    background-color: #eee;
    font-weight: bold;
  }
  
  .gantt_row.odd {
    background-color: #f4f4fb;
  }
  
  .container,
  .container-fluid,
  .container-lg,
  .container-md,
  .container-sm,
  .container-xl,
  .container-xxl {
    --bs-gutter-x: 1.5rem;
    --bs-gutter-y: 0;
    width: 100%;
    padding-right: calc(var(--bs-gutter-x) * 0.5);
    padding-left: calc(var(--bs-gutter-x) * 0.5);
    margin-right: auto;
    margin-left: 0px !important;
  }
  </style>
  <script>
  import { required, requiredIf, between } from "vuelidate/lib/validators";
  
  import dataAccess from "@/data_access/PIBLL";
  
  import emailNotification from "@/email_notification/emailservice";
  
  import mixForm from "../_mixins/form";
  
  import moment from "moment";
  
  import GanttComponent from "@/components/GanttComponent.vue";
  
  import { gantt } from "dhtmlx-gantt";
  
  gantt.plugins({
    tooltip: true,
  });
  
  function vMinimum(value) {
    if (!_.isArray(this.colldeliverables) || this.colldeliverables.length < 3) {
      return false;
    } else {
      return true;
    }
  }
  
  function projectDescriptionMax(value) {
    if (this.project_description) {
      var total = this.project_description.split(" ").length;
  
      if (total > 250) {
        return false;
      } else {
        return true;
      }
    } else {
      return true;
    }
  }
  
  function currentKnowledgeMax(value) {
    if (this.current_knowledge) {
      var total = this.current_knowledge.split(" ").length;
  
      if (total > 250) {
        return false;
      } else {
        return true;
      }
    } else {
      return true;
    }
  }
  
  function newKnowledgeMax(value) {
    if (this.new_knowledge) {
      var total = this.new_knowledge.split(" ").length;
  
      if (total > 250) {
        return false;
      } else {
        return true;
      }
    } else {
      return true;
    }
  }
  
  function roundToTwo(num) {
    return +(Math.round(num + "e+2") + "e-2");
  }
  
  export default {
    mixins: [mixForm],
    components: { GanttComponent },
    data() {
      return {
        task_data: [],
        tasks: {
          data: [],
        },
        show: false,
        requestId: 0,
        project_title: "",
        project_start: "",
        project_end: "",
        project_duration: null,
        project_status: "",
        ongoing_status: "",
        project_description: "",
        current_knowledge: "",
        new_knowledge: "",
        ref_nds: "",
        nds_description: "",
        initiative_options: [],
        initiative: null,
  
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
  
        isdeliverableError: false,
  
        team_member: [],
        member: "",
        role: "",
        time_allocation: "",
        isMemberDel: false,
        memberData: null,
        memberIndex: null,
  
        project_risk: "",
        risk_frequency: "",
        risk_impact: "",
        risk_mitigation: "",
  
        collRisk: [],
        isRiskError: false,
  
        isRiskDel: false,
        riskData: null,
        riskIndex: null,
  
        lab_equipment: "",
  
        outcome: {
          publication: null,
          patents: null,
          supervised: null,
          grants: null,
          grants_amt: null,
        },
  
        link_other_initiative: "",
  
        kpi: "",
        kpi_target: null,
        target_dt: "",
  
        collKPI: [],
  
        isKPIDel: false,
        kpiData: null,
        kpiIndex: null,
  
        isKPIError: false,
  
        pack_no: null,
  
        wp_title: "",
        wp_desc: "",
        wp_leader: "",
  
        wp_start_dt: "",
  
        wp_end_dt: "",
  
        wp_dependencies: "",
  
        collObjective: [],
        objective_wp: "",
  
        isobjWPDel: false,
        objWPData: null,
        objWPIndex: null,
  
        wp_team_member: [],
        wp_member: "",
        wp_role: "",
        wp_time_allocation: "",
        wp_isMemberDel: false,
        wp_memberData: null,
        wp_memberIndex: null,
  
        wp_task_name: "",
        wp_task_leader: "",
        wp_del_desc: "",
        wp_expected_dt: "",
  
        wp_task_breakdown: [],
        wp_isTaskDel: false,
        wp_taskData: null,
        wp_taskIndex: null,
  
        wp_del_name: "",
        wp_del_type: "",
        wp_del_type_oth: "",
        wp_del_description: "",
        wp_del_ed: "",
        wp_del_rp: "",
  
        wp_del_breakdown: [],
        wp_isSDDel: false,
        wp_delData: null,
        wp_delIndex: null,
  
        wp_kpi: "",
        wp_target: "",
        wp_target_dt: "",
  
        wp_collKPI: [],
  
        wp_isKPIDel: false,
        wp_kpiData: null,
        wp_kpiIndex: null,
  
        collWP: [],
  
        wpmode: "",
  
        wpEditIndex: null,
  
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
  
        isWFError: false,
  
        collBudget: [],
  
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
  
        wp_no: 0,
        edit_wp_no: 0,
  
        isCCError: false,
        isNSError: false,
        isREVError: false,
  
        isMWPDel: false,
        mwpData: null,
        mwpIndex: null,
  
        coordinator: 0,
        coordinator_name: "",
        coordinator_email: "",
      };
    },
    validations: {
      project_title: {
        required,
      },
      project_start: {
        required,
      },
      project_end: {
        required,
      },
      project_duration: {
        required,
        between: between(0, 3),
      },
      initiative: {
        required,
      },
      project_status: {
        required,
      },
      project_description: {
        required,
        projectDescriptionMax,
      },
      current_knowledge: {
        required,
        currentKnowledgeMax,
      },
      new_knowledge: {
        required,
        newKnowledgeMax,
      },
      colldeliverables: { vMinimum },
    },
    watch: {
      project_start: function (after, before) {
        if (this.project_start && this.project_end) {
          var a = moment(this.project_end);
          var b = moment(this.project_start);
  
          var mn = a.diff(b, "months");
  
          this.project_duration = roundToTwo(mn / 12);
        }
      },
      project_end: function (after, before) {
        if (this.project_start && this.project_end) {
          var a = moment(this.project_end);
          var b = moment(this.project_start);
  
          var mn = a.diff(b, "months");
  
          this.project_duration = roundToTwo(mn / 12);
        }
      },
      collWP: function (after, before) {
        // alert("change");
        gantt.clearAll();
        // this.wp_no = this.wp_no + 7;
  
        this.collWP.map(function (o) {
          var taskId = gantt.addTask({
            id: o.wp_no,
            text: "Work Package No - " + o.wp_no,
            start_date: o.wp_start_dt,
            end_date: o.wp_end_dt,
            project_title: o.wp_title,
          });
        });
  
        gantt.refreshData();
  
        gantt.render();
      },
    },
    methods: {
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
      addMember() {
        if (this.member && this.role.length > 0) {
          var member = {
            member: this.member,
            role: this.role,
            time_allocation: this.time_allocation,
          };
  
          this.team_member.push(member);
  
          this.member = "";
          this.role = "";
          this.time_allocation = "";
        }
      },
      deleteMember(index, data) {
        this.isMemberDel = true;
        this.memberData = data;
        this.memberIndex = index;
      },
      getMemberConfirmation() {
        this.team_member.splice([this.memberIndex], 1);
        this.isMemberDel = false;
        this.memberData = null;
        this.memberIndex = null;
      },
      addRisk() {
        this.isRiskError = false;
  
        if (this.project_risk) {
          var risk = {
            project_risk: this.project_risk,
            risk_frequency: this.risk_frequency,
            risk_impact: this.risk_impact,
            risk_mitigation: this.risk_mitigation,
          };
  
          this.collRisk.push(risk);
  
          this.project_risk = "";
          this.risk_frequency = "";
          this.risk_impact = "";
          this.risk_mitigation = "";
        } else {
          this.isRiskError = true;
        }
      },
      deleteRisk(index, data) {
        this.isRiskDel = true;
        this.riskData = data;
        this.riskIndex = index;
      },
      getRiskConfirmation() {
        this.collRisk.splice([this.riskIndex], 1);
        this.isRiskDel = false;
        this.riskData = null;
        this.riskIndex = null;
      },
      addKPI() {
        this.isKPIError = false;
  
        if (this.kpi) {
          var kpi = {
            kpi: this.kpi,
            kpi_target: this.kpi_target,
            target_dt: this.target_dt,
          };
  
          this.collKPI.push(kpi);
  
          this.kpi = "";
          this.kpi_target = null;
          this.target_dt = "";
        } else {
          this.isKPIError = true;
        }
      },
      deleteKPI(index, data) {
        this.isKPIDel = true;
        this.kpiData = data;
        this.kpiIndex = index;
      },
      getKPIConfirmation() {
        this.collKPI.splice([this.kpiIndex], 1);
        this.isKPIDel = false;
        this.kpiData = null;
        this.kpiIndex = null;
      },
      addObjectiveWP() {
        if (this.objective_wp) {
          var objective = {
            objective_wp: this.objective_wp,
          };
  
          this.collObjective.push(objective);
  
          this.objective_wp = "";
        }
      },
      deleteObjectiveWP(index, data) {
        this.isobjWPDel = true;
        this.objWPData = data;
        this.objWPIndex = index;
      },
      getObjectiveWPConfirmation() {
        this.collObjective.splice([this.objWPIndex], 1);
        this.isobjWPDel = false;
        this.objWPData = null;
        this.objWPIndex = null;
      },
      addMemberWP() {
        if (this.wp_member && this.wp_role.length > 0) {
          var member = {
            wp_member: this.wp_member,
            wp_role: this.wp_role,
            wp_time_allocation: this.wp_time_allocation,
          };
  
          this.wp_team_member.push(member);
  
          this.wp_member = "";
          this.wp_role = "";
          this.wp_time_allocation = "";
        }
      },
      deleteMemberWP(index, data) {
        this.wp_isMemberDel = true;
        this.wp_memberData = data;
        this.wp_memberIndex = index;
      },
      getMemberConfirmationWP() {
        this.wp_team_member.splice([this.wp_memberIndex], 1);
        this.wp_isMemberDel = false;
        this.wp_memberData = null;
        this.wp_memberIndex = null;
      },
      addTBWP() {
        if (this.wp_task_name) {
          var task_bd = {
            wp_task_name: this.wp_task_name,
            wp_task_leader: this.wp_task_leader,
            wp_del_desc: this.wp_del_desc,
            wp_expected_dt: this.wp_expected_dt,
          };
  
          this.wp_task_breakdown.push(task_bd);
  
          this.wp_task_name = "";
          this.wp_task_leader = "";
          this.wp_del_desc = "";
          this.wp_expected_dt = "";
        }
      },
      deleteTBWP(index, data) {
        this.wp_isTaskDel = true;
        this.wp_taskData = data;
        this.wp_taskIndex = index;
      },
      getTBConfirmationWP() {
        this.wp_task_breakdown.splice([this.wp_taskIndex], 1);
        this.wp_isTaskDel = false;
        this.wp_taskData = null;
        this.wp_taskIndex = null;
      },
      addDelWP() {
        if (this.wp_del_name) {
          var wp_del = {
            wp_del_name: this.wp_del_name,
            wp_del_type: this.wp_del_type,
            wp_del_description: this.wp_del_description,
            wp_del_ed: this.wp_del_ed,
            wp_del_rp: this.wp_del_rp,
          };
  
          this.wp_del_breakdown.push(wp_del);
  
          this.wp_del_name = "";
          this.wp_del_type = "";
          this.wp_del_description = "";
          this.wp_del_ed = "";
          this.wp_del_rp = "";
        }
      },
      deleteDelWP(index, data) {
        this.wp_isSDDel = true;
        this.wp_delData = data;
        this.wp_delIndex = index;
      },
      getDelConfirmationWP() {
        this.wp_del_breakdown.splice([this.wp_delIndex], 1);
        this.wp_isSDDel = false;
        this.wp_delData = null;
        this.wp_delIndex = null;
      },
      addWPKPI() {
        if (this.wp_kpi) {
          var kpi = {
            wp_kpi: this.wp_kpi,
            wp_target: this.wp_target,
            wp_target_dt: this.wp_target_dt,
          };
  
          this.wp_collKPI.push(kpi);
  
          this.wp_kpi = "";
          this.wp_target = null;
          this.wp_target_dt = "";
        }
      },
      deleteWPKPI(index, data) {
        this.wp_isKPIDel = true;
        this.wp_kpiData = data;
        this.wp_kpiIndex = index;
      },
      getWPKPIConfirmation() {
        this.wp_collKPI.splice([this.wp_kpiIndex], 1);
        this.wp_isKPIDel = false;
        this.wp_kpiData = null;
        this.wp_kpiIndex = null;
      },
      newWP() {
        this.wp_title = "";
  
        this.wp_desc = "";
  
        this.wp_leader = "";
  
        this.wp_start_dt = "";
  
        this.wp_end_dt = "";
  
        this.wp_dependencies = "";
  
        this.collObjective = [];
  
        this.wp_team_member = [];
  
        this.wp_task_breakdown = [];
  
        this.wp_del_breakdown = [];
  
        this.wp_collKPI = [];
  
        this.wpmode = "New";
  
        this.wp_no = this.wp_no + 1;
  
        this.formParams.showForm = true;
        // window.scrollTo(0, 0);
      },
      saveWP() {
        var new_wp_no = 0;
  
        if (this.wpmode == "New") {
          new_wp_no = this.wp_no;
        } else {
          new_wp_no = this.edit_wp_no;
        }
  
        var wp = {
          wp_title: this.wp_title,
  
          wp_desc: this.wp_desc,
  
          wp_leader: this.wp_leader,
  
          wp_start_dt: this.wp_start_dt,
  
          wp_end_dt: this.wp_end_dt,
  
          collObjective: this.collObjective,
  
          wp_team_member: this.wp_team_member,
  
          wp_task_breakdown: this.wp_task_breakdown,
  
          wp_dependencies: this.wp_dependencies,
  
          wp_del_breakdown: this.wp_del_breakdown,
  
          wp_collKPI: this.wp_collKPI,
  
          wp_no: new_wp_no,
        };
  
        if (this.wpmode == "New") {
          this.collWP.push(wp);
  
          console.log("hello");
        } else {
          this.$set(this.collWP, this.wpEditIndex, wp);
        }
  
        this.wp_title = "";
  
        this.wp_desc = "";
  
        this.wp_leader = "";
  
        this.wp_start_dt = "";
  
        this.wp_end_dt = "";
  
        this.wp_dependencies = "";
  
        this.collObjective = [];
  
        this.wp_team_member = [];
  
        this.wp_task_breakdown = [];
  
        this.wp_del_breakdown = [];
  
        this.wp_collKPI = [];
  
        this.wpEditIndex = null;
  
        this.wpmode = "";
  
        this.formParams.showForm = false;
  
        this.draft();
      },
      editWP(itemIndex) {
        var modelItem = _.merge({}, this.collWP[itemIndex]);
  
        this.wp_title = modelItem.wp_title;
  
        this.wp_desc = modelItem.wp_desc;
  
        this.wp_leader = modelItem.wp_leader;
  
        this.wp_start_dt = modelItem.wp_start_dt;
  
        this.wp_end_dt = modelItem.wp_end_dt;
  
        this.wp_dependencies = modelItem.wp_dependencies;
  
        this.collObjective = modelItem.collObjective;
  
        this.wp_team_member = modelItem.wp_team_member;
  
        this.wp_task_breakdown = modelItem.wp_task_breakdown;
  
        this.wp_del_breakdown = modelItem.wp_del_breakdown;
  
        this.wp_collKPI = modelItem.wp_collKPI;
  
        this.wpEditIndex = itemIndex;
  
        this.wpmode = "Edit";
  
        this.edit_wp_no = modelItem.wp_no;
  
        this.formParams.showForm = true;
        window.scrollTo(0, 0);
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
      deleteMWP(index, data) {
        this.isMWPDel = true;
        this.mwpData = data;
        this.mwpIndex = index;
      },
      getMWPConfirmation() {
        this.collWP.splice([this.mwpIndex], 1);
        this.isMWPDel = false;
        this.mwpData = null;
        this.mwpIndex = null;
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
  
        if (this.initiative) {
          this.coordinator = this.initiative.coordinatorId;
          this.coordinator_name = this.initiative.coordinator.Title;
          this.coordinator_email = this.initiative.coordinator.EMail;
        }
  
        dataAccess
          .createUpdatePostLP(
            this.requestId,
            "Yes",
            this.project_title,
            this.project_duration,
            this.project_status,
            this.project_description,
            JSON.stringify(this.initiative),
            this.current_knowledge,
            this.new_knowledge,
            JSON.stringify(this.team_member),
            JSON.stringify(this.collWP),
            this.ref_nds,
            this.nds_description,
            JSON.stringify(this.colldeliverables),
            JSON.stringify(this.collWF),
            JSON.stringify(this.collBudget),
            this.lab_equipment,
            JSON.stringify(this.collRisk),
            JSON.stringify(this.outcome),
            JSON.stringify(this.collKPI),
            this.link_other_initiative,
            this.project_start,
            this.project_end,
            this.ongoing_status,
            this.wp_no,
            JSON.stringify(this.colCC),
            JSON.stringify(this.colNS),
            JSON.stringify(this.colREV),
            this.coordinator
          )
          .then((response) => {
            if (response.status === 201) {
              this.requestId = response.data.d.Id;
  
              toastSavedSuccess(this, "Succcesfully Updated");
  
              this.show = false;
            }
            if (response.status === 204) {
              toastSavedSuccess(this, "Succcesfully Updated");
  
              this.show = false;
            }
          });
      },
      submission() {
        this.$v.$touch();
        // this.$v.form.idea.$touch();
  
        if (this.$v.$invalid) {
          return;
        } else {
          this.show = true;
  
          if (this.initiative) {
            this.coordinator = this.initiative.coordinatorId;
            this.coordinator_name = this.initiative.coordinator.Title;
            this.coordinator_email = this.initiative.coordinator.EMail;
          }
  
          dataAccess
            .createUpdatePostLP(
              this.requestId,
              "Yes",
              this.project_title,
              this.project_duration,
              this.project_status,
              this.project_description,
              JSON.stringify(this.initiative),
              this.current_knowledge,
              this.new_knowledge,
              JSON.stringify(this.team_member),
              JSON.stringify(this.collWP),
              this.ref_nds,
              this.nds_description,
              JSON.stringify(this.colldeliverables),
              JSON.stringify(this.collWF),
              JSON.stringify(this.collBudget),
              this.lab_equipment,
              JSON.stringify(this.collRisk),
              JSON.stringify(this.outcome),
              JSON.stringify(this.collKPI),
              this.link_other_initiative,
              this.project_start,
              this.project_end,
              this.ongoing_status,
              this.wp_no,
              JSON.stringify(this.colCC),
              JSON.stringify(this.colNS),
              JSON.stringify(this.colREV),
              this.coordinator,
              "Pending"
            )
            .then((response) => {
              if (response.status === 201) {
                this.requestId = response.data.d.Id;
              }
              if (response.status === 201 || response.status === 204) {
                this.is_submitted = true;
  
                var requestorEmail =
                  this.$store.state.currentUser.email.split("@")[0];
  
                var requestorName = this.$store.state.currentUser.name;
  
                emailNotification.sendForApprovalNotification(
                  this.coordinator_name,
                  this.coordinator_email,
                  this.project_title,
                  requestorName,
                  requestorEmail,
                  this.initiative.initiative_name,
                  this.requestId
                );
              }
            })
            .then(() => {
              this.show = false;
  
              this.$router.push({
                name: "Project Manage",
                params: {
                  msgkey: "Success",
                },
              });
            });
        }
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
  
      dataAccess.getInitiativeMaster().then((items) => {
        console.log(items);
        this.initiative_options = items.map((item) =>
          _.pick(item, [
            "initiative_name",
            "ID",
            "coordinatorId",
            "coordinator.EMail",
            "coordinator.Title",
          ])
        );
  
        LoadForm(this);
      });
  
      gantt.config.date_format = "%Y-%m-%d";
  
      // gantt.config.scales = [
      //   { unit: "month", step: 1, format: "%F, %Y" },
      // ];
  
      gantt.config.columns = [
        { name: "text", label: "Work Package", width: "*", tree: true },
        { name: "start_date", label: "Start time", align: "center" },
        { name: "end_date", label: "End Date", align: "center", width: 100 },
      ];
      gantt.config.drag_resize = false;
      gantt.config.drag_links = false;
      gantt.config.drag_move = false;
      gantt.config.drag_progress = false;
      gantt.config.min_column_width = 100;
      gantt.config.scale_unit = "year";
      gantt.config.scale_height = 60;
      gantt.config.date_scale = "%Y";
      gantt.config.subscales = [{ unit: "month", step: 1, date: "%M" }];
      gantt.skin = "skyblue";
  
      gantt.templates.tooltip_text = function (start, end, task) {
        return (
          "<b>No:</b> " +
          task.text +
          "<br/><b>Title:</b> " +
          task.project_title +
          "<br/><b>Start Date:</b> " +
          moment(task.start_date).format("DD/MM/YYYY") +
          "<br/><b>End Date:</b> " +
          moment(task.end_date).format("DD/MM/YYYY")
        );
      };
  
      gantt.attachEvent("onGanttReady", function () {
        var tooltips = gantt.ext.tooltips;
        tooltips.tooltip.setViewport(gantt.$task_data);
      });
  
      gantt.init(this.$refs.ganttContainer);
      gantt.parse(this.tasks);
  
      //
    },
  };
  
  function LoadForm(v) {
    v.show = true;
  
    if (v.$route.params.id) {
      v.requestId = parseInt(v.$route.params.id);
  
      dataAccess.getPIByID(v.requestId).then((response) => {
        v.project_title = response[0].project_title;
  
        v.coordinator = response[0].coordinatorId;
  
        v.project_duration = response[0].project_duration;
  
        v.project_status = response[0].project_status;
  
        v.project_description = response[0].project_description;
  
        if (response[0].initiative) {
          v.initiative = JSON.parse(response[0].initiative);
        }
  
        v.current_knowledge = response[0].current_knowledge;
  
        v.new_knowledge = response[0].new_knowledge;
  
        if (response[0].team_member) {
          v.team_member = JSON.parse(response[0].team_member);
        }
  
        if (response[0].collWP) {
          v.collWP = JSON.parse(response[0].collWP);
        }
  
        v.ref_nds = response[0].ref_nds;
  
        v.nds_description = response[0].nds_description;
  
        if (response[0].colldeliverables) {
          v.colldeliverables = JSON.parse(response[0].colldeliverables);
        }
  
        if (response[0].collWF) {
          v.collWF = JSON.parse(response[0].collWF);
        }
  
        if (response[0].collBudget) {
          v.collBudget = JSON.parse(response[0].collBudget);
        }
  
        v.lab_equipment = response[0].lab_equipment;
  
        if (response[0].collRisk) {
          v.collRisk = JSON.parse(response[0].collRisk);
        }
  
        if (response[0].outcome) {
          v.outcome = JSON.parse(response[0].outcome);
        }
  
        if (response[0].collKPI) {
          v.collKPI = JSON.parse(response[0].collKPI);
        }
  
        v.link_other_initiative = response[0].link_other_initiative;
  
        v.project_start = response[0].project_start;
        v.project_end = response[0].project_end;
        v.ongoing_status = response[0].ongoing_status;
        v.wp_no = response[0].wp_no;
  
        if (response[0].colCC) {
          v.colCC = JSON.parse(response[0].colCC);
        }
  
        if (response[0].colNS) {
          v.colNS = JSON.parse(response[0].colNS);
        }
  
        if (response[0].colREV) {
          v.colREV = JSON.parse(response[0].colREV);
        }
  
        if (response[0].isSubmit == "Yes") {
          v.is_submitted = true;
        }
  
        // var result = v.collWP.map(function (o) {
        //   var taskId = gantt.addTask(
        //     {
        //       id: o.wp_no,
        //       text: o.wp_title,
        //       start_date: o.wp_start_dt,
        //       end_date: o.wp_end_dt,
        //     },
        //     "",
        //     o.wp_no
        //   );
        // });
  
        // gantt.render();
  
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