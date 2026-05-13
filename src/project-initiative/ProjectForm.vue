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
            <b-col><button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                title="Back">
                <i class="fa-solid fa-circle-arrow-left"></i> Back
              </button></b-col>
          </b-row>
          <hr />

          <b-alert v-if="is_submitted && approval_status == 'Pending'" show variant="danger">Project is Submitted for
            approval !!!</b-alert>

          <b-alert v-if="is_submitted && approval_status == 'Approved'" show variant="success">Project
            Approved</b-alert>

          <ProjectFormDetails :RequestId="requestId" v-if="is_submitted" />
          <div v-if="!is_submitted">

            <b-form-group id="input-group-2" label="Project Title :" label-for="input-2" style="margin-top: 10px">
              <b-form-input class="form-control" v-model="project_title" placeholder="Project Title"
                @input="$v.project_title.$touch()" @blur="$v.project_title.$touch()" :class="{
                  'is-invalid': $v.project_title.$error,
                  'is-valid': !$v.project_title.$error && $v.project_title.$dirty,
                }"></b-form-input>

              <div class="invalid-feedback" v-if="$v.project_title.$error">
                Enter Project Title.
              </div>
            </b-form-group>

            <b-form-group id="input-group-acr" label="Project Acronym :" label-for="input-acr" style="margin-top: 10px"
              v-if="project_year >= 2026">
              <!-- <b-form-input id="input-acr" class="form-control" v-model.trim="project_acronym"
                placeholder="Project Acronym" maxlength="10" style="width: 250px"
                @input="project_acronym = project_acronym.replace(/\s+/g, '').toUpperCase(); $v.project_acronym.$touch()"
                @blur="$v.project_acronym.$touch()" :class="{
                  'is-invalid': $v.project_acronym.$error,
                  'is-valid': !$v.project_acronym.$error && $v.project_acronym.$dirty,
                }"></b-form-input> -->

              <b-form-input id="input-acr" class="form-control" v-model.trim="project_acronym"
                placeholder="Project Acronym" maxlength="5" style="width: 250px" @input="$v.project_acronym.$touch()"
                @blur="$v.project_acronym.$touch()" :class="{
                  'is-invalid': $v.project_acronym.$invalid && $v.project_acronym.$dirty,
                  'is-valid': !$v.project_acronym.$invalid && $v.project_acronym.$dirty
                }"></b-form-input>

              <div class="invalid-feedback" v-if="$v.project_acronym.$error">
                Project Acronym is required and must be one word.
              </div>
            </b-form-group>

            <b-row>
              <b-form-group id="input-group-39" label="Project Start :" label-for="input-3"
                style="margin-top: 10px; margin-left: 13px">
                <datepicker class="form-control" v-model="project_start" placeholder="Project Start"
                  style="border: 1px solid black; margin-right: 5px" @input="$v.project_start.$touch()"
                  @blur="$v.project_start.$touch()" :class="{
                    'is-invalid': $v.project_start.$error,
                    'is-valid':
                      !$v.project_start.$error && $v.project_start.$dirty,
                  }"></datepicker>
                <div class="invalid-feedback" v-if="$v.project_start.$error">
                  Select Project Start Date.
                </div>
              </b-form-group>
              <b-form-group id="input-group-36" label="Project End :" label-for="input-3"
                style="margin-top: 10px; margin-left: 13px">
                <datepicker class="form-control" v-model="project_end" placeholder="Project End"
                  style="border: 1px solid black; margin-right: 5px" @input="$v.project_end.$touch()"
                  @blur="$v.project_end.$touch()" :class="{
                    'is-invalid': $v.project_end.$error,
                    'is-valid': !$v.project_end.$error && $v.project_end.$dirty,
                  }">
                </datepicker>
                <div class="invalid-feedback" v-if="$v.project_end.$error">
                  Select Project End Date.
                </div>
              </b-form-group>
              <b-form-group id="input-group-3" label="Project Duration(In Years) :" label-for="input-3"
                style="margin-top: 10px; margin-left: 13px">
                <b-form-input class="form-control" type="number" v-model="project_duration"
                  placeholder="Project Duration" style="width: 300px" :class="{
                    'is-invalid': $v.project_duration.$error,
                    'is-valid':
                      !$v.project_duration.$error && $v.project_duration.$dirty,
                  }">
                </b-form-input>
                <div class="invalid-feedback">
                  Project duration max up to 3 years.
                </div>
              </b-form-group>
            </b-row>

            <b-form-group id="input-group-2" label="LPI:" label-for="input-2" style="margin-top: 10px">
              <div class="form-control" style="height: 55px;width: 40%;" @input="$v.lpi.$touch()"
                @blur="$v.lpi.$touch()" :class="{
                  'is-invalid': $v.lpi.$error,
                  'is-valid': !$v.lpi.$error && $v.lpi.$dirty,
                }">
                <v-select label="Title" :reduce="person => person.Id" placeholder="Select LPI" :options="user_options"
                  v-model="lpi"></v-select>
              </div>
              <div class="invalid-feedback" v-if="$v.lpi.$error">
                Select LPI.
              </div>
            </b-form-group>


            <b-form-group id="input-group-in" label="Initiative:" label-for="input-3">
              <div style="width: 100%; height: 50px" :class="{
                'form-control is-invalid': $v.initiative.$error,
                'form-control is-valid':
                  !$v.initiative.$error && $v.initiative.$dirty,
              }">
                <v-select label="initiative_name" :options="initiative_options" v-model="initiative"
                  @input="$v.initiative.$touch()" @blur="$v.initiative.$touch()"
                  placeholder="Search & Choose"></v-select>
              </div>
              <div class="invalid-feedback" v-if="$v.initiative.$error">
                Select Initiative.
              </div>
            </b-form-group>

            <b-row>
              <b-form-group id="input-group-4" label="Project Status :" label-for="input-4"
                style="margin-left: 13px; width: 300px">
                <b-form-select v-model="project_status" id="input-ps" @input="$v.project_status.$touch()"
                  @blur="$v.project_status.$touch()" :class="{
                    'form-control is-invalid': $v.project_status.$error,
                    'form-control is-valid':
                      !$v.project_status.$error && $v.project_status.$dirty,
                  }">
                  <b-form-select-option value="">Project Status</b-form-select-option>
                  <b-form-select-option value="New">New</b-form-select-option>
                  <b-form-select-option value="Previously Ongoing">Previously Ongoing</b-form-select-option>
                </b-form-select>
                <div class="invalid-feedback" v-if="$v.project_status.$error">
                  Select Project Status.
                </div>
              </b-form-group>
              <b-form-group id="input-group-st" label="Ongoing Status :" label-for="input-4"
                style="margin-left: 13px; width: 300px" v-if="project_status == 'Previously Ongoing'">
                <b-form-select v-model="ongoing_status" id="input-os">
                  <b-form-select-option value="">Ongoing Status</b-form-select-option>
                  <b-form-select-option value="Ongoing Approved Project">Ongoing Approved Project</b-form-select-option>
                  <b-form-select-option value="Ongoing Activity">Ongoing Activity</b-form-select-option>
                  <b-form-select-option value="Ongoing Work Package">Ongoing Work Package</b-form-select-option>
                </b-form-select>
              </b-form-group>
            </b-row>

            <b-form-group label="Keywords" :state="keywordState"
              invalid-feedback="Please add exactly 5 keywords (no blanks or duplicates).">
              <b-input-group class="mb-2">
                <b-form-input v-model.trim="newKeyword" placeholder="Type a keyword and press Enter"
                  @keydown.enter.prevent="addKeyword" />
                <b-input-group-append>
                  <b-button variant="primary" @click="addKeyword" :disabled="!canAdd">Add</b-button>
                </b-input-group-append>
              </b-input-group>
              <div v-if="formError" class="alert alert-danger py-2">{{ formError }}</div>

              <!-- chips -->
              <div class="d-flex flex-wrap">
                <h3><b-badge v-for="(k, i) in keywords" :key="k" pill variant="info" class="mr-2 mb-2 px-3 py-2">
                    {{ k }}
                    <b-button size="sm" variant="link" class="text-white ml-2 p-0" @click="removeKeyword(i)">
                      &times;
                    </b-button>
                  </b-badge>
                </h3>
              </div>

              <p class="keyword-counter">
                {{keywords.filter(k => k.trim() !== '').length}} / 5 keywords added
              </p>

              <!-- Instruction link -->
              <span class="keyword-instruction">
                Add exactly 5 keywords. Press Enter to add each one. (no blanks or duplicates)
              </span>
            </b-form-group>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Project Description (in less
                  than 250 words)
                </h6>
              </template>

              <div class="row">
                <b-form-textarea id="textarea" rows="3" v-model="project_description"
                  placeholder="In less than 250 words, describe the project, the problem it is trying to solve and what it intends to deliver"
                  @input="$v.project_description.$touch()" @blur="$v.project_description.$touch()" :class="{
                    'is-invalid': $v.project_description.$error,
                    'is-valid':
                      !$v.project_description.$error &&
                      $v.project_description.$dirty,
                  }"></b-form-textarea>
                <div class="invalid-feedback" v-if="!$v.project_description.required">
                  Please Describe.
                </div>
                <div class="invalid-feedback" style="display: block"
                  v-if="!$v.project_description.projectDescriptionMax">
                  Describe in 250 words.
                </div>
              </div>
            </b-card>

            <!-- NEW: Project Objectives -->
            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              v-if="project_year >= 2026" class="mt-3">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-list-rich"></span> List Project Objective
                </h6>
              </template>

              <!-- Input + actions -->
              <b-row class="align-items-start">
                <b-col cols="12" md="11">
                  <b-form-textarea rows="2" v-model="objective_text"
                    placeholder="Enter a project objective and click Add"></b-form-textarea>
                  <small class="text-muted">
                    Tip: Use one objective per entry. You can edit/delete anytime.
                  </small>
                </b-col>

                <b-col cols="12" md="1" class="mt-2 mt-md-0">
                  <button class="btn btn-primary w-100 mb-2" type="button" @click="addOrUpdateObjective()"
                    :disabled="!objective_text || !objective_text.trim()">
                    <i class="fa-solid fa-plus me-1"></i>
                    {{ objective_edit_index === null ? "Add" : "Update" }}
                  </button>

                  <button v-if="objective_edit_index !== null" class="btn btn-outline-secondary w-100" type="button"
                    @click="cancelObjectiveEdit()">
                    <i class="fa-solid fa-xmark me-1"></i> Cancel
                  </button>
                </b-col>
              </b-row>

              <hr class="my-3" />

              <!-- List -->
              <div v-if="!project_objectives || project_objectives.length === 0" class="text-muted">
                No objectives added yet.
              </div>

              <b-table v-else small responsive bordered :items="project_objectives" :fields="objectiveFields"
                class="mb-0">
                <template #cell(sr_no)="data">
                  {{ data.index + 1 }}
                </template>

                <template #cell(objective)="data">
                  <div style="white-space: pre-wrap">{{ data.item.objective }}</div>
                </template>

                <template #cell(actions)="data">
                  <button class="btn btn-sm btn-outline-primary me-2" type="button" @click="editObjective(data.index)">
                    <i class="fa-solid fa-pen"></i>
                  </button>

                  <button class="btn btn-sm btn-outline-danger" type="button" @click="deleteObjective(data.index)">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </template>
              </b-table>


              <div class="invalid-feedback" style="display:block"
                v-if="project_year >= 2026 && project_objectives.length === 0">
                At least one Project Objective is mandatory.
              </div>
            </b-card>
            <!-- /NEW: Project Objectives -->

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Current Knowledge (in less than 250 words)
                </h6>
              </template>

              <div class="row">
                <b-form-textarea id="textarea" rows="3" v-model="current_knowledge"
                  placeholder="Summarise the existing knowledge or research related to the project (previous or existing QEERI Projects). Highlight any studies that are directly related (published papers)"
                  @input="$v.current_knowledge.$touch()" @blur="$v.current_knowledge.$touch()" :class="{
                    'is-invalid': $v.current_knowledge.$error,
                    'is-valid':
                      !$v.current_knowledge.$error && $v.current_knowledge.$dirty,
                  }"></b-form-textarea>
                <div class="invalid-feedback" v-if="!$v.current_knowledge.required">
                  Please Describe.
                </div>
                <div class="invalid-feedback" style="display: block" v-if="!$v.current_knowledge.currentKnowledgeMax">
                  Describe in 250 words.
                </div>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> State of the Art (in less than 250 words)
                </h6>
              </template>

              <div class="row">
                <b-form-textarea id="textarea" rows="3" v-model="new_knowledge"
                  placeholder="Summarise research gaps, the opportunity it captures and what is new."
                  @input="$v.new_knowledge.$touch()" @blur="$v.new_knowledge.$touch()" :class="{
                    'is-invalid': $v.new_knowledge.$error,
                    'is-valid':
                      !$v.new_knowledge.$error && $v.new_knowledge.$dirty,
                  }"></b-form-textarea>
                <div class="invalid-feedback" v-if="!$v.new_knowledge.required">
                  Please Describe.
                </div>
                <div class="invalid-feedback" style="display: block" v-if="!$v.new_knowledge.newKnowledgeMax">
                  Describe in 250 words.
                </div>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              v-if="project_year >= 2026" style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Project Scope
                </h6>
              </template>

              <div class="row">
                <b-form-textarea id="textarea" rows="3" v-model="ProjectScope" @input="$v.ProjectScope.$touch()"
                  @blur="$v.ProjectScope.$touch()" :class="{
                    'is-invalid': $v.ProjectScope.$error,
                    'is-valid':
                      !$v.ProjectScope.$error && $v.ProjectScope.$dirty,
                  }" placeholder="What is included and excluded in the project."></b-form-textarea>

                <div class="invalid-feedback" style="display:block" v-if="project_year >= 2026 && !ProjectScope">
                  Project Scope is mandatory.
                </div>

              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Project Team Members
                </h6>
              </template>

              <div class="row">
                <div class="form-inline">
                  <label class="sr-only" for="inline-form-input-name">Name</label>

                  <v-select label="Title" taggable push-tags @tag="addTMNewOption"
                    placeholder="Choose from list or type a new name" :options="member_user_options"
                    style="width:400px; margin-right: 15px; " v-model="member"></v-select>

                  <b-form-input v-if="isExternalTeamMember && project_year >= 2026" class="mb-2 mr-sm-2 mb-sm-0"
                    v-model="member_organization" placeholder="Organization"
                    style="margin-right: 15px; width: 250px"></b-form-input>

                  <label class="sr-only" for="inline-form-input-name">Role</label>
                  <!-- <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="role"
                        placeholder="Role"></b-form-input> -->

                  <b-form-select v-model="role" id="input-role" style="margin-right: 15px; width: 250px">
                    <b-form-select-option value="">Role</b-form-select-option>
                    <b-form-select-option value="LPI">LPI</b-form-select-option>
                    <b-form-select-option value="PI">PI</b-form-select-option>
                    <b-form-select-option value="Post Doc">Post Doc</b-form-select-option>
                    <b-form-select-option value="RA">RA</b-form-select-option>
                    <b-form-select-option value="Research Associate">Research Associate</b-form-select-option>
                    <b-form-select-option value="Technician">Technician</b-form-select-option>
                    <b-form-select-option value="Engineer">Engineer</b-form-select-option>
                    <b-form-select-option value="Student">Student</b-form-select-option>
                  </b-form-select>

                  <b-form-input id="inline-form-input-ta" class="mb-2 mr-sm-2 mb-sm-0" v-model="time_allocation"
                    placeholder="Time Allocation (%)" type="number" min="1" max="100"
                    style="margin-right: 15px; width: 250px"
                    @input="() => { if (time_allocation > 100 || time_allocation < 0) { time_allocation = 100; } }"></b-form-input>

                </div>

                <button @click="addMember()" type="button" class="btn btn-primary btn-sm" v-if="teamShowForm == 'New'">
                  <i class="fa-solid fa-square-plus"></i> Add Team Member
                </button>
                <button @click="updateTeam()" type="button" class="btn btn-info btn-sm" v-if="teamShowForm == 'Edit'">
                  <i class="fa-solid fa-circle-check"></i> Update Team Member
                </button>

                <button @click="cancelTeam()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                  v-if="teamShowForm == 'Edit'">
                  <i class="fa-solid fa-rectangle-xmark"></i> Cancel Team Member
                </button>
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Name</th>
                      <th class="text-no-wrap" v-if="project_year >= 2026">Organization</th>
                      <th class="text-no-wrap">Role</th>
                      <th class="text-no-wrap">Time Allocation</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in team_member" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.member.Title }}</td>
                      <td v-if="project_year >= 2026">{{ item.member_organization || '' }}</td>
                      <td>{{ item.role }}</td>
                      <td>{{ item.time_allocation }}</td>
                      <td class="text-no-wrap">
                        <button @click="showTeamEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="teamShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>

                        <button @click="deleteMember(index, item)" class="btn btn-outline-secondary btn-sm"
                          type="button" title="Delete" v-if="teamShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isMemberDel">
                <b-modal v-model="isMemberDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getMemberConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ memberData.member.Title }}</pre>
                </b-modal>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Strategic Alignment
                </h6>
              </template>

              <div class="row">
                <b-col style="padding-left: 0px">
                  <b-form-group id="input-group-2" label="Refer National Development Strategy :" label-for="input-2">
                    <b-form-input class="form-control" v-model="ref_nds"
                      placeholder="Provide the reference number"></b-form-input>
                  </b-form-group>
                </b-col>
              </div>

              <div class="row">
                <b-col style="padding-left: 0px">
                  <b-form-group id="input-group-2" label="Description :" label-for="input-2" style="margin-top: 10px">
                    <b-form-textarea id="textarea" rows="3" v-model="nds_description"
                      placeholder="Identify the national champions and list key stakeholders with their specific roles and contributions."></b-form-textarea>
                  </b-form-group>
                </b-col>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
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
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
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
                        <button @click="editWP(index)" class="btn btn-outline-secondary btn-sm mr-1" title="Edit">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deleteMWP(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete">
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
                <b-modal v-model="isMWPDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getMWPConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ mwpData.wp_title }}</pre>
                </b-modal>
              </div>
            </b-card>


            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Key Deliverables for the project (Minimum 3)
                </h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="deliverable_name"
                    style="width: 400px" placeholder="Deliverable Name"></b-form-input>

                  <b-form-select v-model="deliverable_type" style="margin-right: 5px" id="input-dt">
                    <b-form-select-option value="">Deliverable Type</b-form-select-option>
                    <b-form-select-option value="Technology">Technology</b-form-select-option>
                    <b-form-select-option value="Software">Software</b-form-select-option>
                    <b-form-select-option value="Data">Data</b-form-select-option>
                    <b-form-select-option value="Report">Report</b-form-select-option>
                    <b-form-select-option value="Journal Publication">Journal Publication</b-form-select-option>

                    <b-form-select-option value="Other">Other</b-form-select-option>
                  </b-form-select>

                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="deliverable_type_oth"
                    style="width: 250px" placeholder="Specify Other" v-if="deliverable_type == 'Other'"></b-form-input>

                  <b-form-textarea id="textarea" style="width: 20%; margin-right: 5px" rows="3"
                    v-model="deliverable_description" placeholder="Deliverable Description">
                  </b-form-textarea>

                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="deliverable_rp"
                    style="width: 250px" placeholder="Responsible Person"></b-form-input>

                  <label class="sr-only" for="inline-form-input-name">Due Date</label>
                  <datepicker class="form-control" v-model="deliverable_dt" placeholder="Deliverable date"
                    style="border: 1px solid black; margin-right: 5px">
                  </datepicker>

                  <button @click="addDeliverable()" type="button" class="btn btn-info btn-sm"
                    v-if="delShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Deliverable
                  </button>

                  <button @click="updateDeliverable()" type="button" class="btn btn-info btn-sm"
                    v-if="delShowForm == 'Edit'">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>

                  <button @click="cancelDeliverable()" type="button" style="margin-left: 5px"
                    class="btn btn-danger btn-sm" v-if="delShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>
              </div>

              <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold"
                v-if="isdeliverableError">
                Please enter Deliverable Name, Deliverable Type, Responsible
                Person, Deliverable date.
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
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
                        <button @click="showDelEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="delShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deleteDeliverable(index, item)" class="btn btn-outline-secondary btn-sm"
                          type="button" title="Delete" v-if="delShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div class="invalid-feedback" style="display: block" v-if="!$v.colldeliverables.vMinimum">
                Minimum 3 Deliverables are mandatory .
              </div>

              <div v-if="isDeliverableDel">
                <b-modal v-model="isDeliverableDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getDeliverableConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ deliverableData.deliverable_name }}</pre>
                </b-modal>
              </div>
            </b-card>

            <!-- NEW: Milestones for the project -->
            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              v-if="project_year >= 2026" style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Milestones for the project
                </h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <b-form-input class="mb-2 mr-sm-2 mb-sm-0" v-model="milestone_name" style="width: 260px"
                    placeholder="Milestone Name"></b-form-input>

                  <datepicker class="form-control" v-model="milestone_target_dt" placeholder="Target Date"
                    style="border: 1px solid black; margin-right: 5px"></datepicker>

                  <!-- <v-select label="Title" :reduce="person => person.Title" :options="member_user_options"
                    v-model="milestone_responsible_person" placeholder="Responsible Person"
                    style="width: 260px; margin-right: 5px"></v-select> -->

                  <v-select label="Title" taggable push-tags @tag="addTMNewOption"
                    placeholder="Choose from list or type a new name" :options="member_user_options"
                    style="width:400px; margin-right: 15px; " v-model="milestone_responsible_person"></v-select>

                  <v-select label="text" :reduce="item => item.value" :options="workPackageOptions"
                    v-model="milestone_related_wp" multiple placeholder="Related Work Package(s)"
                    style="width: 320px; margin-right: 5px"></v-select>

                  <button @click="addMilestone()" type="button" class="btn btn-info btn-sm" v-if="msShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Milestone
                  </button>

                  <button @click="updateMilestone()" type="button" class="btn btn-info btn-sm"
                    v-if="msShowForm == 'Edit'">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>

                  <button @click="cancelMilestone()" type="button" style="margin-left: 5px"
                    class="btn btn-danger btn-sm" v-if="msShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>
              </div>

              <div class="invalid-feedback" style="display:block; font-size:18px; font-weight:bold"
                v-if="isMilestoneError">
                Please enter Milestone Name and Target Date.
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
                  <thead class="thead-dark">
                    <tr>
                      <th>S#</th>
                      <th>Milestone Name</th>
                      <th>Target Date</th>
                      <th>Responsible Person</th>
                      <th>Related Work Package(s)</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in collMilestones" :key="index">
                      <td class="text-muted">{{ index + 1 }}</td>
                      <td>{{ item.milestone_name }}</td>
                      <td>{{ item.milestone_target_dt }}</td>
                      <td>{{ item.milestone_responsible_person.Title }}</td>
                      <td>{{ Array.isArray(item.milestone_related_wp) ? item.milestone_related_wp.join(', ') : '' }}
                      </td>
                      <td class="text-no-wrap">
                        <button @click="showMilestoneEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="msShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>

                        <button @click="deleteMilestone(index, item)" class="btn btn-outline-secondary btn-sm"
                          type="button" title="Delete" v-if="msShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div class="invalid-feedback" style="display:block"
                v-if="project_year >= 2026 && collMilestones.length === 0">
                At least one milestone is mandatory.
              </div>

              <div v-if="isMilestoneDel">
                <b-modal v-model="isMilestoneDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getMilestoneConfirmation">
                  Are you sure you want to delete this milestone?
                </b-modal>
              </div>
            </b-card>
            <!-- /NEW: Milestones for the project -->

            <!--

            <h4 class="border-bottom bg-light p-2" style="margin-top:10px">Resource Requirements:</h4>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px" class="mb-3">
              <template #header>
                <h6 class="mb-0"><span class="oi oi-target"></span> Workforce</h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%">
                  <b-form-select v-model="category" id="input-role">
                    <b-form-select-option value="">Category</b-form-select-option>
                    <b-form-select-option value="FTE">FTE</b-form-select-option>
                    <b-form-select-option value="NFTE">NFTE</b-form-select-option>
                    <b-form-select-option value="Contractor">Contractor</b-form-select-option>
                  </b-form-select>

                  <b-form-select v-model="grade" id="input-66" style="margin-left: 5px; margin-right: 5px">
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

                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="wf_description"
                    style="width: 40%" placeholder="Title Description"></b-form-input>

                  <b-form-select v-model="eType" id="input-3" style="margin-left: 5px; margin-right: 5px">
                    <b-form-select-option value="">Type</b-form-select-option>
                    <b-form-select-option value="National">National</b-form-select-option>
                    <b-form-select-option value="Expat">Expat</b-form-select-option>
                  </b-form-select>

                  <b-form-select v-model="position_category" id="input-36" style="margin-left: 5px; margin-right: 5px">
                    <b-form-select-option value="">Position Category</b-form-select-option>
                    <b-form-select-option value="Core">Core</b-form-select-option>
                    <b-form-select-option value="Support">Support</b-form-select-option>
                  </b-form-select>

                  <datepicker class="form-control" v-model="wf_hire" placeholder="Hire Date"
                    style="border: 1px solid black; margin-right: 5px">
                  </datepicker>
                </div>
              </div>
              <div class="row" style="margin-top: 20px">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <b-form-input id="inline-2025" class="mb-2 mr-sm-2 mb-sm-0" v-model="cntFY2025" style="width: 15%"
                    type="number" min="0" placeholder="FY 2025 Count"></b-form-input>
                  <b-form-input id="inline-2026" class="mb-2 mr-sm-2 mb-sm-0" v-model="cntFY2026" style="width: 15%"
                    type="number" min="0" placeholder="FY 2026 Count"></b-form-input>
                  <b-form-input id="inline-2027" class="mb-2 mr-sm-2 mb-sm-0" v-model="cntFY2027" style="width: 15%"
                    type="number" min="0" placeholder="FY 2027 Count"></b-form-input>
                  <b-form-input id="inline-2028" class="mb-2 mr-sm-2 mb-sm-0" v-model="cntFY2028" style="width: 15%"
                    type="number" min="0" placeholder="FY 2028 Count"></b-form-input>
                  <b-form-input id="inline-2029" class="mb-2 mr-sm-2 mb-sm-0" v-model="cntFY2029" style="width: 15%"
                    type="number" min="0" placeholder="FY 2029 Count"></b-form-input>
                  <button @click="addWF()" type="button" class="btn btn-primary btn-sm">
                    <i class="fa-solid fa-square-plus"></i> Add Workforce
                  </button>
                </div>
              </div>
              <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold" v-if="isWFError">
                Please select category, position category & enter Title
                description.
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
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
                        <button @click="deleteWF(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isWFDel">
                <b-modal v-model="isWFDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getWFConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ wfData.wf_description }}</pre>
                </b-modal>
              </div>
            </b-card>

            -->

            <h4 class="border-bottom bg-light p-2" style="margin-top:10px">Budget Requirements:</h4>

            <!-- ===== Budget Requirements ===== -->
            <b-card no-body class="c shadow-sm">
              <b-card-header class="bg-info text-black d-flex align-items-center">
                <i class="fas fa-sack-dollar mr-2"></i>
                <span class="mb-0">Budget Requirements</span>
                <b-button size="sm" variant="primary" class="ml-auto" @click="openBudgetModalNew">
                  <i class="fas fa-plus-circle mr-1"></i>Add Budget
                </b-button>
              </b-card-header>

              <b-card-body>
                <b-table :items="budgetList" :fields="budgetFields" small hover responsive="sm" head-variant="dark"
                  show-empty class="mb-0">
                  <template #cell(description)="{ item }">
                    <span :title="item.description">
                      {{ truncate(item.description, 80) }}
                    </span>
                  </template>

                  <template #cell(justification)="{ item }">
                    <span :title="item.justification">
                      {{ truncate(item.justification, 80) }}
                    </span>
                  </template>

                  <template #cell(amount)="{ item }">
                    <div class="text-right">{{ fmtAmount(item.amount) }}</div>
                  </template>

                  <template #cell(actions)="{ item, index }">
                    <div class="text-center">
                      <b-button size="sm" variant="outline-primary" class="mr-2"
                        @click="openBudgetModalEdit(index, item)">
                        <i class="fas fa-edit"></i>
                      </b-button>
                      <b-button size="sm" variant="outline-danger" @click="deleteBudget(index)">
                        <i class="fas fa-trash"></i>
                      </b-button>
                    </div>
                  </template>

                  <template #empty>
                    <div class="text-muted py-3">
                      No budget items added yet. Click <em>Add Item</em> to create one.
                    </div>
                  </template>
                </b-table>
              </b-card-body>
            </b-card>

            <!-- ===== Add/Edit Budget Item Modal (===== -->
            <b-modal id="budget-item-modal" v-model="showBudgetModal" size="xl" :no-close-on-backdrop="true"
              :title="budgetEditIndex >= 0 ? 'Edit Budget Item' : 'Add Budget Item'" hide-footer centered>
              <b-form @submit.prevent="saveBudget">

                <b-row>
                  <b-col>
                    <b-form-group label="Work Package" label-for="wp" :state="fieldState('workPackage')"
                      invalid-feedback="Work Package is required.">
                      <b-form-select id="wp" v-model="budgetForm.workPackage" :options="workPackageSelectOptions"
                        :state="fieldState('workPackage')" @change="budgetTouched = true" />
                      <!-- Optional helper if your options are empty -->
                      <small v-if="workPackageSelectOptions.length <= 1" class="text-danger d-block mt-1">
                        No Work Packages configured. Please add Work Packages first.
                      </small>
                    </b-form-group>
                  </b-col>
                </b-row>
                <b-row>
                  <b-col md="4">
                    <b-form-group label="Financial Year" label-for="fy" description="Select Financial Year"
                      :state="fieldState('financialYear')" invalid-feedback="Financial year is required.">
                      <b-form-select id="fy" v-model="budgetForm.financialYear" :options="yearOptions"
                        :state="fieldState('financialYear')" />
                    </b-form-group>
                  </b-col>

                  <b-col md="4">
                    <b-form-group label="Budget Type" label-for="btype" :state="fieldState('budgetType')"
                      invalid-feedback="Budget type is required.">
                      <b-form-select id="btype" v-model="budgetForm.budgetType" :options="typeOptions"
                        :state="fieldState('budgetType')" />
                    </b-form-group>
                  </b-col>

                  <b-col md="4">
                    <b-form-group label="Amount (QAR)" label-for="amt" :state="fieldState('amount')"
                      invalid-feedback="Enter a positive amount.">
                      <b-form-input id="amt" v-model.number="budgetForm.amount" type="number" min="0.01" step="0.01"
                        placeholder="e.g., 15000" :state="fieldState('amount')" />
                    </b-form-group>
                  </b-col>
                </b-row>

                <b-form-group label="Description (In 200 words)" label-for="desc" :state="fieldState('description')"
                  :invalid-feedback="descInvalidMsg">
                  <b-form-textarea id="desc" v-model.trim="budgetForm.description" rows="2" max-rows="4"
                    placeholder="Short description of the requirement" :state="fieldState('description')"
                    @blur="budgetTouched = true" />
                  <small class="d-block mt-1" :class="descWordCount > wordLimit ? 'text-danger' : 'text-muted'">
                    {{ descWordCount }} / {{ wordLimit }} words
                  </small>
                </b-form-group>

                <b-form-group label="Justification (Explain Importance in 200 words)" label-for="just"
                  :state="fieldState('justification')" :invalid-feedback="justInvalidMsg">
                  <b-form-textarea id="just" v-model.trim="budgetForm.justification" rows="2" max-rows="5"
                    placeholder="Why this is needed / impact" :state="fieldState('justification')"
                    @blur="budgetTouched = true" />
                  <small class="d-block mt-1" :class="justWordCount > wordLimit ? 'text-danger' : 'text-muted'">
                    {{ justWordCount }} / {{ wordLimit }} words
                  </small>
                </b-form-group>

                <div class="d-flex justify-content-end">
                  <b-button variant="outline-secondary" class="mr-2" @click="cancelBudget">
                    Cancel
                  </b-button>
                  <b-button type="submit" variant="primary">
                    <i class="fas fa-save mr-1"></i>Save
                  </b-button>
                </div>
              </b-form>
            </b-modal>

            <!-- ===== Budget Summary: CAPEX & Non-Staff OPEX ===== -->
            <b-card no-body class="mb-3 shadow-sm">
              <b-card-header class="bg-info text-white d-flex align-items-center">
                <i class="fas fa-table mr-2"></i><span>Budget Summary</span>
              </b-card-header>
              <b-card-body>
                <div v-if="summaryYears.length">
                  <div class="table-responsive">
                    <table class="table table-sm table-bordered mb-3">
                      <colgroup>
                        <col :style="colStyleRowHeader" />
                        <col v-for="y in summaryYears" :key="'bud-col-' + y" :style="colStyleYear" />
                        <col :style="colStyleTotal" />
                      </colgroup>
                      <thead class="thead-dark ">
                        <tr>
                          <th class="align-middle">Type \\ Year</th>
                          <th v-for="y in summaryYears" :key="'h-' + y" class="text-right">{{ y }}</th>
                          <th class="text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="r in summaryTypes" :key="'row-' + r">
                          <th class="align-middle">{{ r }}</th>
                          <td v-for="y in summaryYears" :key="'cell-' + r + '-' + y" class="text-right">
                            {{ fmtAmount(summaryMatrix[r][y] || 0) }}
                          </td>
                          <td class="text-right font-weight-bold">
                            {{ fmtAmount(rowTotals[r] || 0) }}
                          </td>
                        </tr>
                      </tbody>

                      <!-- Footer: Total Budget (column totals + grand total) -->
                      <tfoot>
                        <tr class="font-weight-bold table-info">
                          <td>Total Budget</td>
                          <td v-for="y in summaryYears" :key="'f-bud-' + y" class="text-right">
                            {{ fmtAmount(colTotals[y] || 0) }}
                          </td>
                          <td class="text-right">{{ fmtAmount(grandTotal) }}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
                <div v-else class="text-muted">No years configured.</div>
              </b-card-body>
            </b-card>

            <!-- ===== Grant Awarded ===== -->
            <b-card no-body class="mb-3 shadow-sm">
              <b-card-header class="bg-primary text-white d-flex align-items-center">
                <i class="fas fa-award mr-2"></i>
                <span>Grant Awarded</span>
              </b-card-header>

              <b-card-body>
                <!-- Picker + Add -->
                <b-input-group class="mb-3">
                  <b-form-select v-model="selectedGrantId" :options="grantSelectOptions"
                    :disabled="grantSelectOptions.length <= 1" />
                  <b-input-group-append>
                    <b-button variant="success" @click="addSelectedGrant" :disabled="!selectedGrantId">
                      <i class="fas fa-link mr-1"></i>Add Link Grant
                    </b-button>
                  </b-input-group-append>
                </b-input-group>

                <!-- Linked grants table -->


                <b-table :items="grantsAwarded" :fields="grantMergedFields" small hover head-variant="dark" show-empty
                  class="mb-0">
                  <template #table-colgroup>
                    <col :style="colW.name" />
                    <col :style="colW.code" />
                    <!-- Period, Total, 2026–2029 (the “rest”) -->
                    <col :style="colW.other" /> <!-- Period -->
                    <col :style="colW.other" /> <!-- Total Grant -->
                    <col :style="colW.other" /> <!-- 2026 -->
                    <col :style="colW.other" /> <!-- 2027 -->
                    <col :style="colW.other" /> <!-- 2028 -->
                    <col :style="colW.other" /> <!-- 2029 -->
                    <col :style="colW.action" />
                  </template>
                  <!-- Grant Name -->
                  <template #cell(projectName)="{ item }">
                    <span class="d-inline-block" style="max-width: 500px">{{ getProjectName(item) }}</span>
                  </template>
                  <template #cell(projectCode)="{ item }">
                    <span class="d-inline-block" style="max-width: 250px">{{ getProjectCode(item) }}</span>
                  </template>

                  <!-- Period -->
                  <template #cell(period)="{ item }">
                    {{ fmtDate(getStartDate(item)) }} – {{ fmtDate(getEndDate(item)) }}
                  </template>

                  <!-- Total Grant -->
                  <template #cell(totalGrant)="{ item }">
                    <div class="text-right">{{ fmtAmount(getTotalGrant(item)) }}</div>
                  </template>

                  <!-- Year columns (explicit for Vue 2 stability) -->
                  <!-- <template #cell(y2026)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearSumFor(item, '2026')) }}</div>
                  </template>
                  <template #cell(y2027)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearSumFor(item, '2027')) }}</div>
                  </template>
                  <template #cell(y2028)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearSumFor(item, '2028')) }}</div>
                  </template>
                  <template #cell(y2029)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearSumFor(item, '2029')) }}</div>
                  </template> -->

                  <template #cell(y2026)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2026')">
                      {{ fmtAmount(yearSumFor(item, '2026')) }}
                    </div>
                  </template>

                  <template #cell(y2027)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2027')">
                      {{ fmtAmount(yearSumFor(item, '2027')) }}
                    </div>
                  </template>

                  <template #cell(y2028)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2028')">
                      {{ fmtAmount(yearSumFor(item, '2028')) }}
                    </div>
                  </template>

                  <template #cell(y2029)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2029')">
                      {{ fmtAmount(yearSumFor(item, '2029')) }}
                    </div>
                  </template>

                  <template #cell(y2030)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2030')">
                      {{ fmtAmount(yearSumFor(item, '2030')) }}
                    </div>
                  </template>

                  <template #cell(y2031)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2031')">
                      {{ fmtAmount(yearSumFor(item, '2031')) }}
                    </div>
                  </template>

                  <template #cell(y2032)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2032')">
                      {{ fmtAmount(yearSumFor(item, '2032')) }}
                    </div>
                  </template>

                  <template #cell(y2033)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2033')">
                      {{ fmtAmount(yearSumFor(item, '2033')) }}
                    </div>
                  </template>

                  <!-- Action -->
                  <template #cell(actions)="{ index }">
                    <b-button size="sm" variant="outline-danger" @click="removeGrant(index)">
                      <i class="fas fa-trash"></i> Delete
                    </b-button>
                  </template>

                  <template #custom-foot>
                    <tr class="font-weight-bold table-info">
                      <!-- Keep alignment with your fixed-width columns -->
                      <td><!-- Grant Name (blank) --></td>
                      <td><!-- Grant Code (blank) --></td>
                      <td class="text-right">Total</td> <!-- Period column used as label -->


                      <!-- <td class="text-right">{{ fmtAmount(grantTotals.totalGrant) }}</td>
                      <td class="text-right">{{ fmtAmount(grantTotals.y2026) }}</td>
                      <td class="text-right">{{ fmtAmount(grantTotals.y2027) }}</td>
                      <td class="text-right">{{ fmtAmount(grantTotals.y2028) }}</td>
                      <td class="text-right">{{ fmtAmount(grantTotals.y2029) }}</td> -->

                      <td class="text-right">{{ fmtAmount(grantTotals.totalGrant) }}</td>
                      <td v-for="y in budgetYearRange" :key="'grant-total-' + y" class="text-right">
                        {{ fmtAmount(grantTotals['y' + y] || 0) }}
                      </td>
                      <td><!-- Action (blank) --></td>
                    </tr>
                  </template>

                  <template #empty>
                    <div class="text-muted py-3">No grants linked.</div>
                  </template>
                </b-table>

              </b-card-body>
            </b-card>

            <!--

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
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
                      <input v-model.number="item.fy25" class="form-control" type="number" min="0" />
                    </td>
                    <td>
                      <input v-model.number="item.fy26" class="form-control" type="number" />
                    </td>
                    <td>
                      <input v-model.number="item.fy27" class="form-control" type="number" />
                    </td>
                    <td>
                      <input v-model.number="item.fy28" class="form-control" type="number" />
                    </td>
                    <td>
                      <input v-model.number="item.fy29" class="form-control" type="number" />
                    </td>
                    <td>{{ total_rowbudget(item) }}</td>
                  </tr>
                </tbody>
                <tfoot role="rowgroup" class>
                  <tr role="row" class>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      Net Funding
                    </td>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      {{ total_colbudget(25) }}
                    </td>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      {{ total_colbudget(26) }}
                    </td>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      {{ total_colbudget(27) }}
                    </td>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      {{ total_colbudget(28) }}
                    </td>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      {{ total_colbudget(29) }}
                    </td>
                    <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                      {{ total_budget() }}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </b-card>

            <br />

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Capital Cost Breakdown
                </h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="cc_item_description"
                    style="width: 600px" placeholder="Item Description"></b-form-input>

                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="cc_amt"
                    style="width: 400px" placeholder="Amount" type="number" min="0"></b-form-input>

                  <b-form-select v-model="cc_year" id="input-role" style="margin-right: 5px">
                    <b-form-select-option value="">Year of Expenditure</b-form-select-option>
                    <b-form-select-option value="FY25">FY25</b-form-select-option>
                    <b-form-select-option value="FY26">FY26</b-form-select-option>
                    <b-form-select-option value="FY27">FY27</b-form-select-option>
                    <b-form-select-option value="FY28">FY28</b-form-select-option>
                    <b-form-select-option value="FY29">FY29</b-form-select-option>
                  </b-form-select>

                  <button @click="addCC()" type="button" class="btn btn-info btn-sm" v-if="ccShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Capital Cost
                  </button>

                  <button @click="updateCC()" type="button" class="btn btn-info btn-sm" v-if="ccShowForm == 'Edit'">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>

                  <button @click="cancelCC()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                    v-if="ccShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>
              </div>

              <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold" v-if="isCCError">
                Please enter Item Description, Amount & Tear of Expenditure
                description.
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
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
                        <button @click="showCCEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="ccShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deleteCC(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete" v-if="ccShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isCCDel">
                <b-modal v-model="isCCDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getCCConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ ccData.cc_item_description }}</pre>
                </b-modal>
              </div>
            </b-card>

            <br />

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Non-Staff Breakdown
                </h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="ns_item_description"
                    style="width: 600px" placeholder="Item Description"></b-form-input>

                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="ns_amt"
                    style="width: 400px" placeholder="Amount" type="number" min="0"></b-form-input>

                  <b-form-select v-model="ns_year" id="input-role" style="margin-right: 5px">
                    <b-form-select-option value="">Year of Expenditure</b-form-select-option>
                    <b-form-select-option value="FY25">FY25</b-form-select-option>
                    <b-form-select-option value="FY26">FY26</b-form-select-option>
                    <b-form-select-option value="FY27">FY27</b-form-select-option>
                    <b-form-select-option value="FY28">FY28</b-form-select-option>
                    <b-form-select-option value="FY29">FY29</b-form-select-option>
                  </b-form-select>

                  <button @click="addNS()" type="button" class="btn btn-info btn-sm" v-if="nsShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Non-Staff
                    Breakdown
                  </button>

                  <button @click="updateNS()" type="button" class="btn btn-info btn-sm" v-if="nsShowForm == 'Edit'">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>
                  <button @click="cancelNS()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                    v-if="nsShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>
              </div>

              <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold" v-if="isNSError">
                Please enter Item Description, Amount & Tear of Expenditure
                description.
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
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
                        <button @click="showNSEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="nsShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deletNS(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete" v-if="nsShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isNSDel">
                <b-modal v-model="isNSDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getNSConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ nsData.ns_item_description }}</pre>
                </b-modal>
              </div>
            </b-card>

            <br />

            -->

            <!-- ===== Lab Project Revenue ===== -->
            <b-card no-body class="mb-3 shadow-sm">
              <b-card-header class="bg-primary text-white d-flex align-items-center">
                <i class="fas fa-flask mr-2"></i><span>Lab Project Revenue</span>
              </b-card-header>

              <b-card-body>
                <!-- Picker + Link button -->
                <b-input-group class="mb-3">
                  <b-form-select v-model="selectedLabKey" :options="labSelectOptions"
                    :disabled="labSelectOptions.length <= 1" />
                  <b-input-group-append>
                    <b-button variant="success" :disabled="!selectedLabKey" @click="linkSelectedLabProject">
                      <i class="fas fa-link mr-1"></i> Link Lab project
                    </b-button>
                  </b-input-group-append>
                </b-input-group>

                <!-- Linked Lab projects table -->
                <b-table :items="lab_project" :fields="labTableFields" small hover head-variant="dark" show-empty
                  class="mb-0">

                  <template #table-colgroup>
                    <col :style="labColW.name" /> <!-- Lab Name (10%) -->
                    <col :style="labColW.title" /> <!-- Project Title (15%) -->
                    <col :style="labColW.work" /> <!-- Work Type (10%) -->
                    <col :style="labColW.other" /> <!-- Period (10%) -->
                    <col :style="labColW.other" /> <!-- Total Revenue (10%) -->
                    <col :style="labColW.other" /> <!-- 2026 (10%) -->
                    <col :style="labColW.other" /> <!-- 2027 (10%) -->
                    <col :style="labColW.other" /> <!-- 2028 (10%) -->
                    <col :style="labColW.other" /> <!-- 2029 (10%) -->
                    <col :style="labColW.action" /> <!-- Action (5%) -->
                  </template>
                  <template #cell(labName)="{ item }">
                    {{ item.main_lab }} - {{ item.lab }}
                  </template>

                  <template #cell(project_title)="{ item }">
                    {{ item.project_title }}
                  </template>

                  <template #cell(work_type)="{ item }">
                    {{ item.work_type }}
                  </template>

                  <template #cell(period)="{ item }">
                    {{ fmtDate(item.wt_start_dt) }} – {{ fmtDate(item.wt_end_dt) }}
                  </template>

                  <template #cell(totalRevenue)="{ item }">
                    <div class="text-right">{{ fmtAmount(totalRevenueFor(item)) }}</div>
                  </template>

                  <!-- <template #cell(y2026)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2026')) }}</div>
                  </template>
                  <template #cell(y2027)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2027')) }}</div>
                  </template>
                  <template #cell(y2028)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2028')) }}</div>
                  </template>
                  <template #cell(y2029)="{ item }">
                    <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2029')) }}</div>
                  </template> -->


                  <template #cell(y2026)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2026')">
                      {{ fmtAmount(yearRevenueFor(item, '2026')) }}
                    </div>
                  </template>

                  <template #cell(y2027)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2027')">
                      {{ fmtAmount(yearRevenueFor(item, '2027')) }}
                    </div>
                  </template>

                  <template #cell(y2028)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2028')">
                      {{ fmtAmount(yearRevenueFor(item, '2028')) }}
                    </div>
                  </template>

                  <template #cell(y2029)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2029')">
                      {{ fmtAmount(yearRevenueFor(item, '2029')) }}
                    </div>
                  </template>

                  <template #cell(y2030)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2030')">
                      {{ fmtAmount(yearRevenueFor(item, '2030')) }}
                    </div>
                  </template>

                  <template #cell(y2031)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2031')">
                      {{ fmtAmount(yearRevenueFor(item, '2031')) }}
                    </div>
                  </template>

                  <template #cell(y2032)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2032')">
                      {{ fmtAmount(yearRevenueFor(item, '2032')) }}
                    </div>
                  </template>

                  <template #cell(y2033)="{ item }">
                    <div class="text-right" v-if="budgetYearRange.includes('2033')">
                      {{ fmtAmount(yearRevenueFor(item, '2033')) }}
                    </div>
                  </template>

                  <!-- If you already have a delete/remove action, keep using that method -->
                  <template #cell(actions)="{ index }">
                    <b-button size="sm" variant="outline-danger" @click="removeLabProject(index)">
                      <i class="fas fa-trash"></i> Delete
                    </b-button>
                  </template>

                  <template #custom-foot>
                    <tr class="font-weight-bold table-info">
                      <td></td> <!-- Lab Name -->
                      <td></td> <!-- Project Title -->
                      <td></td> <!-- Period -->
                      <td class="text-right">Total</td> <!-- label under Work Type/Period -->
                      <!-- <td class="text-right">{{ fmtAmount(labTotals.totalRevenue) }}</td>
                      <td class="text-right">{{ fmtAmount(labTotals.y2026) }}</td>
                      <td class="text-right">{{ fmtAmount(labTotals.y2027) }}</td>
                      <td class="text-right">{{ fmtAmount(labTotals.y2028) }}</td>
                      <td class="text-right">{{ fmtAmount(labTotals.y2029) }}</td> -->


                      <td class="text-right">{{ fmtAmount(labTotals.totalRevenue) }}</td>
                      <td v-for="y in budgetYearRange" :key="'lab-total-' + y" class="text-right">
                        {{ fmtAmount(labTotals['y' + y] || 0) }}
                      </td>
                      <td></td> <!-- Action -->
                    </tr>
                  </template>

                  <template #empty>
                    <div class="text-muted py-3">No lab projects linked.</div>
                  </template>
                </b-table>
              </b-card-body>
            </b-card>

            <!--

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Non Research Grant Revenue
                </h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="rev_item_description"
                    style="width: 600px" placeholder="Item Description"></b-form-input>

                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="rev_amt"
                    style="width: 400px" placeholder="Amount"></b-form-input>

                  <b-form-select v-model="rev_year" id="input-role" style="margin-right: 5px">
                    <b-form-select-option value="">Year of Receipt</b-form-select-option>
                    <b-form-select-option value="FY25">FY25</b-form-select-option>
                    <b-form-select-option value="FY26">FY26</b-form-select-option>
                    <b-form-select-option value="FY27">FY27</b-form-select-option>
                    <b-form-select-option value="FY28">FY28</b-form-select-option>
                    <b-form-select-option value="FY29">FY29</b-form-select-option>
                  </b-form-select>

                  <button @click="addREV()" type="button" class="btn btn-info btn-sm" v-if="revenueShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Non Research Grant
                  </button>
                  <button @click="updateRev()" type="button" class="btn btn-info btn-sm"
                    v-if="revenueShowForm == 'Edit'">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>
                  <button @click="cancelRev()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                    v-if="revenueShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>
              </div>

              <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold"
                v-if="isREVError">
                Please enter Item Description, Amount & Year of Receipt.
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
                  <thead class="thead-dark">
                    <tr>
                      <th class="">S#</th>
                      <th class="text-no-wrap">Item Description</th>
                      <th class="text-no-wrap">Amount</th>
                      <th class="text-no-wrap">Year of Receipt</th>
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
                        <button @click="showRevEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="revenueShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deletREV(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete" v-if="revenueShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isREVDel">
                <b-modal v-model="isREVDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getREVConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ revData.rev_item_description }}</pre>
                </b-modal>
              </div>
            </b-card>

            -->

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Lab and Equipment use
                </h6>
              </template>

              <div class="row">
                <b-form-textarea id="textarea" rows="3" v-model="lab_equipment" placeholder="List the relevant affiliated/associated labs. Provide the existing lab assets/equipment that will be used.
"></b-form-textarea>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Risk Management
                </h6>
              </template>

              <div class="row">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <b-form-textarea id="textarea" style="width: 25%; margin-right: 5px" rows="3" v-model="project_risk"
                    placeholder="Risk Description">
                  </b-form-textarea>

                  <b-form-select v-model="risk_impact" id="input-3" style="margin-right: 5px">
                    <b-form-select-option value="">Impact</b-form-select-option>
                    <b-form-select-option value="Negligible">Negligible</b-form-select-option>
                    <b-form-select-option value="Marginal">Marginal</b-form-select-option>
                    <b-form-select-option value="Moderate">Moderate</b-form-select-option>
                    <b-form-select-option value="Major">Major</b-form-select-option>
                    <b-form-select-option value="Catastrophic">Catastrophic</b-form-select-option>
                  </b-form-select>

                  <b-form-select v-model="risk_frequency" id="input-3" style="margin-right: 5px; width: 10%">
                    <b-form-select-option value="">Likelihood</b-form-select-option>
                    <b-form-select-option value="High">High</b-form-select-option>
                    <b-form-select-option value="Medium">Medium</b-form-select-option>
                    <b-form-select-option value="Low">Low</b-form-select-option>
                  </b-form-select>

                  <b-form-textarea id="textarea" style="width: 25%; margin-right: 5px" rows="3"
                    v-model="risk_mitigation" placeholder="Mitigation Plan">
                  </b-form-textarea>

                  <button @click="addRisk()" type="button" class="btn btn-primary btn-sm" v-if="riskShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Risk
                  </button>

                  <button @click="updateRisk()" type="button" class="btn btn-info btn-sm" v-if="riskShowForm == 'Edit'">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>

                  <button @click="cancelRisk()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                    v-if="riskShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>
              </div>

              <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold"
                v-if="isRiskError">
                Please enter Risks.
              </div>

              <b-row>
                <table v-if="collRisk.length > 0" class="table table-bordered table-sm"
                  style="margin-top: 10px; width: 75%">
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
                        <button @click="showRiskEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="riskShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deleteRisk(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete" v-if="riskShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isRiskDel">
                <b-modal v-model="isRiskDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getRiskConfirmation">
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
                      <b-td style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      ">
                        <span>Number of high impact peer-reviewed publications
                        </span></b-td>
                      <b-td style="width: 25%">
                        <div class="input-group">
                          <b-form-input v-model="outcome.publication" type="number" min="0"></b-form-input>
                        </div>
                      </b-td>
                    </b-tr>
                    <b-tr>
                      <b-td style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      ">
                        <span>Number of inventions/patents submitted </span></b-td>
                      <b-td style="width: 25%">
                        <div class="input-group">
                          <b-form-input v-model="outcome.patents" type="number" min="0"></b-form-input>
                        </div>
                      </b-td>
                    </b-tr>
                    <b-tr>
                      <b-td style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      ">
                        <span>Number of Master's and PhD Students
                          supervised/co-supervised
                        </span></b-td>
                      <b-td style="width: 25%">
                        <div class="input-group">
                          <b-form-input v-model="outcome.supervised" type="number" min="0"></b-form-input>
                        </div>
                      </b-td>
                    </b-tr>
                    <b-tr>
                      <b-td style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      ">
                        <span>Number of external research grants secured
                        </span></b-td>
                      <b-td style="width: 25%">
                        <div class="input-group">
                          <b-form-input v-model="outcome.grants" type="number" min="0"></b-form-input>
                        </div>
                      </b-td>
                    </b-tr>
                    <b-tr>
                      <b-td style="
                        width: 75%;
                        font-weight: bolder;
                        color: white;
                        background-color: maroon;
                      ">
                        <span>Total amount of external research grants secured
                        </span></b-td>
                      <b-td style="width: 25%">
                        <div class="input-group">
                          <b-form-input v-model="outcome.grants_amt" type="number" min="0"></b-form-input>
                        </div>
                      </b-td>
                    </b-tr>
                  </b-tbody>
                </b-table-simple>
              </div>
            </div>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Success Metrics - Identify
                  the criteria for measuring the scuccess of the project
                </h6>
              </template>

              <div class="row">
                <div class="form-inline">
                  <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="kpi"
                    style="width: 800px" placeholder="KPI"></b-form-input>

                  <b-form-input id="inline-form-input-kpitarget" class="mb-2 mr-sm-2 mb-sm-0" v-model="kpi_target"
                    style="width: 200px" placeholder="Target" type="number"></b-form-input>

                  <datepicker class="form-control" v-model="target_dt" placeholder="Target date"
                    style="border: 1px solid black; margin-right: 5px">
                  </datepicker>
                </div>

                <button @click="addKPI()" type="button" class="btn btn-info btn-sm" v-if="metricsShowForm == 'New'">
                  <i class="fa-solid fa-square-plus"></i> Add KPI
                </button>

                <button @click="updateMetrics()" type="button" class="btn btn-info btn-sm"
                  v-if="metricsShowForm == 'Edit'">
                  <i class="fa-solid fa-circle-check"></i> Update
                </button>

                <button @click="cancelMetrics()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                  v-if="metricsShowForm == 'Edit'">
                  <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                </button>
              </div>

              <b-row>
                <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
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
                        <button @click="showMetricsEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                          title="Edit" v-if="metricsShowForm == 'New'">
                          <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                        </button>
                        <button @click="deleteKPI(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                          title="Delete" v-if="metricsShowForm == 'New'">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </b-row>

              <div v-if="isKPIDel">
                <b-modal v-model="isKPIDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                  @ok="getKPIConfirmation">
                  <p>Are you sure to delete following?</p>
                  <pre>{{ kpiData.kpi }}</pre>
                </b-modal>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Timeline & Milestones
                </h6>
              </template>
              <div class="container">
                <div ref="ganttContainer" class="left-container"></div>
              </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
              style="margin-top: 10px">
              <template #header>
                <h6 class="mb-0">
                  <span class="oi oi-target"></span> Link to Other
                  Initiatives/Projects
                </h6>
              </template>

              <div class="row">
                <b-form-textarea id="textarea" rows="3" v-model="link_other_initiative" placeholder="List and describe the number of degree integrations. State and describe the type of dependancy (data or tech.. Etc.)
"></b-form-textarea>
              </div>
            </b-card>

            <hr />

            <div v-if="Object.keys(memberErrors).length" class="error-panel">
              <h4>Please fix the following before submission:</h4>
              <ul>
                <li v-for="(msg, key) in memberErrors" :key="key">{{ msg }}</li>
              </ul>
            </div>

            <div v-if="formError" class="alert alert-danger py-2">{{ formError }}</div>


            <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold" v-if="$v.$error">
              Make sure all mandatory fields (Marked with red) are updated.
            </div>
            <div style="
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              margin-top: 10px;
            ">
              <button class="btn btn-warning" @click="draft()" style="margin-bottom: 10px" type="button">
                Save as draft
                <span class="oi oi-data-transfer-download"></span>
              </button>

              <button class="btn btn-primary" @click="submission()" style="margin-bottom: 10px; margin-left: 5px"
                type="button">
                Submit
                <span class="oi oi-check"></span>
              </button>

              <!-- <button class="btn btn-primary" @click="updateAuthor()" style="margin-bottom: 10px; margin-left: 5px"
                type="button">
                Update A
                <span class="oi oi-check"></span>
              </button> -->

              <a href="#/project/manage" class="btn btn-danger" style="margin-bottom: 10px; margin-left: 5px">
                Cancel <span class="oi oi-circle-x"></span>
              </a>
            </div>

          </div>
        </div>

        <b-modal :no-close-on-backdrop="true" title="Upload Form" @ok="onWorkPackageOk" size="xl" :hide-footer="false"
          v-model="formParams.showForm" ok-title="Save">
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

          <b-form-group id="input-group-wp1" label="Work Package Title :" label-for="input-4">
            <b-form-input class="form-control" v-model="wp_title" placeholder="Work Package Title"></b-form-input>
          </b-form-group>

          <b-form-group id="input-group-wp3" label="Description :" label-for="input-4" style="margin-top: 10px">
            <b-form-textarea id="textarea" rows="3" v-model="wp_desc"
              placeholder="Brief description of the work package"></b-form-textarea>
          </b-form-group>

          <b-row>

            <div class="form-group col">
              <b-form-group id="input-group-wp3" label="Start Date :" label-for="input-4">
                <datepicker class="form-control" v-model="wp_start_dt" placeholder="Start Date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>
              </b-form-group>
            </div>
            <!--<div class="form-group col">
              <b-form-group id="input-group-wp3" label="End Date :" label-for="input-4">
                <datepicker class="form-control" v-model="wp_end_dt" placeholder="End Date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>
              </b-form-group>
            </div>-->

            <div class="form-group col">
              <b-form-group id="input-group-wp3" label="End Date :" label-for="input-4">
                <datepicker class="form-control" v-model="wp_end_dt" placeholder="End Date"
                  style="border: 1px solid black; margin-right: 5px" :class="{ 'is-invalid': isWpEndDateInvalid }">
                </datepicker>
                <div class="invalid-feedback" style="display:block" v-if="isWpEndDateInvalid">
                  End Date cannot be earlier than Start Date.
                </div>
              </b-form-group>
            </div>


            <div class="form-group col">
              <b-form-group id="input-group-wp2" label="Work Package Leader :" label-for="input-4">
                <b-form-input class="form-control" readonly v-model="wp_leader" v-if="project_year >= 2026"
                  placeholder="Work Package Leader"></b-form-input>
                <b-form-input class="form-control" v-model="wp_leader" v-if="project_year < 2026"
                  placeholder="Work Package Leader"></b-form-input>
              </b-form-group>
            </div>
          </b-row>

          <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> Work Package Objectives.
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <label class="sr-only" for="inline-form-input-name">Objective</label>
                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="objective_wp"
                  style="width: 900px" placeholder="Objective"></b-form-input>
              </div>

              <button @click="addObjectiveWP()" type="button" class="btn btn-primary btn-sm"
                v-if="objShowForm == 'New'">
                <i class="fa-solid fa-square-plus"></i> Add Objective
              </button>

              <button @click="updateObjective()" type="button" class="btn btn-info btn-sm" v-if="objShowForm == 'Edit'">
                <i class="fa-solid fa-circle-check"></i> Update
              </button>

              <button @click="cancelObjective()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                v-if="objShowForm == 'Edit'">
                <i class="fa-solid fa-rectangle-xmark"></i> Cancel
              </button>
            </div>

            <b-row>
              <table class="table table-bordered table-sm" style="margin-top: 10px; width: 50%">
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
                      <button @click="showObjectiveEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                        title="Edit" v-if="objShowForm == 'New'">
                        <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                      </button>

                      <button @click="deleteObjectiveWP(index, item)" v-if="objShowForm == 'New'"
                        class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </b-row>

            <div v-if="isobjWPDel">
              <b-modal v-model="isobjWPDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                @ok="getObjectiveWPConfirmation">
                <p>Are you sure to delete following?</p>
                <pre>{{ objWPData.objective_wp }}</pre>
              </b-modal>
            </div>
          </b-card>

          <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
            style="margin-top: 10px">
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> Team Members
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <label class="sr-only" for="inline-form-input-name">Name</label>

                <v-select label="Title" taggable push-tags @tag="addNewOption"
                  placeholder="Choose from list or type a new name" :options="member_user_options"
                  style="width:400px; margin-right: 15px; " v-model="wp_member"></v-select>

                <b-form-select v-model="wp_role" id="input-role" style="margin-right: 15px; width: 250px">
                  <b-form-select-option value="">Role</b-form-select-option>
                  <b-form-select-option value="LPI">LPI</b-form-select-option>
                  <b-form-select-option value="Work Package Leader">Work Package Leader</b-form-select-option>
                  <b-form-select-option value="PI">PI</b-form-select-option>
                  <b-form-select-option value="Post Doc">Post Doc</b-form-select-option>
                  <b-form-select-option value="RA">RA</b-form-select-option>
                  <b-form-select-option value="Research Associate">Research Associate</b-form-select-option>
                  <b-form-select-option value="Technician">Technician</b-form-select-option>
                  <b-form-select-option value="Engineer">Engineer</b-form-select-option>
                  <b-form-select-option value="Student">Student</b-form-select-option>
                </b-form-select>

                <b-form-input id="inline-form-input-ta" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_time_allocation"
                  placeholder="Time Allocation (%)" type="number" min="1" max="100"
                  style="margin-right: 15px; width: 250px" @input="
                    () => {
                      if (wp_time_allocation > 100 || wp_time_allocation < 0) {
                        wp_time_allocation = 100;
                      }
                    }
                  "></b-form-input>
              </div>

              <button @click="addMemberWP()" type="button" class="btn btn-primary btn-sm" v-if="tmShowForm == 'New'">
                <i class="fa-solid fa-square-plus"></i> Add Team Member
              </button>

              <button @click="updateTM()" type="button" class="btn btn-info btn-sm" v-if="tmShowForm == 'Edit'">
                <i class="fa-solid fa-circle-check"></i> Update
              </button>

              <button @click="cancelTM()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                v-if="tmShowForm == 'Edit'">
                <i class="fa-solid fa-rectangle-xmark"></i> Cancel
              </button>
            </div>

            <b-row>
              <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
                <thead class="thead-dark">
                  <tr>
                    <th class="">S#</th>
                    <th class="text-no-wrap">Name</th>
                    <th class="text-no-wrap">Role</th>
                    <th class="text-no-wrap">Time Allocation (%)</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in wp_team_member" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.wp_member.Title }}</td>
                    <td>{{ item.wp_role }}</td>
                    <td>{{ item.wp_time_allocation }}</td>
                    <td class="text-no-wrap">
                      <button @click="showTMEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                        title="Edit" v-if="tmShowForm == 'New'">
                        <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                      </button>

                      <button @click="deleteMemberWP(index, item)" class="btn btn-outline-secondary btn-sm"
                        type="button" title="Delete" v-if="tmShowForm == 'New'">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </b-row>

            <div v-if="wp_isMemberDel">
              <b-modal v-model="wp_isMemberDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                @ok="getMemberConfirmationWP">
                <p>Are you sure to delete following?</p>
                <pre>{{ wp_memberData.wp_member.Title }}</pre>
              </b-modal>
            </div>
          </b-card>

          <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
            style="margin-top: 10px">
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> Work Package Task Breakdown
              </h6>
            </template>

            <div class="row">
              <div class="form-inline" style="width: 100%; align-items: flex-start">
                <b-form-input id="inline-form-input-tn" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_task_name"
                  placeholder="Task Name"></b-form-input>

                <b-form-input id="inline-form-input-tl" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_task_leader"
                  placeholder="Task Leader"></b-form-input>

                <b-form-textarea id="textarea" style="width: 25%; margin-right: 5px" rows="3" v-model="wp_del_desc"
                  placeholder="Work Package Deliverable Description">
                </b-form-textarea>

                <datepicker class="form-control" v-model="wp_expected_dt" placeholder="Expected date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>

                <button @click="addTBWP()" type="button" class="btn btn-info btn-sm" v-if="taskShowForm == 'New'">
                  <i class="fa-solid fa-square-plus"></i> Add Task Breakdown
                </button>

                <button @click="updateTask()" type="button" class="btn btn-info btn-sm" v-if="taskShowForm == 'Edit'">
                  <i class="fa-solid fa-circle-check"></i> Update
                </button>

                <button @click="cancelTask()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                  v-if="taskShowForm == 'Edit'">
                  <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                </button>
              </div>
            </div>

            <b-row>
              <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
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
                      <button @click="showTaskEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                        title="Edit" v-if="taskShowForm == 'New'">
                        <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                      </button>
                      <button @click="deleteTBWP(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                        title="Delete" v-if="taskShowForm == 'New'">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </b-row>

            <div v-if="wp_isTaskDel">
              <b-modal v-model="wp_isTaskDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                @ok="getTBConfirmationWP">
                <p>Are you sure to delete following?</p>
                <pre>{{ wp_taskData.wp_task_name }}</pre>
              </b-modal>
            </div>
          </b-card>

          <b-form-group id="input-group-wp6" label="Dependencies :" label-for="input-4" style="margin-top: 10px">
            <b-form-textarea id="textarea" rows="3" v-model="wp_dependencies"
              placeholder="List any dependencies or linkages to other work package. Describe any interdependencies on external factors (i.e. agreement, data, equipment etc.)"></b-form-textarea>
          </b-form-group>

          <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
            style="margin-top: 10px">
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> Work Package Deliverable
              </h6>
            </template>

            <div class="row">
              <div class="form-inline" style="width: 100%; align-items: flex-start">
                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_del_name"
                  style="width: 400px" placeholder="Deliverable Name"></b-form-input>

                <b-form-select v-model="wp_del_type" style="margin-right: 5px" id="input-dt">
                  <b-form-select-option value="">Deliverable Type</b-form-select-option>
                  <b-form-select-option value="Technology">Technology</b-form-select-option>
                  <b-form-select-option value="Software">Software</b-form-select-option>
                  <b-form-select-option value="Data">Data</b-form-select-option>
                  <b-form-select-option value="Report">Report</b-form-select-option>
                  <b-form-select-option value="Journal Publication">Journal Publication</b-form-select-option>

                  <b-form-select-option value="Other">Other</b-form-select-option>
                </b-form-select>

                <b-form-input id="inline-form-input-n" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_del_type_oth"
                  style="width: 250px" placeholder="Specify Other" v-if="wp_del_type == 'Other'"></b-form-input>

                <b-form-textarea id="textarea" style="width: 20%; margin-right: 5px" rows="3"
                  v-model="wp_del_description" placeholder="Deliverable Description">
                </b-form-textarea>

                <b-form-input id="inline-form-input-na" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_del_rp"
                  style="width: 250px" placeholder="Responsible Person"></b-form-input>

                <datepicker class="form-control" v-model="wp_del_ed" placeholder="Expected Date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>

                <button @click="addDelWP()" type="button" class="btn btn-info btn-sm" v-if="wpDelShowForm == 'New'">
                  <i class="fa-solid fa-square-plus"></i> Add Deliverable
                </button>

                <button @click="updateWPDel()" type="button" class="btn btn-info btn-sm" v-if="wpDelShowForm == 'Edit'">
                  <i class="fa-solid fa-circle-check"></i> Update
                </button>

                <button @click="cancelWPDel()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                  v-if="wpDelShowForm == 'Edit'">
                  <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                </button>
              </div>
            </div>

            <b-row>
              <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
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
                      <button @click="showWPDelEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                        title="Edit" v-if="wpDelShowForm == 'New'">
                        <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                      </button>
                      <button @click="deleteDelWP(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                        title="Delete" v-if="wpDelShowForm == 'New'">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </b-row>

            <div v-if="wp_isSDDel">
              <b-modal v-model="wp_isSDDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                @ok="getDelConfirmationWP">
                <p>Are you sure to delete following?</p>
                <pre>{{ wp_delData.wp_del_name }}</pre>
              </b-modal>
            </div>
          </b-card>

          <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
            style="margin-top: 10px">
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> Success Metrics
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_kpi"
                  style="width: 600px" placeholder="KPI"></b-form-input>

                <b-form-input id="inline-form-input-tar" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_target"
                  style="width: 200px" placeholder="KPI Target" type="number"></b-form-input>

                <datepicker class="form-control" v-model="wp_target_dt" placeholder="Target date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>
              </div>

              <button @click="addWPKPI()" type="button" class="btn btn-info btn-sm" v-if="kpiShowForm == 'New'">
                <i class="fa-solid fa-square-plus"></i> Add KPI
              </button>

              <button @click="updateKPI()" type="button" class="btn btn-info btn-sm" v-if="kpiShowForm == 'Edit'">
                <i class="fa-solid fa-circle-check"></i> Update
              </button>

              <button @click="cancelKPI()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                v-if="kpiShowForm == 'Edit'">
                <i class="fa-solid fa-rectangle-xmark"></i> Cancel
              </button>
            </div>

            <b-row>
              <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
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
                      <button @click="showKPIEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                        title="Edit" v-if="kpiShowForm == 'New'">
                        <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                      </button>
                      <button @click="deleteWPKPI(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                        title="Delete">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </b-row>

            <div v-if="wp_isKPIDel">
              <b-modal v-model="wp_isKPIDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                @ok="getWPKPIConfirmation">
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

.table-fixed {
  table-layout: fixed;
}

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

.keyword-counter {
  font-size: 1.1rem;
  font-weight: bold;
  color: #0056b3;
  /* nice blue */
}

legend {
  display: block;
  width: 100%;
  max-width: 100%;
  padding: 0;
  margin-bottom: .5rem;
  font-size: 1.5rem;
  line-height: inherit;
  color: darkred !important;
  white-space: normal;
  font-weight: bold !important;
}

/* Shared style for counter + instruction */
.keyword-counter,
.keyword-instruction {
  font-size: 1.1rem;
  /* increase font size */
  font-weight: bold;
  color: #0056b3;
  /* same blue color */
  display: block;
  /* makes link appear like text */
  margin-top: 5px;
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

.error-panel {
  border: 1px solid #ff4d4f;
  background-color: #fff1f0;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 5px;
  color: #a8071a;
}

.error-title {
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.error-list {
  list-style: disc;
  padding-left: 1.5rem;
}

.table-fixed {
  table-layout: fixed;
}
</style>
<script>
import { required, requiredIf, between } from "vuelidate/lib/validators";

import dataAccess from "@/data_access/PIBLL";

import daGrant from "@/data_access/GABLL";

import daLabProject from "@/data_access/LPBLL";

import emailNotification from "@/email_notification/emailservice";

import mixForm from "../_mixins/form";

import moment from "moment";

import GanttComponent from "@/components/GanttComponent.vue";

import { gantt } from "dhtmlx-gantt";

import wpData from "./wp.json";

import ProjectFormDetails from "./ProjectFormDetails";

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

function projectAcronymRule(value, vm) {
  const year = Number(vm.project_year || 0);
  const val = (value || "").trim();

  // Mandatory for 2026 onwards
  if (year >= 2026 && !val) return false;

  // If empty and year < 2026, allow
  if (!val) return true;

  // Single word only, no spaces, max 10 chars
  return /^\S{1,5}$/.test(val);
}

function requiredFor2026(value, vm) {
  if (vm.project_year >= 2026) {
    return !!value;
  }
  return true;
}

function arrayRequiredFor2026(value, vm) {
  if (vm.project_year >= 2026) {
    return Array.isArray(value) && value.length > 0;
  }
  return true;
}

export default {
  mixins: [mixForm],
  components: { GanttComponent, ProjectFormDetails },
  data() {
    return {
      validationErrors: {}, // key: wp_no, value: error message
      task_data: [],
      tasks: {
        data: [],
      },
      project_year: 2026,
      is_submitted: false,
      approval_status: "",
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
      member_organization: "",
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

      objEditIndex: null,
      objShowForm: "New",

      tmEditIndex: null,
      tmShowForm: "New",

      taskEditIndex: null,
      taskShowForm: "New",

      wpDelEditIndex: null,
      wpDelShowForm: "New",

      kpiEditIndex: null,
      kpiShowForm: "New",

      delEditIndex: null,
      delShowForm: "New",

      ccEditIndex: null,
      ccShowForm: "New",

      nsEditIndex: null,
      nsShowForm: "New",

      revenueEditIndex: null,
      revenueShowForm: "New",

      teamEditIndex: null,
      teamShowForm: "New",

      riskEditIndex: null,
      riskShowForm: "New",

      metricsEditIndex: null,
      metricsShowForm: "New",

      user_options: [],

      member_user_options: [],

      lpi: null,

      wf_list: [],

      srd_list: [],

      memberErrors: {},      // bind to UI

      keywords: [],       // collected keywords
      newKeyword: "",     // input field
      formError: "",     // shown on submit if invalid

      budgetList: /** @type {BudgetItem[]} */ ([]),
      budgetFields: [
        {
          key: 'financialYear', label: 'Year',
          thClass: 'align-middle', tdClass: 'align-middle',
          thStyle: { width: '90px' }
        },

        {
          key: 'budgetType', label: 'Type',
          thClass: 'align-middle', tdClass: 'align-middle',
          thStyle: { width: '160px' }
        },

        // include if you added Work Package
        {
          key: 'workPackage', label: 'Work Package',
          thClass: 'align-middle', tdClass: 'align-middle',
          thStyle: { width: '180px' }
        },

        {
          key: 'description', label: 'Description',
          thClass: 'align-middle', tdClass: 'align-middle',
          thStyle: { width: '30%' }
        },

        {
          key: 'amount', label: 'Amount (QAR)',
          thClass: 'text-right align-middle', tdClass: 'text-right align-middle',
          thStyle: { width: '140px' }
        },

        {
          key: 'justification', label: 'Justification',
          thClass: 'align-middle', tdClass: 'align-middle',
          thStyle: { width: '30%' }
        },

        {
          key: 'actions', label: 'Actions',
          thClass: 'text-center', tdClass: 'text-center',
          thStyle: { width: '110px' }
        },
      ],
      // yearOptions: [
      //   { text: 'Select...', value: null },
      //   { text: '2026', value: '2026' },
      //   { text: '2027', value: '2027' },
      //   { text: '2028', value: '2028' },
      //   { text: '2029', value: '2029' },
      // ],
      yearOptions: [{ text: 'Select...', value: null }],
      typeOptions: [
        { text: 'Select...', value: null },
        { text: 'CAPEX', value: 'CAPEX' },
        { text: 'Non-Staff OPEX', value: 'Non-Staff OPEX' },
      ],
      showBudgetModal: false,
      budgetEditIndex: -1,
      budgetTouched: false,
      budgetForm: {
        financialYear: null,   // '2026' | '2027' | '2028'
        budgetType: null,      // 'CAPEX' | 'Non-Staff OPEX'
        description: '',
        amount: null,          // number
        justification: '',
        workPackage: null,
      },

      revenueByYear: {},

      wordLimit: 200,
      exact200Words: false,

      rowHeaderWidth: '220px', // label column
      yearColWidth: '140px',   // each year column (same in both tables)
      totalColWidth: '140px',

      allGrants: [],             // [{ id, project_code, project_name, ... }]
      // Local selection (objects)
      grantsAwarded: [],         // linked grants shown in the table
      // Picker selection
      selectedGrantId: null,

      // Simple table fields for linked grants
      grantTableFields: [
        { key: 'project', label: 'Project', thClass: 'align-middle', tdClass: 'align-middle' },
        { key: 'period', label: 'Period', thClass: 'align-middle', tdClass: 'align-middle' },
        { key: 'total', label: 'Total Grant', thClass: 'text-right', tdClass: 'text-right align-middle' },
        { key: 'actions', label: 'Actions', thClass: 'text-center', tdClass: 'text-center align-middle', thStyle: { width: '90px' } },
      ],
      allGrantsReady: false,
      // grantMergedFields: [
      //   { key: 'projectName', label: 'Grant Name' },        // ProjectName / project_name
      //   { key: 'projectCode', label: 'Grant Code' },        // ProjectCode / project_code
      //   { key: 'period', label: 'Period' },            // StartDate - EndDate
      //   { key: 'totalGrant', label: 'Total Grant', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2026', label: '2026', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2027', label: '2027', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2028', label: '2028', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2029', label: '2029', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'actions', label: 'Action', thClass: 'text-center', tdClass: 'text-center', thStyle: { width: '110px' } },
      // ],
      labAllFiltered: [],

      // Local copy attached to this project form
      lab_project: [],

      // Dropdown selection (we’ll use a synthetic key to avoid relying on an ID column)
      selectedLabKey: null,

      // labTableFields: [
      //   { key: 'labName', label: 'Lab Name' },               // (main_lab - lab)
      //   { key: 'project_title', label: 'Project Title' },          // project_title
      //   { key: 'work_type', label: 'Work Type' },              // work_type
      //   { key: 'period', label: 'Period' },                 // wt_start_dt - wt_end_dt
      //   { key: 'totalRevenue', label: 'Total Revenue', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2026', label: '2026', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2027', label: '2027', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2028', label: '2028', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'y2029', label: '2029', thClass: 'text-right', tdClass: 'text-right' },
      //   { key: 'actions', label: 'Action', thClass: 'text-center', tdClass: 'text-center', thStyle: { width: '110px' } },
      // ],

      // NEW: Project Objectives
      project_objectives: [], // array of { objective: string }
      objective_text: "",
      objective_edit_index: null,
      objectiveFields: [
        { key: "sr_no", label: "S#" },
        { key: "objective", label: "Objective" },
        { key: "actions", label: "Actions", thStyle: { width: "120px" } },
      ],

      ProjectScope: "",

      // NEW: Milestones
      collMilestones: [],

      milestone_name: "",
      milestone_target_dt: "",
      milestone_responsible_person: "",
      milestone_related_wp: [],

      msShowForm: "New",
      msEditIndex: null,

      isMilestoneDel: false,
      milestoneData: null,
      milestoneIndex: null,

      isMilestoneError: false,

      project_acronym: "",
    };
  },
  computed: {
    grantMergedFields() {
      return [
        { key: 'projectName', label: 'Grant Name' },
        { key: 'projectCode', label: 'Grant Code' },
        { key: 'period', label: 'Period' },
        { key: 'totalGrant', label: 'Total Grant', thClass: 'text-right', tdClass: 'text-right' },
        ...this.budgetYearRange.map(y => ({
          key: 'y' + y,
          label: y,
          thClass: 'text-right',
          tdClass: 'text-right'
        })),
        { key: 'actions', label: 'Action', thClass: 'text-center', tdClass: 'text-center', thStyle: { width: '110px' } },
      ];
    },
    labTableFields() {
      return [
        { key: 'labName', label: 'Lab Name' },
        { key: 'project_title', label: 'Project Title' },
        { key: 'work_type', label: 'Work Type' },
        { key: 'period', label: 'Period' },
        { key: 'totalRevenue', label: 'Total Revenue', thClass: 'text-right', tdClass: 'text-right' },
        ...this.budgetYearRange.map(y => ({
          key: 'y' + y,
          label: y,
          thClass: 'text-right',
          tdClass: 'text-right'
        })),
        { key: 'actions', label: 'Action', thClass: 'text-center', tdClass: 'text-center', thStyle: { width: '110px' } },
      ];
    },
    budgetYearRange() {
      const py = Number(this.project_year || 0);

      if (py < 2026) {
        return ['2026', '2027', '2028', '2029'];
      }

      return [
        String(py + 1),
        String(py + 2),
        String(py + 3),
        String(py + 4),
      ];
    },
    isExternalTeamMember() {
      return !!(this.member && !this.member.Id);
    },
    workPackageOptions() {
      return (this.collWP || []).map((item, index) => ({
        text: `WP${item.wp_no || index + 1} - ${item.wp_title}`,
        value: item.wp_title,
      }));
    },
    isWpEndDateInvalid() {
      if (!this.wp_start_dt || !this.wp_end_dt) return false;
      return new Date(this.wp_end_dt) < new Date(this.wp_start_dt);
    },
    labColW() {
      return {
        name: { width: '10%' }, // Lab Name
        title: { width: '15%' }, // Project Title
        work: { width: '10%' }, // Work Type
        other: { width: '10%' }, // Period, Total Revenue, 2026..2029
        action: { width: '5%' }, // Action
      };
    },

    // Column totals (uses your existing helpers totalRevenueFor() and yearRevenueFor())
    // labTotals() {
    //   const sum = { totalRevenue: 0, y2026: 0, y2027: 0, y2028: 0, y2029: 0 };
    //   (this.lab_project || []).forEach(row => {
    //     sum.totalRevenue += Number(this.totalRevenueFor(row)) || 0;
    //     sum.y2026 += Number(this.yearRevenueFor(row, '2026')) || 0;
    //     sum.y2027 += Number(this.yearRevenueFor(row, '2027')) || 0;
    //     sum.y2028 += Number(this.yearRevenueFor(row, '2028')) || 0;
    //     sum.y2029 += Number(this.yearRevenueFor(row, '2029')) || 0;
    //   });
    //   return sum;
    // },

    labTotals() {
      const sum = { totalRevenue: 0 };

      this.budgetYearRange.forEach(y => {
        sum['y' + y] = 0;
      });

      (this.lab_project || []).forEach(row => {
        sum.totalRevenue += Number(this.totalRevenueFor(row)) || 0;

        this.budgetYearRange.forEach(y => {
          sum['y' + y] += Number(this.yearRevenueFor(row, y)) || 0;
        });
      });

      return sum;
    },
    labAvailableMap() {
      const map = {};
      (this.labAllFiltered || []).forEach(row => {
        const k = this.labKey(row);
        map[k] = row;
      });
      // exclude already linked
      (this.lab_project || []).forEach(row => { delete map[this.labKey(row)]; });
      return map;
    },

    labSelectOptions() {
      const opts = Object.keys(this.labAvailableMap).map(k => {
        const r = this.labAvailableMap[k];
        return {
          text: `(${r.main_lab} - ${r.lab}) - ${r.project_title}`,
          value: k,
        };
      });
      return [{ text: 'Select…', value: null }, ...opts];
    },
    // grantTotals() {
    //   const sum = { totalGrant: 0, y2026: 0, y2027: 0, y2028: 0, y2029: 0 };
    //   (this.grantsAwarded || []).forEach(g => {
    //     sum.totalGrant += Number(this.getTotalGrant(g)) || 0;
    //     sum.y2026 += this.yearSumFor(g, '2026') || 0;
    //     sum.y2027 += this.yearSumFor(g, '2027') || 0;
    //     sum.y2028 += this.yearSumFor(g, '2028') || 0;
    //     sum.y2029 += this.yearSumFor(g, '2029') || 0;
    //   });
    //   return sum;
    // },
    grantTotals() {
      const sum = { totalGrant: 0 };

      this.budgetYearRange.forEach(y => {
        sum['y' + y] = 0;
      });

      (this.grantsAwarded || []).forEach(g => {
        sum.totalGrant += Number(this.getTotalGrant(g)) || 0;

        this.budgetYearRange.forEach(y => {
          sum['y' + y] += Number(this.yearSumFor(g, y)) || 0;
        });
      });

      return sum;
    },
    colW() {
      return {
        name: { width: '20%' },
        code: { width: '15%' },
        other: { width: '10%' }, // Period, Total, 2026–2029
        action: { width: '5%' },
      };
    },
    grantCategories() {
      return ['personnel', 'consumables', 'equipment', 'travel'];
    },

    // years as columns: prefer configured yearOptions; else derive union from data
    grantYears() {
      const yrs = new Set();
      (this.grantsAwarded || []).forEach(g => {
        const arr = g.budgetByYearNorm;
        (arr || []).forEach(r => { const y = String(r.year || '').trim(); if (y) yrs.add(y); });
      });
      return Array.from(yrs).sort((a, b) => {
        const an = parseInt(a, 10), bn = parseInt(b, 10);
        if (!isNaN(an) && !isNaN(bn) && an !== bn) return an - bn;
        return a.localeCompare(b);
      });
    },

    // matrix[category][year] = summed amount across all linked grants
    grantMatrix() {
      const m = {};
      this.grantCategories.forEach(cat => {
        m[cat] = {};
        this.grantYears.forEach(y => { m[cat][y] = 0; });
      });

      (this.grantsAwarded || []).forEach(g => {
        (g.budgetByYearNorm || []).forEach(r => {
          const y = String(r.year);
          if (!this.grantYears.includes(y)) return; // skip years outside configured set
          this.grantCategories.forEach(cat => {

            m[cat][y] += Number(r[cat]) || 0;
          });
        });
      });

      return m;
    },

    // row totals per category
    grantRowTotals() {
      const out = {};
      this.grantCategories.forEach(cat => {
        out[cat] = this.grantYears.reduce((sum, y) => sum + (Number(this.grantMatrix[cat]?.[y]) || 0), 0);
      });
      return out;
    },

    // column totals per year (sum of all categories)
    grantColTotals() {
      const out = {};
      this.grantYears.forEach(y => {
        out[y] = this.grantCategories.reduce((sum, cat) => sum + (Number(this.grantMatrix[cat]?.[y]) || 0), 0);
      });
      return out;
    },

    // grand total
    grantGrandTotal() {
      return Object.values(this.grantColTotals).reduce((a, b) => a + (Number(b) || 0), 0);
    },
    existingGrantIdsFromForm() {
      const raw = this.grantsAwarded || [];
      const items = Array.isArray(raw) ? raw : [];
      return new Set(items.map(g => this.getGrantId(g)));
    },

    // IDs already chosen in this local session
    grantsAwardedIds() {
      return new Set((this.grantsAwarded || []).map(g => this.getGrantId(g)));
    },

    // All available to pick = allGrants minus (existing on form + chosen locally)
    availableGrants() {
      const exclude = this.grantsAwardedIds;
      return (this.allGrants || []).filter(g => !exclude.has(this.getGrantId(g)));
    },

    // Select options: "Select…" + available grants
    grantSelectOptions() {
      const opts = this.availableGrants.map(g => ({
        text: this.grantLabel(g),
        value: this.getGrantId(g),
      }));
      return [{ text: 'Select…', value: null }, ...opts];
    },

    // Map for quick lookup by id
    availableGrantsMap() {
      const m = {};
      this.availableGrants.forEach(g => { m[this.getGrantId(g)] = g; });
      return m;
    },
    revenueRowTotal() {
      return (this.summaryYears || []).reduce(
        (sum, y) => sum + (Number(this.revenueByYear?.[y]) || 0),
        0
      );
    },
    colStyleRowHeader() { return { width: this.rowHeaderWidth }; },
    colStyleYear() { return { width: this.yearColWidth }; },
    colStyleTotal() { return { width: this.totalColWidth }; },
    descWordCount() {
      return this.countWords(this.budgetForm.description);
    },
    justWordCount() {
      return this.countWords(this.budgetForm.justification);
    },
    descInvalidMsg() {
      return this.exact200Words
        ? `Description must be exactly ${this.wordLimit} words.`
        : `Description is required and must be ${this.wordLimit} words or fewer.`;
    },
    justInvalidMsg() {
      return this.exact200Words
        ? `Justification must be exactly ${this.wordLimit} words.`
        : `Justification is required and must be ${this.wordLimit} words or fewer.`;
    },
    canAdd() {
      return this.newKeyword.length > 0 && this.keywords.length < 5;
    },
    keywordState() {
      // valid only when exactly 5; null = neutral (no red/green) until submit
      return this.keywords.length === 5 ? true : null;
    },
    workPackageSelectOptions() {
      // Expecting this.collWP = [{ wp_title: 'WP-1' }, { wp_title: 'WP-2' }, ...]
      const titles = Array.isArray(this.collWP) ? this.collWP
        .map(x => (x && x.wp_title ? String(x.wp_title).trim() : ''))
        .filter(Boolean) : [];

      // de-dupe and sort
      const uniq = Array.from(new Set(titles)).sort((a, b) => a.localeCompare(b));

      return [{ text: 'Select…', value: null }, ...uniq.map(t => ({ text: t, value: t }))];
    },
    summaryTypes() {
      return ['Non-Staff OPEX', 'CAPEX'];
    },

    // Columns (prefer your fixed yearOptions if present; otherwise derive from data)
    summaryYears() {
      const fixed = (this.yearOptions || [])
        .map(o => o && o.value)
        .filter(Boolean);
      if (fixed.length) return fixed;

      const yrs = Array.from(
        new Set((this.budgetList || [])
          .map(b => String(b.financialYear || '').trim())
          .filter(Boolean))
      );
      // simple ascending sort (keeps 2026, 2027, 2028 in order)
      return yrs.sort((a, b) => a.localeCompare(b));
    },

    // Matrix totals per Type x Year
    summaryMatrix() {
      const normalize = (t) => {
        if (!t) return '';
        const s = String(t).toLowerCase().replace(/[\s_-]+/g, '');
        if (s === 'capex') return 'CAPEX';
        if (s.includes('nonstaffopex') || s.includes('opex')) return 'Non-Staff OPEX';
        return t;
      };

      const m = {};
      const types = this.summaryTypes;    // ['CAPEX','Non-Staff OPEX']
      const years = this.summaryYears;    // e.g. ['2026','2027','2028']

      types.forEach(t => {
        m[t] = {};
        years.forEach(y => (m[t][y] = 0));
      });

      (this.budgetList || []).forEach(item => {
        const y = String(item.financialYear || '').trim();
        const t = normalize(item.budgetType);
        const amt = Number(item.amount) || 0;
        if (!y || !years.includes(y)) return;
        if (!types.includes(t)) return;
        m[t][y] += amt;
      });

      return m;
    },

    // Row totals per Type
    rowTotals() {
      const totals = {};
      Object.keys(this.summaryMatrix).forEach(t => {
        totals[t] = Object.values(this.summaryMatrix[t])
          .reduce((a, b) => a + (Number(b) || 0), 0);
      });
      return totals;
    },

    // Column totals per Year
    colTotals() {
      const totals = {};
      this.summaryYears.forEach(y => {
        totals[y] = this.summaryTypes
          .reduce((sum, t) => sum + (Number(this.summaryMatrix[t]?.[y]) || 0), 0);
      });
      return totals;
    },

    // Grand total
    grandTotal() {
      return Object.values(this.colTotals)
        .reduce((a, b) => a + (Number(b) || 0), 0);
    },

    revenueGrandTotal() {
      return (this.summaryYears || []).reduce((sum, y) => {
        return sum + (Number(this.revenueByYear[y]) || 0);
      }, 0);
    },

    colNetTotals() {
      const out = {};
      (this.summaryYears || []).forEach(y => {
        const budget = Number(this.colTotals[y]) || 0;
        const rev = Number(this.revenueByYear[y]) || 0;
        out[y] = budget - rev;
      });
      return out;
    },

    // Grand NET total across all years
    netGrandTotal() {
      return (Number(this.grandTotal) || 0) - (Number(this.revenueGrandTotal) || 0);
    },
  },
  validations: {
    project_title: {
      required,
    },
    project_acronym: {
      projectAcronymRule,
    },
    lpi: {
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
    colldeliverables:
      { vMinimum },

    ProjectScope: {
      requiredFor2026,
    },

    project_objectives: {
      arrayRequiredFor2026,
    },

    collMilestones: {
      arrayRequiredFor2026,
    },
  },
  watch: {
    project_year() {
      this.setBudgetYearOptions();
    },
    allGrants(newVal) {
      if (Array.isArray(newVal) && newVal.length) {
        this.hydrateGrantsAwardedFromForm();
      }
    },

    // When the form’s grants field changes (edit mode fetch / refetch)
    'grantsAwarded': {
      handler() { this.hydrateGrantsAwardedFromForm(); },
      immediate: true,
      deep: true,
    },
    fmtAmount(val) {
      const num = Number(val || 0);
      return num.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },

    // Normalize budget type safely (handles spelling/case variations)
    normalizeType(t) {
      if (!t) return '';
      const s = String(t).toLowerCase().replace(/[\s_-]+/g, '');
      if (s === 'capex') return 'CAPEX';
      if (s.includes('opex')) return 'Non-Staff OPEX';
      return t; // fallback (already one of the canonical options)
    },
    keywords(newVal) {

      if (newVal.length >= 5) {

        this.newKeyword = "";
      }
    },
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
    setBudgetYearOptions() {
      this.yearOptions = [
        { text: 'Select...', value: null },
        ...this.budgetYearRange.map(y => ({
          text: y,
          value: y
        }))
      ];
    },
    async onWorkPackageOk(bvModalEvt) {
      // Prevent auto close first
      bvModalEvt.preventDefault();

      // Date validation
      if (this.wp_start_dt && this.wp_end_dt && new Date(this.wp_end_dt) < new Date(this.wp_start_dt)) {
        this.$bvToast.toast("Work Package End Date cannot be earlier than Start Date.", {
          title: "Validation",
          variant: "warning",
          solid: true,
        });
        return; // modal stays open
      }

      // Call existing save logic
      const result = await this.saveWP();

      // Close manually only if save succeeded
      if (result !== false) {
        this.showWPModal = false;
      }
    },
    syncWorkPackageLeaderFromTeam() {
      try {
        const list = Array.isArray(this.wp_team_member) ? this.wp_team_member : [];

        const lpi = list.find((m) => {
          const role = (m && m.wp_role ? m.wp_role : "").toString().trim().toUpperCase();
          return role === "WORK PACKAGE LEADER";
        });

        if (lpi && lpi.wp_member) {
          // wp_member looks like a People object with Title (based on your table rendering)
          this.wp_leader = lpi.wp_member.Title || "";
        } else {
          this.wp_leader = "";
        }
      } catch (e) {
        this.wp_leader = "";
      }
    },
    // NEW: Milestones methods
    addMilestone() {
      this.isMilestoneError = false;

      if (this.milestone_name && this.milestone_target_dt) {
        const milestone = {
          milestone_name: this.milestone_name,
          milestone_target_dt: this.milestone_target_dt,
          milestone_responsible_person: this.milestone_responsible_person,
          milestone_related_wp: this.milestone_related_wp || [],
        };

        this.collMilestones.push(milestone);

        this.milestone_name = "";
        this.milestone_target_dt = "";
        this.milestone_responsible_person = "";
        this.milestone_related_wp = [];
      } else {
        this.isMilestoneError = true;
      }
    },

    showMilestoneEdit(index, item) {
      this.msEditIndex = index;
      this.msShowForm = "Edit";

      this.milestone_name = item.milestone_name;
      this.milestone_target_dt = item.milestone_target_dt;
      this.milestone_responsible_person = item.milestone_responsible_person || "";
      this.milestone_related_wp = item.milestone_related_wp || [];
    },

    updateMilestone() {
      if (!this.milestone_name || !this.milestone_target_dt) {
        this.isMilestoneError = true;
        return;
      }

      const milestone = {
        milestone_name: this.milestone_name,
        milestone_target_dt: this.milestone_target_dt,
        milestone_responsible_person: this.milestone_responsible_person,
        milestone_related_wp: this.milestone_related_wp || [],
      };

      this.$set(this.collMilestones, this.msEditIndex, milestone);

      this.milestone_name = "";
      this.milestone_target_dt = "";
      this.milestone_responsible_person = "";
      this.milestone_related_wp = [];
      this.msEditIndex = null;
      this.msShowForm = "New";
      this.isMilestoneError = false;
    },

    cancelMilestone() {
      this.milestone_name = "";
      this.milestone_target_dt = "";
      this.milestone_responsible_person = "";
      this.milestone_related_wp = [];
      this.msEditIndex = null;
      this.msShowForm = "New";
      this.isMilestoneError = false;
    },

    deleteMilestone(index, data) {
      this.isMilestoneDel = true;
      this.milestoneData = data;
      this.milestoneIndex = index;
    },

    getMilestoneConfirmation() {
      this.collMilestones.splice(this.milestoneIndex, 1);
      this.isMilestoneDel = false;
      this.milestoneData = null;
      this.milestoneIndex = null;
    },

    // NEW: Project Objectives (Add/Edit/Delete)
    addOrUpdateObjective() {
      const txt = (this.objective_text || "").trim();
      if (!txt) return;

      if (!Array.isArray(this.project_objectives)) this.project_objectives = [];

      if (this.objective_edit_index === null) {
        // Add
        this.project_objectives.push({ objective: txt });
      } else {
        // Update
        if (this.project_objectives[this.objective_edit_index]) {
          this.project_objectives[this.objective_edit_index].objective = txt;
        }
      }

      this.objective_text = "";
      this.objective_edit_index = null;
    },

    editObjective(index) {
      if (!this.project_objectives || !this.project_objectives[index]) return;
      this.objective_text = this.project_objectives[index].objective || "";
      this.objective_edit_index = index;
    },

    cancelObjectiveEdit() {
      this.objective_text = "";
      this.objective_edit_index = null;
    },

    deleteObjective(index) {
      if (!Array.isArray(this.project_objectives)) return;
      this.project_objectives.splice(index, 1);

      // If you delete the row you're editing, reset edit mode
      if (this.objective_edit_index === index) {
        this.cancelObjectiveEdit();
      }
    },
    // --------------------------------------------
    // INIT: call this when the form opens/loads
    // --------------------------------------------
    async initLabProjectRevenueSection() {

      const pickLabColumns = (row = {}) => {
        const {
          ID = null,
          main_lab = '',
          lab = '',
          project_title = '',
          work_type = '',
          wt_start_dt = '',
          wt_end_dt = '',
          revenue_amt = null,
          collBudget = null,
          associated_project = null,
          service_associated = '',
        } = row;
        return {
          ID,
          main_lab,
          lab,
          project_title,
          work_type,
          wt_start_dt,
          wt_end_dt,
          revenue_amt,
          collBudget,
          associated_project,
          service_associated,
        };
      };

      const rowsRaw = await daLabProject.getAllLPList();
      const rows = (Array.isArray(rowsRaw) ? rowsRaw : []).map(pickLabColumns);

      const currentId = this.requestId;
      this.labAllFiltered = rows.filter(r => {
        const ap = this.parseAssociatedProject(r.associated_project); // {"project_title":"","ID":...}
        const matchId = ap && (String(ap.ID) === String(currentId));
        const matchSvc = String(r.service_associated).toLowerCase() === 'yes';
        return matchId && matchSvc;
      });

      // 3) Prefill local copy from project form column if present (keep ONLY required columns) return matchId && matchSvc;
      const existing = this.lab_project;
      if (existing) {
        try {
          const arr = typeof existing === 'string' ? JSON.parse(existing) : existing;
          this.lab_project = (Array.isArray(arr) ? arr : []).map(pickLabColumns);
        } catch {
          this.lab_project = [];
        }
      } else {
        this.lab_project = [];
      }
    },

    // Parse associated_project which is JSON like {"project_title":"","ID":123}
    parseAssociatedProject(val) {
      if (!val) return null;
      if (typeof val === 'string') {
        try { return JSON.parse(val); } catch { return null; }
      }
      return val && typeof val === 'object' ? val : null;
    },

    // Synthetic key using only the allowed columns
    labKey(r) {
      return [
        r.main_lab, r.lab, r.project_title,
        r.work_type, r.wt_start_dt, r.wt_end_dt, r.revenue_amt
      ].map(v => String(v ?? '')).join('||');
    },

    // Link selected row to local lab_project and clear selection
    linkSelectedLabProject() {
      if (!this.selectedLabKey) return;
      const row = this.labAvailableMap[this.selectedLabKey];
      if (!row) return;
      this.lab_project.push(row);
      this.selectedLabKey = null; // options auto-refresh via computed
    },

    // If you already have a remove action, wire it here
    removeLabProject(index) {
      this.lab_project.splice(index, 1);
    },

    // ---------- Revenue logic ----------
    // Parse collBudget (array or JSON string), return the row where type === 'Revenue'
    getRevenueRow(item) {
      let arr = item && item.collBudget;
      if (!arr) return null;
      if (typeof arr === 'string') {
        try { arr = JSON.parse(arr); } catch { arr = []; }
      }
      if (!Array.isArray(arr)) return null;
      return arr.find(x => String(x?.type).toLowerCase() === 'revenue') || null;
    },

    // Sum fy25..fy29 for "Revenue" type, treating null/"" as 0
    sumRevenueTotal(item) {
      const r = this.getRevenueRow(item);
      if (!r) return 0;
      const keys = ['fy25', 'fy26', 'fy27', 'fy28', 'fy29'];
      return keys.reduce((s, k) => s + (Number(r[k]) || 0), 0);
    },

    // Year-specific value from "Revenue" row
    revenueForYear(item, y) {
      const r = this.getRevenueRow(item);
      if (!r) return 0;
      const map = { '2025': 'fy25', '2026': 'fy26', '2027': 'fy27', '2028': 'fy28', '2029': 'fy29' };
      const key = map[y] || '';
      return Number(r[key]) || 0;
    },

    // API: Total Revenue column
    totalRevenueFor(item) {
      if (String(item.work_type).toLowerCase() === 'service') {
        return Number(item.revenue_amt) || 0;
      }
      return this.sumRevenueTotal(item);
    },

    // API: Per-year revenue columns (2026..2029)
    yearRevenueFor(item, year) {
      const isService = String(item.work_type).toLowerCase() === 'service';
      if (year === '2026') {
        return isService ? (Number(item.revenue_amt) || 0) : this.revenueForYear(item, '2026');
      }
      // 2027-2029
      if (isService) return 0;
      return this.revenueForYear(item, year);
    },

    // ---------- Formatting ----------
    fmtDate(v) {
      if (!v) return '—';
      const d = new Date(v);
      return isNaN(d) ? '—' : d.toISOString().slice(0, 10);
    },
    fmtAmount(val) {
      const n = Number(val || 0);
      return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    getProjectName(g) {
      return g.ProjectName || g.project_name || g.projectName || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name || g.project_name
    },
    getProjectCode(g) { return g.ProjectCode || g.project_code || g.code || g.Code || ''; },
    getStartDate(g) { return g.StartDate || g.startdate || g.start_date || ''; },
    getEndDate(g) { return g.EndDate || g.enddate || g.end_date || ''; },
    getTotalGrant(g) { return g.TotalGrant || g.totalgrant || g.total_grant || 0; },

    // Safely return the budget array from the grant (handles string / array)
    getBudgetArray(g) {
      let b = g.budgetByYearNorm || g.budgetByYearNormalized || [];
      if (typeof b === 'string') {
        try { b = JSON.parse(b); } catch { b = []; }
      }
      return Array.isArray(b) ? b : [];
    },

    // Sum "total" for a given year; if total not present, sum categories
    yearSumFor(g, year) {
      const arr = this.getBudgetArray(g);
      const ys = String(year);
      let sum = 0;
      arr.forEach(r => {
        if (String(r.year) === ys) {
          const t = Number(r.total);
          sum += !isNaN(t) ? t :
            (Number(r.personnel || 0) + Number(r.consumables || 0) + Number(r.equipment || 0) + Number(r.travel || 0));
        }
      });
      return sum || 0;
    },

    parseMaybeJson(v) {
      if (v == null) return null;
      if (typeof v === 'string') {
        try { return JSON.parse(v); } catch (e) { return v; }
      }
      return v;
    },
    extractGrantRefs(raw) {
      let v = this.parseMaybeJson(raw);
      if (!v) return [];

      if (Array.isArray(v)) return v;

      // SP "results" bag
      if (v && Array.isArray(v.results)) return v.results;

      return []; // unknown shape
    },
    toGrantObjects(refs) {
      const out = [];
      const seen = new Set();

      refs.forEach(ref => {
        let obj = null;

        // primitive id
        if (typeof ref === 'number' || typeof ref === 'string') {
          obj = this.findGrantById(ref);
        }
        // object with id inside
        else if (ref && typeof ref === 'object') {
          // common keys in SP payloads
          const maybeId = ref.ID ?? ref.Id ?? ref.id ?? ref.LookupId ?? ref.lookupId ?? ref.grantId ?? ref.GrantId;
          if (maybeId != null) obj = this.findGrantById(maybeId);
          // already a full grant object? (has code/name or budget array)
          if (!obj && (ref.project_code || ref.ProjectCode || ref.project_name || ref.ProjectName || ref.budgetByYearNormalized || ref.BudgetByYearNormalized)) {
            obj = this.normalizeGrant(ref);
          }
        }

        if (obj) {
          const id = this.getGrantId(obj);
          if (id != null && !seen.has(id)) {
            seen.add(id);
            out.push(obj);
          }
        }
      });

      return out;
    },
    hydrateGrantsAwardedFromForm() {
      // Try common field names; adjust if your internal name differs
      const raw = this.grantsAwarded; // multi-lookup ID array

      const refs = this.extractGrantRefs(raw);
      const objs = this.toGrantObjects(refs);

      // Only update if different to avoid loops
      const newIds = new Set(objs.map(o => this.getGrantId(o)));
      const curIds = new Set((this.grantsAwarded || []).map(o => this.getGrantId(o)));
      const same =
        newIds.size === curIds.size &&
        [...newIds].every(id => curIds.has(id));

      if (!same) {
        this.grantsAwarded = objs;       // <- shows in the table
        this.selectedGrantId = null;     // clear picker
      }
    },
    async initGrantAwardedSection() {
      // 1) Load all grants (replace with your existing SP fetch method name)
      const rows = await daGrant.getGrantByProject(this.requestId);


      this.allGrants = Array.isArray(rows) ? rows.map(this.normalizeGrant) : [];

      console.log(rows);

      // 2) Prefill local table from form (supports ids or objects)
      const pre = this.grantsAwarded || [];
      const preObjs = pre
        .map(x => (typeof x === 'object' ? this.normalizeGrant(x) : this.findGrantById(x)))
        .filter(Boolean);

      // ensure unique by id
      const seen = new Set();

      this.grantsAwarded = preObjs.filter(g => {
        const id = this.getGrantId(g);
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });

      this.allGrantsReady = true;
    },

    // Replace with your own date format if needed
    fmtDate(v) {
      if (!v) return '—';
      const d = new Date(v);
      return isNaN(d) ? '—' : d.toISOString().slice(0, 10); // YYYY-MM-DD
    },

    fmtAmount(val) {
      const num = Number(val || 0);
      return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },

    // Robust ID getter (handles id/Id/ID)
    getGrantId(g) {
      return g?.ID ?? g?.Id ?? g?.id ?? null;
    },

    // Label: "CODE — NAME" (falls back gracefully)
    grantLabel(g) {
      const code = g.project_code || g.ProjectCode || g.code || g.Code || '';
      const name = g.project_name || g.ProjectName || g.name || g.Name || '';
      if (code && name) return `${code} — ${name}`;
      return code || name || `Grant #${this.getGrantId(g) || ''}`;
    },

    // Normalize key casing so table/label work consistently

    normalizeGrant(g) {
      const base = {
        ...g,
        ID: g.ID ?? g.Id ?? g.id,
        FundingAgency: g.FundingAgency,
        CallName: g.CallName,
        project_code: g.project_code ?? g.ProjectCode ?? g.code ?? g.Code,
        project_name: g.project_name ?? g.ProjectName ?? g.name ?? g.Name,
        startdate: g.startdate ?? g.StartDate ?? g.start_date,
        enddate: g.enddate ?? g.EndDate ?? g.end_date,
        totalgrant: g.totalgrant ?? g.TotalGrant ?? g.total_grant ?? g.totalgrantamount,
        budgetByYearNormalized: g.budgetByYearNormalized,
      };

      // Parse & standardize budgetByYearNormalized
      let b = g.budgetByYearNormalized ?? g.BudgetByYearNormalized ?? g.budget_by_year_normalized;
      if (typeof b === 'string') {
        try { b = JSON.parse(b); } catch (e) { b = []; }
      }
      if (!Array.isArray(b)) b = [];

      base.budgetByYearNorm = b
        .map(row => {
          const year = String(row.year ?? row.Year ?? '').trim();
          const personnel = Number(row.personnel ?? row.Personnel ?? 0);
          const consumables = Number(row.consumables ?? row.Consumables ?? 0);
          const equipment = Number(row.equipment ?? row.Equipment ?? 0);
          const travel = Number(row.travel ?? row.Travel ?? 0);
          const total = Number(row.total ?? row.Total ?? (personnel + consumables + equipment + travel));
          return year ? { year, personnel, consumables, equipment, travel, total } : null;
        })
        .filter(Boolean);

      return base;
    },
    // pretty label for row headers
    prettyCat(k) { return k.charAt(0).toUpperCase() + k.slice(1); },


    findGrantById(id) {
      if (id == null) return null;
      const row = (this.allGrants || []).find(r => this.getGrantId(r) == id);
      return row ? this.normalizeGrant(row) : null;
    },

    addSelectedGrant() {
      if (!this.selectedGrantId) return;
      const g = this.availableGrantsMap[this.selectedGrantId] || this.findGrantById(this.selectedGrantId);
      if (!g) {
        this.$bvToast?.toast('Selected grant not found.', { title: 'Grant Awarded', variant: 'danger', solid: true });
        return;
      }
      // push into local list
      this.grantsAwarded.push(this.normalizeGrant(g));
      // clear selection; options auto-update via computed
      this.selectedGrantId = null;
    },

    removeGrant(index) {
      this.grantsAwarded.splice(index, 1);
      // No manual add-back needed—the select options recompute automatically
    },
    countWords(text) {
      if (!text) return 0;
      const m = String(text).trim().match(/\S+/g); // split on any whitespace
      return m ? m.length : 0;
    },
    withinWordLimit(field) {
      const n = this.countWords(this.budgetForm[field]);
      if (this.exact200Words) return n === this.wordLimit;   // EXACT match
      return n > 0 && n <= this.wordLimit;                   // required + max
    },
    truncate(text, n) {
      if (!text) return '';
      return text.length > n ? text.slice(0, n - 1) + '…' : text;
    },
    fmtAmount(val) {
      const num = Number(val || 0);
      return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    fieldState(field) {
      if (!this.budgetTouched) return null;
      const f = this.budgetForm;
      switch (field) {
        case 'financialYear': return !!f.financialYear;
        case 'budgetType': return !!f.budgetType;
        case 'description': return this.withinWordLimit('description');   // as you added earlier
        case 'justification': return this.withinWordLimit('justification'); // as you added earlier
        case 'amount': return Number(f.amount) > 0;
        case 'workPackage': return !!f.workPackage; // <-- make mandatory
        default: return null;
      }
    },

    // --- Modal open/close (ADD THIS) ---
    openBudgetModalNew() {
      this.budgetEditIndex = -1;
      this.resetBudgetForm();
      this.showBudgetModal = true;
    },
    openBudgetModalEdit(index, item) {
      this.budgetEditIndex = index;
      this.budgetTouched = false;
      // Deep copy so we don't mutate the table row until save
      this.budgetForm = JSON.parse(JSON.stringify(item));
      this.showBudgetModal = true;
    },
    cancelBudget() {
      this.showBudgetModal = false;
      this.$nextTick(this.resetBudgetForm);
    },

    // --- CRUD (ADD THIS) ---
    saveBudget() {

      this.budgetTouched = true;


      if (this.workPackageSelectOptions.length <= 1) {

        this.$bvToast?.toast('No Work Packages are configured. Please add them before saving.', {
          title: 'Work Package',
          variant: 'danger',
          solid: true,
        });
        return;
      }
      if (!this.isBudgetFormValid()) return;

      const clean = {
        financialYear: this.budgetForm.financialYear,
        budgetType: this.budgetForm.budgetType,
        description: this.budgetForm.description.trim(),
        amount: Number(this.budgetForm.amount),
        justification: this.budgetForm.justification.trim(),
        workPackage: this.budgetForm.workPackage,
      };

      if (this.budgetEditIndex >= 0) {
        // update existing
        this.$set(this.budgetList, this.budgetEditIndex, clean);
      } else {
        // add new
        this.budgetList.push(clean);
      }

      this.showBudgetModal = false;
      this.$nextTick(this.resetBudgetForm);
    },

    deleteBudget(index) {
      this.$bvModal
        ? this.$bvModal
          .msgBoxConfirm('Delete this budget item?', {
            title: 'Confirm',
            size: 'sm',
            okVariant: 'danger',
            okTitle: 'Delete',
            cancelTitle: 'Cancel',
            centered: true,
          })
          .then(confirmed => {
            if (confirmed) this.budgetList.splice(index, 1);
          })
        : this.budgetList.splice(index, 1); // fallback if no $bvModal
    },

    resetBudgetForm() {
      this.budgetTouched = false;
      this.budgetForm = {
        financialYear: null,
        budgetType: null,
        description: '',
        amount: null,
        justification: '',
        workPackage: null,
      };
    },

    isBudgetFormValid() {
      const f = this.budgetForm;
      return (
        !!f.financialYear &&
        !!f.budgetType &&
        this.withinWordLimit('description') &&
        this.withinWordLimit('justification') &&
        Number(f.amount) > 0 &&
        !!f.workPackage
      );
    },

    normalize(s) {
      return s.trim().replace(/\s+/g, " ");
    },
    addKeyword() {
      const k = this.normalize(this.newKeyword);
      if (!k) return; // ignore blank
      // prevent duplicates (case-insensitive)
      const exists = this.keywords.some(x => x.toLowerCase() === k.toLowerCase());
      if (exists || this.keywords.length >= 5) {
        this.newKeyword = "";
        return;
      }
      this.keywords.push(k);
      this.newKeyword = "";
    },
    removeKeyword(i) {
      this.keywords.splice(i, 1);
    },
    addNewOption(newValue) {
      const newOption = { Title: newValue, Id: null, Email: null };
      this.member_user_options.push(newOption);
      this.wp_member = newOption; // optional: auto-select new value
    },
    addTMNewOption(newValue) {
      const newOption = { Title: newValue, Id: null, Email: null };
      this.member_user_options.push(newOption);
      this.member = newOption;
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
    showDelEdit(index, item) {
      this.delEditIndex = index;
      this.delShowForm = "Edit";

      this.deliverable_name = item.deliverable_name;
      this.deliverable_type = item.deliverable_type;
      this.deliverable_type_oth = item.deliverable_type_oth;
      this.deliverable_description = item.deliverable_description;
      this.deliverable_rp = item.deliverable_rp;
      this.deliverable_dt = item.deliverable_dt;
    },
    updateDeliverable() {
      var deliverable = {
        deliverable_name: this.deliverable_name,
        deliverable_type: this.deliverable_type,
        deliverable_type_oth: this.deliverable_type_oth,
        deliverable_description: this.deliverable_description,
        deliverable_rp: this.deliverable_rp,
        deliverable_dt: this.deliverable_dt,
      };

      this.$set(this.colldeliverables, this.delEditIndex, deliverable);

      this.deliverable_name = "";
      this.deliverable_type = "";
      this.deliverable_type_oth = "";
      this.deliverable_description = "";
      this.deliverable_rp = "";
      this.deliverable_dt = "";

      this.delEditIndex = null;
      this.delShowForm = "New";
    },
    cancelDeliverable() {
      this.deliverable_name = "";
      this.deliverable_type = "";
      this.deliverable_type_oth = "";
      this.deliverable_description = "";
      this.deliverable_rp = "";
      this.deliverable_dt = "";

      this.delEditIndex = null;
      this.delShowForm = "New";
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
        // If external typed member, organization is mandatory
        // if (!this.member.Id && !this.member_organization) {
        //   alert('Error')

        //   this.$bvToast.toast("Please enter organization for external team member.", {
        //     title: "Validation",
        //     variant: "warning",
        //     solid: true,
        //   });

        //   return;
        // }

        var member = {
          member: this.member,
          member_organization: !this.member.Id ? this.member_organization : "",
          role: this.role,
          time_allocation: this.time_allocation,
        };

        this.team_member.push(member);

        this.member = "";
        this.member_organization = "";
        this.role = "";
        this.time_allocation = "";
      }
    },
    showTeamEdit(index, item) {
      this.teamEditIndex = index;
      this.teamShowForm = "Edit";

      this.member = item.member;
      this.member_organization = item.member_organization || "";
      this.role = item.role;
      this.time_allocation = item.time_allocation;
    },
    updateTeam() {
      // if (!this.member.Id && !this.member_organization) {
      //   this.$bvToast.toast("Please enter organization for external team member.", {
      //     title: "Validation",
      //     variant: "warning",
      //     solid: true,
      //   });
      //   return;
      // }

      var member = {
        member: this.member,
        member_organization: !this.member.Id ? this.member_organization : "",
        role: this.role,
        time_allocation: this.time_allocation,
      };

      this.$set(this.team_member, this.teamEditIndex, member);

      this.member = "";
      this.member_organization = "";
      this.role = "";
      this.time_allocation = "";

      this.teamEditIndex = null;
      this.teamShowForm = "New";
    },
    cancelTeam() {
      this.member = "";
      this.member_organization = "";
      this.role = "";
      this.time_allocation = "";

      this.teamEditIndex = null;
      this.teamShowForm = "New";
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
    showRiskEdit(index, item) {
      this.riskEditIndex = index;
      this.riskShowForm = "Edit";

      this.project_risk = item.project_risk;
      this.risk_frequency = item.risk_frequency;
      this.risk_impact = item.risk_impact;
      this.risk_mitigation = item.risk_mitigation;
    },
    updateRisk() {
      var risk = {
        project_risk: this.project_risk,
        risk_frequency: this.risk_frequency,
        risk_impact: this.risk_impact,
        risk_mitigation: this.risk_mitigation,
      };

      this.$set(this.collRisk, this.riskEditIndex, risk);

      this.project_risk = "";
      this.risk_frequency = "";
      this.risk_impact = "";
      this.risk_mitigation = "";

      this.riskEditIndex = null;
      this.riskShowForm = "New";
    },
    cancelRisk() {
      this.project_risk = "";
      this.risk_frequency = "";
      this.risk_impact = "";
      this.risk_mitigation = "";

      this.riskEditIndex = null;
      this.riskShowForm = "New";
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
    showMetricsEdit(index, item) {
      this.metricsEditIndex = index;
      this.metricsShowForm = "Edit";

      this.kpi = item.kpi;
      this.kpi_target = item.kpi_target;
      this.target_dt = item.target_dt;

    },
    updateMetrics() {
      var kpi = {
        kpi: this.kpi,
        kpi_target: this.kpi_target,
        target_dt: this.target_dt,
      };

      this.$set(this.collKPI, this.metricsEditIndex, kpi);

      this.kpi = "";
      this.kpi_target = "";
      this.target_dt = "";

      this.metricsEditIndex = null;
      this.metricsShowForm = "New";
    },
    cancelMetrics() {
      this.kpi = "";
      this.kpi_target = "";
      this.target_dt = "";

      this.metricsEditIndex = null;
      this.metricsShowForm = "New";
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
    showObjectiveEdit(index, item) {
      this.objEditIndex = index;
      this.objShowForm = "Edit";

      this.objective_wp = item.objective_wp;
    },
    updateObjective() {
      var objective = {
        objective_wp: this.objective_wp,
      };

      this.$set(this.collObjective, this.objEditIndex, objective);

      this.objective_wp = "";

      this.objEditIndex = null;
      this.objShowForm = "New";
    },
    cancelObjective() {
      this.objective_wp = "";

      this.objEditIndex = null;
      this.objShowForm = "New";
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
      if (this.wp_member && this.wp_role.length > 0 && this.wp_time_allocation) {
        var member = {
          wp_member: this.wp_member,
          wp_role: this.wp_role,
          wp_time_allocation: this.wp_time_allocation,
        };

        this.wp_team_member.push(member);

        this.wp_member = "";
        this.wp_role = "";
        this.wp_time_allocation = "";

        // NEW

        if (this.project_year >= 2026) {
          this.syncWorkPackageLeaderFromTeam();
        }
      }
    },
    showTMEdit(index, item) {
      this.tmEditIndex = index;
      this.tmShowForm = "Edit";

      this.wp_member = item.wp_member;
      this.wp_role = item.wp_role;
      this.wp_time_allocation = item.wp_time_allocation;
    },
    updateTM() {
      var member = {
        wp_member: this.wp_member,
        wp_role: this.wp_role,
        wp_time_allocation: this.wp_time_allocation,
      };

      this.$set(this.wp_team_member, this.tmEditIndex, member);

      if (this.project_year >= 2026) {
        this.syncWorkPackageLeaderFromTeam();
      }

      this.wp_member = "";
      this.wp_role = "";
      this.wp_time_allocation = "";

      this.objEditIndex = null;
      this.tmShowForm = "New";
    },
    cancelTM() {
      this.wp_member = "";
      this.wp_role = "";
      this.wp_time_allocation = "";

      this.tmEditIndex = null;
      this.tmShowForm = "New";
    },
    deleteMemberWP(index, data) {
      this.wp_isMemberDel = true;
      this.wp_memberData = data;
      this.wp_memberIndex = index;
    },
    getMemberConfirmationWP() {
      this.wp_team_member.splice([this.wp_memberIndex], 1);

      if (this.project_year >= 2026) {
        this.syncWorkPackageLeaderFromTeam();
      }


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
    showTaskEdit(index, item) {
      this.taskEditIndex = index;
      this.taskShowForm = "Edit";

      this.wp_task_name = item.wp_task_name;
      this.wp_task_leader = item.wp_task_leader;
      this.wp_del_desc = item.wp_del_desc;
      this.wp_expected_dt = item.wp_expected_dt;
    },
    updateTask() {
      var task_bd = {
        wp_task_name: this.wp_task_name,
        wp_task_leader: this.wp_task_leader,
        wp_del_desc: this.wp_del_desc,
        wp_expected_dt: this.wp_expected_dt,
      };

      this.$set(this.wp_task_breakdown, this.taskEditIndex, task_bd);

      this.wp_task_name = "";
      this.wp_task_leader = "";
      this.wp_del_desc = "";
      this.wp_expected_dt = "";

      this.taskEditIndex = null;
      this.taskShowForm = "New";
    },
    cancelTask() {
      this.wp_task_name = "";
      this.wp_task_leader = "";
      this.wp_del_desc = "";
      this.wp_expected_dt = "";

      this.taskEditIndex = null;
      this.taskShowForm = "New";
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
    showWPDelEdit(index, item) {
      this.wpDelEditIndex = index;
      this.wpDelShowForm = "Edit";

      this.wp_del_name = item.wp_del_name;
      this.wp_del_type = item.wp_del_type;
      this.wp_del_description = item.wp_del_description;
      this.wp_del_ed = item.wp_del_ed;
      this.wp_del_rp = item.wp_del_rp;
    },
    updateWPDel() {
      var wp_del = {
        wp_del_name: this.wp_del_name,
        wp_del_type: this.wp_del_type,
        wp_del_description: this.wp_del_description,
        wp_del_ed: this.wp_del_ed,
        wp_del_rp: this.wp_del_rp,
      };

      this.$set(this.wp_del_breakdown, this.wpDelEditIndex, wp_del);

      this.wp_del_name = "";
      this.wp_del_type = "";
      this.wp_del_description = "";
      this.wp_del_ed = "";
      this.wp_del_rp = "";

      this.wpDelEditIndex = null;
      this.wpDelShowForm = "New";
    },
    cancelWPDel() {
      this.wp_del_name = "";
      this.wp_del_type = "";
      this.wp_del_description = "";
      this.wp_del_ed = "";
      this.wp_del_rp = "";

      this.wpDelEditIndex = null;
      this.wpDelShowForm = "New";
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
    showKPIEdit(index, item) {
      this.kpiEditIndex = index;
      this.kpiShowForm = "Edit";

      this.wp_kpi = item.wp_kpi;
      this.wp_target = item.wp_target;
      this.wp_target_dt = item.wp_target_dt;
    },
    updateKPI() {
      var kpi = {
        wp_kpi: this.wp_kpi,
        wp_target: this.wp_target,
        wp_target_dt: this.wp_target_dt,
      };

      this.$set(this.wp_collKPI, this.kpiEditIndex, kpi);

      this.wp_kpi = "";
      this.wp_target = null;
      this.wp_target_dt = "";

      this.kpiEditIndex = null;
      this.kpiShowForm = "New";
    },
    cancelKPI() {
      this.wp_kpi = "";
      this.wp_target = null;
      this.wp_target_dt = "";

      this.kpiEditIndex = null;
      this.kpiShowForm = "New";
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

      if (this.project_year >= 2026) {
        this.syncWorkPackageLeaderFromTeam();
      }

      this.formParams.showForm = true;
      // window.scrollTo(0, 0);
    },
    async saveWP() {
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

      if (this.project_year >= 2026) {
        this.syncWorkPackageLeaderFromTeam();
      }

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
    updateAuthor() {

      try {

        dataAccess
          .updateRequestor(
            this.requestId,
            "aboumaiza@hbku.edu.qa"
          )
          .then((response) => {

            console.log(response)

          });

      }
      catch (e) {
        console.log(e)
      }

    },
    draft() {
      this.show = true;

      if (this.initiative) {
        this.coordinator = this.initiative.coordinatorId;
        this.coordinator_name = this.initiative.coordinator.Title;
        this.coordinator_email = this.initiative.coordinator.EMail;
      }


      var grants = this.grantsAwarded.map(g => ({
        id: g.ID,
        project_code: g.project_code,
        project_name: g.project_name,
        FundingAgency: g.FundingAgency,
        CallName: g.CallName,
        startdate: g.startdate,
        enddate: g.enddate,
        totalgrant: g.totalgrant,
        budgetByYearNormalized: g.budgetByYearNorm,
      }))


      dataAccess
        .createUpdatePI(
          this.project_year,
          this.requestId,
          "No",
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
          "",
          this.lpi,
          null,
          null,
          null,
          JSON.stringify(this.keywords),
          JSON.stringify(this.budgetList),
          JSON.stringify(this.revenueByYear),
          JSON.stringify(grants),
          JSON.stringify(this.lab_project),
          JSON.stringify(this.project_objectives || []),
          this.ProjectScope,
          JSON.stringify(this.collMilestones || []),
          this.project_acronym
        )
        .then((response) => {
          if (response.status === 201) {
            this.requestId = response.data.d.Id;

            toastSavedSuccess(this, "Succcesfully saved form in draft mode");

            this.show = false;
          }
          if (response.status === 204) {
            toastSavedSuccess(this, "Succcesfully saved form in draft mode");

            this.show = false;
          }
        });
    },
    validateTeamTimeAllocation() {
      this.validationErrors = {}; // clear previous errors

      let isValid = true;

      for (const wp of this.collWP) {
        const total = wp.wp_team_member.reduce((sum, member) => {
          return sum + (parseFloat(member.wp_time_allocation) || 0);
        }, 0);

        if (total !== 100) {
          this.validationErrors[wp.wp_no] = `Total time allocation must be exactly 100%. Currently: ${total}%`;
          isValid = false;
        }
      }
      return isValid;
    },
    normalizeTitle(s) {

      return (s || "")
        .toString()
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
    },
    personKey(memberObj) {
      const id = memberObj?.Id ?? memberObj?.ID;
      if (id != null) return `id:${id}`;
      const title = memberObj?.Title;
      if (title) return `title:${this.normalizeTitle(title)}`;
      return null; // no identifier at all
    },
    personDisplay(memberObj) {
      return memberObj?.Title || `ID ${memberObj?.Id ?? memberObj?.ID ?? "Unknown"}`;
    },
    validateAllocationByPerson(workPackages) {
      const totals = {};
      const names = {};
      const errors = {};

      // Sum across all WPs
      for (const wp of (workPackages || [])) {
        for (const row of (wp.wp_team_member || [])) {
          const person = row.wp_member || {};

          console.log(person)
          const key = this.personKey(person);
          if (!key) {
            // Optional: flag a specific error for missing identifier
            errors[`wp${wp.wp_no || "?"}-row${Math.random().toString(36).slice(2, 7)}`] =
              `A team member in WP ${wp.wp_no ?? "?"} is missing both Id and Title. Please provide a name.`;
            continue;
          }
          const alloc = Number(row.wp_time_allocation) || 0;
          totals[key] = (totals[key] || 0) + alloc;
          if (!names[key]) names[key] = this.personDisplay(person);
        }
      }

      // Exact 100% rule (allow tiny float noise)
      for (const [key, total] of Object.entries(totals)) {
        const rounded = Math.round(total * 100) / 100;
        if (Math.abs(rounded - 100) > 0.001) {
          errors[key] = `${names[key]} - Total time allocation across all work packages in these project must be exactly 100%, currently ${rounded}%`;
        }
      }

      return { isValid: Object.keys(errors).length === 0, errors, totals };

    },
    validateStaffAllocation(workPackages) {
      const totals = {};
      const names = {};
      const errors = {};

      for (const wp of (workPackages || [])) {
        for (const row of (wp.wp_team_member || [])) {
          const person = row.wp_member || {};
          const id = person.Id ?? person.ID;
          if (!id) continue; // ignore external users (no Id)

          const alloc = Number(row.wp_time_allocation) || 0;
          totals[id] = (totals[id] || 0) + alloc;
          if (!names[id]) names[id] = person.Title || `ID ${id}`;
        }
      }

      // Must NOT exceed 100% (allow tiny float tolerance)
      const EPS = 0.001;
      for (const [id, total] of Object.entries(totals)) {
        const rounded = Math.round(total * 100) / 100;
        if (rounded - 100 > EPS) {
          errors[id] = `${names[id]}: total time allocation across all work package must not exceed 100% (currently - ${rounded}%).`;
        }
      }

      return { isValid: Object.keys(errors).length === 0, errors, totals };
    },
    async submission() {
      this.$v.$touch();
      // this.$v.form.idea.$touch();

      if (this.$v.$invalid) {
        return;
      } else {


        const { isValid, errors } = this.validateStaffAllocation(this.collWP);

        this.memberErrors = errors;
        if (!isValid) return; // show panel, block submit


        this.formError = "";
        // validation: exactly 5
        if (this.keywords.length !== 5) {
          this.formError = "Please add exactly 5 keywords before submitting.";
          return; // block submit
        }

        this.show = true;

        var userRole = "";
        var wf = null;

        const matchingSRD = this.srd_list.find(item => item.srd.ID === this.lpi);

        console.log(matchingSRD)

        // if (this.lpi == 492) {
        //   userRole = "ED";
        //   wf = 4;
        // } else if (matchingSRD) {
        //   userRole = "SRD";
        //   wf = 3;
        // } else 
        if (this.$store.state.currentUser.id == this.lpi) {
          userRole = "LPI";
          wf = 2;
        }
        else {
          userRole = "Non-LPI";
          wf = 1;
        }

        const wf_details = this.wf_list.find(
          item => item.wf_master_id === wf && item.is_wf_start === true
        );

        var assign_to;
        var assign_name;
        var assign_email;
        var wf_task_id = wf_details.ID;

        if (wf_details.assign_to == "lpi") {

          const user = this.user_options.find(u => u.Id === this.lpi);

          assign_to = this.lpi;
          assign_name = user.Title;
          assign_email = user.Email;
        }
        else if (wf_details.assign_to == "srd") {

          const result = this.srd_list.find(item => item.center === this.initiative.center);

          assign_to = result.srd.ID;
          assign_name = result.srd.Title;
          assign_email = result.srd.EMail;
        }
        else if (wf_details.assign_to == "ed") {

          assign_to = 492;
          assign_name = "Dr. Tareq A. Al-Ansari";
          assign_email = "talansari@hbku.edu.qa";
        }


        if (this.initiative) {
          this.coordinator = this.initiative.coordinatorId;
          this.coordinator_name = this.initiative.coordinator.Title;
          this.coordinator_email = this.initiative.coordinator.EMail;
        }
        console.log(wf_details)


        console.log(wf)


        var current_stage = "Approval pending - " + assign_name;

        var grants = this.grantsAwarded.map(g => ({
          id: g.ID,
          project_code: g.project_code,
          project_name: g.project_name,
          FundingAgency: g.FundingAgency,
          CallName: g.CallName,
          startdate: g.startdate,
          enddate: g.enddate,
          totalgrant: g.totalgrant,
          budgetByYearNormalized: g.budgetByYearNorm,
        }))

        const response = await dataAccess
          .createUpdatePI(
            this.project_year,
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
            "Pending",
            this.lpi,
            wf_task_id,
            current_stage,
            wf,
            JSON.stringify(this.keywords),
            JSON.stringify(this.budgetList),
            JSON.stringify(this.revenueByYear),
            JSON.stringify(grants),
            JSON.stringify(this.lab_project),
            JSON.stringify(this.project_objectives || []),
            this.ProjectScope,
            JSON.stringify(this.collMilestones || []),
            this.project_acronym
          );

        if (response.status === 201) {
          this.requestId = response.data.d.Id;
        }
        if (response.status === 201 || response.status === 204) {
          //  this.is_submitted = true;

          var payload = {
            wf_task_id: wf_task_id,
            project_req_id: this.requestId,
            assigned_to: assign_to,
            approval_status: "Pending",
          };

          var task_data = await dataAccess.createWFTask(payload);

          var requestorEmail =
            this.$store.state.currentUser.email;    //.split("@")[0];

          var requestorName = this.$store.state.currentUser.name;

          await emailNotification.sendProjectForApprovalNotification(
            assign_name,
            assign_email,
            this.project_title,
            requestorName,
            requestorEmail,
            this.initiative.initiative_name,
            task_data.data.d.Id
          );


          this.show = false;

          this.$router.push({
            name: "Project Manage",
            params: {
              msgkey: "Success",
            },
          });
        }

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
    showCCEdit(index, item) {
      this.ccEditIndex = index;
      this.ccShowForm = "Edit";

      this.cc_item_description = item.cc_item_description;
      this.cc_amt = item.cc_amt;
      this.cc_year = item.cc_year;
    },
    updateCC() {
      var cc = {
        cc_item_description: this.cc_item_description,
        cc_amt: this.cc_amt,
        cc_year: this.cc_year,
      };

      this.$set(this.colCC, this.ccEditIndex, cc);

      this.cc_item_description = "";
      this.cc_amt = "";
      this.cc_year = "";

      this.ccEditIndex = null;
      this.ccShowForm = "New";
    },
    cancelCC() {
      this.cc_item_description = "";
      this.cc_amt = "";
      this.cc_year = "";

      this.ccEditIndex = null;
      this.ccShowForm = "New";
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
    showNSEdit(index, item) {
      this.nsEditIndex = index;
      this.nsShowForm = "Edit";

      this.ns_item_description = item.ns_item_description;
      this.ns_amt = item.ns_amt;
      this.ns_year = item.ns_year;
    },
    updateNS() {
      var ns = {
        ns_item_description: this.ns_item_description,
        ns_amt: this.ns_amt,
        ns_year: this.ns_year,
      };

      this.$set(this.colNS, this.nsEditIndex, ns);

      this.ns_item_description = "";
      this.ns_amt = "";
      this.ns_year = "";

      this.nsEditIndex = null;
      this.nsShowForm = "New";
    },
    cancelNS() {
      this.ns_item_description = "";
      this.ns_amt = "";
      this.ns_year = "";

      this.nsEditIndex = null;
      this.nsShowForm = "New";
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
    showRevEdit(index, item) {
      this.revenueEditIndex = index;
      this.revenueShowForm = "Edit";

      this.rev_item_description = item.rev_item_description;
      this.rev_amt = item.rev_amt;
      this.rev_year = item.rev_year;
    },
    updateRev() {
      var rev = {
        rev_item_description: this.rev_item_description,
        rev_amt: this.rev_amt,
        rev_year: this.rev_year,
      };

      this.$set(this.colREV, this.revenueEditIndex, rev);

      this.rev_item_description = "";
      this.rev_amt = "";
      this.rev_year = "";

      this.revenueEditIndex = null;
      this.revenueShowForm = "New";
    },
    cancelRev() {
      this.rev_item_description = "";
      this.rev_amt = "";
      this.rev_year = "";

      this.revenueEditIndex = null;
      this.revenueShowForm = "New";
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
  async mounted() {

    this.setBudgetYearOptions();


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

    const users = await dataAccess.getEmployee();

    this.wf_list = await dataAccess.getWFList();

    this.srd_list = await dataAccess.getSRDList();

    this.user_options = users.map((user) =>
      _.pick(user, ["Title", "Id", "Email"])
    );

    this.member_user_options = users.map((user) =>
      _.pick(user, ["Title", "Id", "Email"])
    );


    dataAccess.getInitiativeMaster().then((items) => {

      this.initiative_options = items.map((item) =>
        _.pick(item, [
          "initiative_name",
          "ID",
          "coordinatorId",
          "coordinator.EMail",
          "coordinator.Title",
          "center"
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

      v.project_acronym = response[0].project_acronym || "";

      v.coordinator = response[0].coordinatorId;

      v.project_duration = response[0].project_duration;

      v.project_status = response[0].project_status;

      if (response[0].lpi) {
        v.lpi = response[0].lpi.ID;
      }

      v.project_description = response[0].project_description;

      if (response[0].initiative) {
        v.initiative = JSON.parse(response[0].initiative);
      }

      if (response[0].keywords) {
        v.keywords = JSON.parse(response[0].keywords);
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

      if (response[0].budgetRequirements) {
        v.budgetList = JSON.parse(response[0].budgetRequirements);
      }

      if (response[0].revenueRequirements) {
        v.revenueByYear = JSON.parse(response[0].revenueRequirements);
      }


      v.link_other_initiative = response[0].link_other_initiative;

      if (response[0].yr) {
        v.project_year = response[0].yr;
      }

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

      if (response[0].grantsAwarded) {

        console.log(response[0].grantsAwarded)
        v.grantsAwarded = JSON.parse(response[0].grantsAwarded);


      }

      if (response[0].lab_project) {
        v.lab_project = JSON.parse(response[0].lab_project);
      }


      if (response[0].isSubmit == "Yes") {
        v.is_submitted = true;
      }

      if (response[0].approval_status) {
        v.approval_status = response[0].approval_status;
      }

      // NEW: Project Objectives (load)
      if (response[0].ProjectObjectives) {
        try {
          const arr = JSON.parse(response[0].ProjectObjectives);
          v.project_objectives = Array.isArray(arr) ? arr : [];
        } catch (e) {
          v.project_objectives = [];
        }
      } else {
        v.project_objectives = [];
      }


      if (response[0].ProjectScope) {
        v.ProjectScope = response[0].ProjectScope
      }

      if (response[0].collMilestones) {
        try {
          v.collMilestones = JSON.parse(response[0].collMilestones);
        } catch (e) {
          v.collMilestones = [];
        }
      } else {
        v.collMilestones = [];
      }

      v.initGrantAwardedSection();

      v.initLabProjectRevenueSection();

      v.show = false;
    });
  } else {

    v.initGrantAwardedSection();

    v.initLabProjectRevenueSection();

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