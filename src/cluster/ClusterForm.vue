<template>
  <div>
    <b-container fluid>
      <b-overlay :show="show" rounded="sm">
        <b-row class="border-bottom bg-light p-2">
          <b-col cols="11">
            <h3 style="margin-top: 0px; margin-left: 0px">
              <i class="fa-solid fa-magnifying-glass-chart"></i>
              QEERI-CSE Cluster Details Form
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
          id="input-center"
          label="Center:"
          label-for="input-center"
        >
          <div
            style="width: 100%; height: 50px"
            :class="{
              'form-control is-invalid': $v.center.$error,
              'form-control is-valid': !$v.center.$error && $v.center.$dirty,
            }"
          >
            <b-form-select
              v-model="center"
              :options="center_options"
              class="mb-3"
              value-field="value"
              text-field="value"
              @input="$v.center.$touch()"
              @blur="$v.center.$touch()"
              style="width: 35%"
            ></b-form-select>
          </div>
          <div
            class="invalid-feedback"
            style="font-size: x-large"
            v-if="$v.center.$error"
          >
            Select Center.
          </div>
        </b-form-group>

        <b-row>
          <b-col cols="9"
            ><label class="mr-sm-2" for="inline-form-custom-select-pref"
              >Activity Type :</label
            >
            <b-form-checkbox-group
              :options="collaboration_options"
              name="radio-inline"
              v-model="collaboration_type"
              :class="{
                'form-control is-invalid': $v.collaboration_type.$error,
                'form-control is-valid':
                  !$v.collaboration_type.$error && $v.collaboration_type.$dirty,
              }"
            ></b-form-checkbox-group>
            <div
              style="
                width: 100%;
                margin-top: 0.25rem;
                font-size: 80%;
                color: #dc3545;
                font-size: x-large;
              "
              v-if="$v.collaboration_type.$error"
            >
              Select Activity Type.
            </div>
          </b-col>
        </b-row>

        <br />

        <div v-if="collaboration_type.includes('Project')">
          <b-form-group
            id="input-group-2"
            label="Project Title :"
            label-for="input-2"
          >
            <b-form-input
              class="form-control"
              v-model="project"
              placeholder="Project Title"
              @input="$v.project.$touch()"
              @blur="$v.project.$touch()"
              :class="{
                'is-invalid': $v.project.$error,
                'is-valid': !$v.project.$error && $v.project.$dirty,
              }"
            ></b-form-input>

            <div
              class="invalid-feedback"
              style="font-size: x-large"
              v-if="$v.project.$error"
            >
              Enter Project Title.
            </div>
          </b-form-group>

          <b-row style="margin-top: 15px">
            <b-col>
              <label style="font-weight: bolder; color: darkred">
                Source of Funding
              </label>
              <b-form-select
                v-model="source"
                id="input-role"
                style="margin-left: 15px; width: 250px"
                @input="$v.source.$touch()"
                @blur="$v.source.$touch()"
                :class="{
                  'is-invalid': $v.source.$error,
                  'is-valid': !$v.source.$error && $v.source.$dirty,
                }"
              >
                <b-form-select-option value="QEERI">QEERI</b-form-select-option>
                <b-form-select-option value="External"
                  >External</b-form-select-option
                >
                <b-form-select-option value="Both">Both</b-form-select-option>
              </b-form-select>
              <div
                class="invalid-feedback"
                style="font-size: x-large"
                v-if="$v.source.$error"
              >
                Select Source.
              </div>
            </b-col>
          </b-row>

          <b-row
            style="margin-top: 10px"
            v-if="source == 'External' || source == 'Both'"
          >
            <b-col>
              <label style="font-weight: bolder; color: darkred">
                Source Details
              </label>
              <b-form-textarea
                id="textarea"
                rows="3"
                v-model="source_details"
                @input="$v.source_details.$touch()"
                @blur="$v.source_details.$touch()"
                :class="{
                  'is-invalid': $v.source_details.$error,
                  'is-valid':
                    !$v.source_details.$error && $v.source_details.$dirty,
                }"
              ></b-form-textarea>
              <div
                class="invalid-feedback"
                style="font-size: x-large"
                v-if="$v.source_details.$error"
              >
                Specify Source details.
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
                <span class="oi oi-target"></span> List of Objectives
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
                  v-model="objective"
                  style="width: 1100px"
                  placeholder="Objective"
                ></b-form-input>
              </div>

              <button
                @click="addObjective()"
                type="button"
                class="btn btn-primary btn-sm"
                v-if="!is_submitted"
              >
                <i class="fa-solid fa-square-plus"></i> Add Objective
              </button>
            </div>

            <b-row>
              <table
                class="table table-bordered table-sm"
                style="margin-top: 10px; width: 60%"
              >
                <thead class="thead-dark">
                  <tr>
                    <th class="">S#</th>
                    <th class="text-no-wrap">Objective</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in objectiveModel" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.objective }}</td>
                    <td class="text-no-wrap">
                      <button
                        @click="deleteObjective(index, item)"
                        v-if="!is_submitted"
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

            <div v-if="isobjectiveDel">
              <b-modal
                v-model="isobjectiveDel"
                title="Delete Confirmation"
                ok-title="Delete"
                ok-variant="danger"
                @ok="getObjectiveConfirmation"
              >
                <p>Are you sure to delete following?</p>
                <pre>{{ objectiveData.objective }}</pre>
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
                <span class="oi oi-target"></span> List of Team Members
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
                  style="width: 400px"
                ></b-form-input>

                <label class="sr-only" for="inline-form-input-name">Role</label>
                <!-- <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="role"
                placeholder="Role"></b-form-input> -->

                <b-form-select
                  v-model="entity"
                  id="input-entity"
                  style="margin-right: 15px; width: 250px"
                >
                  <b-form-select-option value="">Entity</b-form-select-option>
                  <b-form-select-option value="QEERI"
                    >QEERI</b-form-select-option
                  >
                  <b-form-select-option value="CSE">CSE</b-form-select-option>
                </b-form-select>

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
                  <b-form-select-option value="Student"
                    >Student</b-form-select-option
                  >
                  <b-form-select-option value="Project Lead"
                    >Project Lead</b-form-select-option
                  >
                  <b-form-select-option value="Other"
                    >Other</b-form-select-option
                  >
                </b-form-select>

                <b-form-input
                  id="inline-form-input-other_role"
                  class="mb-2 mr-sm-2 mb-sm-0"
                  v-model="other_role"
                  placeholder="Other Role"
                  style="width: 250px"
                  v-if="role == 'Other'"
                ></b-form-input>
              </div>

              <button
                @click="addMember()"
                type="button"
                class="btn btn-primary btn-sm"
                v-if="!is_submitted"
              >
                <i class="fa-solid fa-square-plus"></i> Add Team Member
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
                    <th class="text-no-wrap">Name</th>
                    <th class="text-no-wrap">Entity</th>
                    <th class="text-no-wrap">Role</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in team_member" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.member }}</td>
                    <td>{{ item.entity }}</td>
                    <td>
                      <span v-if="item.role == 'Other'">{{
                        item.other_role
                      }}</span>
                      <span v-if="item.role !== 'Other'">{{ item.role }}</span>
                    </td>
                    <td class="text-no-wrap">
                      <button
                        @click="deleteMember(index, item)"
                        v-if="!is_submitted"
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

          <b-row style="margin-top: 10px">
            <b-col>
              <label style="font-weight: bolder; color: darkred">
                Activity Status
              </label>
              <div class="input-group">
                <b-form-textarea
                  id="textarea"
                  rows="4"
                  v-model="activity_status"
                  @input="$v.activity_status.$touch()"
                  @blur="$v.activity_status.$touch()"
                  :class="{
                    'is-invalid': $v.activity_status.$error,
                    'is-valid':
                      !$v.activity_status.$error && $v.activity_status.$dirty,
                  }"
                >
                </b-form-textarea>
                <div
                  class="invalid-feedback"
                  style="font-size: x-large"
                  v-if="$v.activity_status.$error"
                >
                  Please Describe.
                </div>
              </div>
            </b-col>
          </b-row>

          <b-row style="margin-top: 10px">
            <b-col>
              <label style="font-weight: bolder; color: darkred">
                Outcome
              </label>
              <div class="input-group">
                <b-form-textarea id="textarea" rows="4" v-model="outcome">
                </b-form-textarea>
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
                <span class="oi oi-target"></span> List of Published Papers in
                2023-2024
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <b-form-input
                  id="inline-form-c2"
                  class="mb-2 mr-sm-2 mb-sm-0"
                  v-model="pulication_title"
                  placeholder="Publication Title"
                  style="width: 1200px"
                ></b-form-input>

                <button
                  @click="addPublication()"
                  type="button"
                  class="btn btn-primary btn-sm"
                  v-if="!is_submitted"
                >
                  <i class="fa-solid fa-square-plus"></i> Add Publication
                </button>
              </div>
            </div>

            <b-row>
              <table
                class="table table-bordered table-sm"
                style="margin-top: 10px; width: 50%"
              >
                <thead class="thead-dark">
                  <tr>
                    <th class="">S#</th>
                    <th class="text-no-wrap">Publication Title</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in papers_published" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.pulication_title }}</td>
                    <td class="text-no-wrap">
                      <button
                        @click="deletePublication(index, item)"
                        v-if="!is_submitted"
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

            <div v-if="isPublicationDel">
              <b-modal
                v-model="isPublicationDel"
                title="Delete Confirmation"
                ok-title="Delete"
                ok-variant="danger"
                @ok="getPublicationConfirmation"
              >
                <p>Are you sure to delete following?</p>
                <pre>{{ publicationData.pulication_title }}</pre>
              </b-modal>
            </div>
          </b-card>

          <br />
        </div>

        <div v-if="collaboration_type.includes('Taught Classes')">
          <b-card
            bg-variant="light"
            border-variant="info"
            header-bg-variant="info"
            header-text-variant="white"
          >
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> List of Taught Classes in CSE
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <b-form-input
                  id="inline-form-c2"
                  class="mb-2 mr-sm-2 mb-sm-0"
                  v-model="course_name"
                  placeholder="Course Name"
                  style="width: 600px"
                ></b-form-input>

                <!-- <b-form-input
                id="inline-form-c1"
                class="mb-2 mr-sm-2 mb-sm-0"
                v-model="no_of_class"
                placeholder="No. Of Classes"
                style="width: 300px"
                type="number"
              ></b-form-input> -->

                <button
                  @click="addClaases()"
                  type="button"
                  class="btn btn-primary btn-sm"
                  v-if="!is_submitted"
                >
                  <i class="fa-solid fa-square-plus"></i> Add Taught Classes
                </button>
              </div>
            </div>

            <b-row>
              <table
                class="table table-bordered table-sm"
                style="margin-top: 10px; width: 50%"
              >
                <thead class="thead-dark">
                  <tr>
                    <th class="">S#</th>
                    <th class="text-no-wrap">Course Name</th>
                    <!-- <th class="text-no-wrap">No. Of Classes</th> -->
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in class_conducted" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.course_name }}</td>
                    <!-- <td>{{ item.no_of_class }}</td> -->
                    <td class="text-no-wrap">
                      <button
                        @click="deleteClass(index, item)"
                        v-if="!is_submitted"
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

            <!-- <div
              class="invalid-feedback"
              style="display: block; font-size: x-large"
              v-if="!$v.class_conducted.vClassConducted"
            >
              Atleast 1 Taught Classes details is mandatory.
            </div> -->

            <div v-if="isCCDel">
              <b-modal
                v-model="isCCDel"
                title="Delete Confirmation"
                ok-title="Delete"
                ok-variant="danger"
                @ok="getClassConfirmation"
              >
                <p>Are you sure to delete following?</p>
                <pre>{{ ccData.course_name }}</pre>
              </b-modal>
            </div>
          </b-card>

          <br />
        </div>

        <div v-if="collaboration_type.includes('Supervised Students')">
          <b-card
            bg-variant="light"
            border-variant="info"
            header-bg-variant="info"
            header-text-variant="white"
          >
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> List of Joint Supervised
                Students
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <b-form-input
                  id="inline-form-c2"
                  class="mb-2 mr-sm-2 mb-sm-0"
                  v-model="student_name"
                  placeholder="Student Name"
                  style="width: 600px"
                ></b-form-input>

                <b-form-select
                  v-model="student_course"
                  id="input-entity"
                  style="margin-right: 15px; width: 250px"
                >
                  <b-form-select-option value="">Program</b-form-select-option>
                  <b-form-select-option value="Master"
                    >Master</b-form-select-option
                  >
                  <b-form-select-option value="PHD">PHD</b-form-select-option>
                </b-form-select>

                <button
                  @click="addSupervised()"
                  type="button"
                  class="btn btn-primary btn-sm"
                  v-if="!is_submitted"
                >
                  <i class="fa-solid fa-square-plus"></i> Add Joint Supervised
                  Student
                </button>
              </div>
            </div>

            <b-row>
              <table
                class="table table-bordered table-sm"
                style="margin-top: 10px; width: 50%"
              >
                <thead class="thead-dark">
                  <tr>
                    <th class="">S#</th>
                    <th class="text-no-wrap">Student Name</th>
                    <th class="text-no-wrap">Program</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in student_supervised" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.student_name }}</td>
                    <td>{{ item.student_course }}</td>
                    <td class="text-no-wrap">
                      <button
                        @click="deleteSupervised(index, item)"
                        v-if="!is_submitted"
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

            <!-- <div
              class="invalid-feedback"
              style="display: block; font-size: x-large"
              v-if="!$v.student_supervised.vSupervisedStudents"
            >
              Atleast 1 Supervised Students details is mandatory.
            </div> -->

            <div v-if="isSupervisedDel">
              <b-modal
                v-model="isSupervisedDel"
                title="Delete Confirmation"
                ok-title="Delete"
                ok-variant="danger"
                @ok="getSupervisedConfirmation"
              >
                <p>Are you sure to delete following?</p>
                <pre>{{ supervisedData.student_name }}</pre>
              </b-modal>
            </div>
          </b-card>
        </div>

        <!-- <b-row style="margin-top: 15px">
          <b-col
            ><label class="mr-sm-2" for="inline-form-custom-select-pref"
              >Number of classes conducted in CSE :</label
            >
            <b-form-input
              id="inline-form-input-tc"
              class="mb-2 mr-sm-2 mb-sm-0"
              v-model="class_conducted"
            ></b-form-input>
          </b-col>
          <b-col
            ><label class="mr-sm-2" for="inline-form-custom-select-pref"
              >Number of students jointly supervised :</label
            >
            <b-form-input
              id="inline-form-input-ss"
              class="mb-2 mr-sm-2 mb-sm-0"
              v-model="student_supervised"
              type="number"
            ></b-form-input>
          </b-col>
        </b-row>

        <b-row style="margin-top: 15px">
          <b-col
            ><label class="mr-sm-2" for="inline-form-custom-select-pref"
              >Number of papers published in 2023-2024 :</label
            >
            <b-form-input
              id="inline-form-input-tc"
              class="mb-2 mr-sm-2 mb-sm-0"
              v-model="papers_published"
              style="width: 50%"
              type="number"
            ></b-form-input>
          </b-col>
        </b-row> -->

        <div
          v-if="collaboration_type.includes('Asset or Resource Coordination')"
        >
          <br />
          <b-card
            bg-variant="light"
            border-variant="info"
            header-bg-variant="info"
            header-text-variant="white"
          >
            <template #header>
              <h6 class="mb-0">
                <span class="oi oi-target"></span> List of Asset or Resource
                Coordination
              </h6>
            </template>

            <div class="row">
              <div class="form-inline">
                <b-form-input
                  id="inline-form-input-name"
                  class="mb-2 mr-sm-2 mb-sm-0"
                  v-model="asset_name"
                  placeholder="Asset Name"
                  style="width: 700px"
                ></b-form-input>

                <b-form-select
                  v-model="asset_owner"
                  id="input-assetowner"
                  style="margin-right: 15px; width: 350px"
                >
                  <b-form-select-option value=""
                    >Asset Owned By</b-form-select-option
                  >
                  <b-form-select-option value="QEERI"
                    >QEERI</b-form-select-option
                  >
                  <b-form-select-option value="CSE">CSE</b-form-select-option>
                </b-form-select>
              </div>

              <button
                @click="addAsset()"
                type="button"
                class="btn btn-primary btn-sm"
                v-if="!is_submitted"
              >
                <i class="fa-solid fa-square-plus"></i> Add Asset/Resource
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
                    <th class="text-no-wrap">Asset</th>
                    <th class="text-no-wrap">Owned By</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in assetModel" :key="index">
                    <td class="text-muted">{{ index + 1 }}</td>
                    <td>{{ item.asset_name }}</td>
                    <td>{{ item.asset_owner }}</td>
                    <td class="text-no-wrap">
                      <button
                        @click="deleteAsset(index, item)"
                        v-if="!is_submitted"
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

            <!-- <div
              class="invalid-feedback"
              style="display: block; font-size: x-large"
              v-if="!$v.assetModel.vAsset"
            >
              Atleast 1 Asset or Resource Coordination details is mandatory.
            </div> -->

            <div v-if="isAssetDel">
              <b-modal
                v-model="isAssetDel"
                title="Delete Confirmation"
                ok-title="Delete"
                ok-variant="danger"
                @ok="getMemberConfirmation"
              >
                <p>Are you sure to delete following?</p>
                <pre>{{ assetData.asset_name }}</pre>
              </b-modal>
            </div>
          </b-card>
        </div>

        <hr />

        <div
          class="invalid-feedback"
          style="display: block; font-size: 18px; font-weight: bold"
          v-if="$v.$error"
        >
          Make sure all mandatory fields are updated.
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: center">
          <button
            class="btn btn-warning"
            @click="draft()"
            style="margin-bottom: 10px"
            type="button"
            v-if="!is_submitted"
          >
            Save as draft
            <span class="oi oi-data-transfer-download"></span>
          </button>

          <button
            class="btn btn-primary"
            @click="submission()"
            style="margin-bottom: 10px; margin-left: 5px"
            type="button"
            v-if="!is_submitted"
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
      </b-overlay>
    </b-container>
  </div>
</template>
<style>
.custom-select {
  transition: none;
  border: 1px solid black !important;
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
  border: 1px solid black !important;
  border-radius: 0.25rem;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.form-control.is-invalid {
  border-color: #dc3545 !important;
}

.form-control.is-valid {
  border-color: #28a745 !important;
}
</style>
<script>
import { required, requiredIf } from "vuelidate/lib/validators";

import dataAccess from "@/data_access/ClusterBLL";

// maximum file size allowed (in bytes)
const MAX_FILE_SIZE = 5242880;
const MAX_FILE_SIZE_TITLE = "5MB";

function vClassConducted(value) {
  if (this.collaboration_type.includes("Taught Classes")) {
    if (!_.isArray(this.class_conducted) || this.class_conducted.length === 0) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function vSupervisedStudents(value) {
  if (this.collaboration_type.includes("Supervised Students")) {
    if (
      !_.isArray(this.student_supervised) ||
      this.student_supervised.length === 0
    ) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

function vAsset(value) {
  if (this.collaboration_type.includes("Asset or Resource Coordination")) {
    if (!_.isArray(this.assetModel) || this.assetModel.length === 0) {
      return false;
    } else {
      return true;
    }
  } else {
    return true;
  }
}

export default {
  data() {
    return {
      is_submitted: false,
      show: false,
      requestId: 0,
      collaboration_type: [],
      center: "",
      project: "",
      collaboration_options: [
        { text: "Project", value: "Project" },
        { text: "Taught Classes", value: "Taught Classes" },
        { text: "Supervised Students", value: "Supervised Students" },
        {
          text: "Asset or Resource Coordination",
          value: "Asset or Resource Coordination",
        },
      ],
      center_options: [
        { text: "Energy", value: "Energy" },
        { text: "Water", value: "Water" },
        {
          text: "Environment and Sustainability",
          value: "Environment and Sustainability",
        },
        { text: "Corrosion", value: "Corrosion" },
        {
          text: "Natural and Environmental Hazards Observatory (NEHO)",
          value: "Natural and Environmental Hazards Observatory (NEHO)",
        },
      ],
      activity_status: "",
      outcome: "",
      source: "",
      source_details: "",

      class_conducted: [],
      course_name: "",
      no_of_class: null,
      isCCDel: false,
      ccData: null,
      ccIndex: null,

      student_supervised: [],
      student_name: "",
      student_course: "",
      isSupervisedDel: false,
      supervisedData: null,
      supervisedIndex: null,

      papers_published: [],
      pulication_title: "",
      isPublicationDel: false,
      publicationData: null,
      publicationIndex: null,

      objectiveModel: [],
      objective: "",
      isobjectiveDel: false,
      objectiveData: null,
      objectiveIndex: null,

      team_member: [],
      member: "",
      role: "",
      other_role: "",
      entity: "",
      isMemberDel: false,
      memberData: null,
      memberIndex: null,

      assetModel: [],
      asset_name: "",
      asset_owner: "",
      isAssetDel: false,
      assetData: null,
      assetIndex: null,

      isFileError: false,
      files: [],
      existFile: [],
      confirmDeleteAttach: false,
      deleteItem: {},
    };
  },
  validations: {
    collaboration_type: {
      required,
    },
    center: {
      required,
    },
    project: {
      required: requiredIf(function (vm) {
        return vm.collaboration_type.includes("Project");
      }),
    },
    source: {
      required: requiredIf(function (vm) {
        return vm.collaboration_type.includes("Project");
      }),
    },
    activity_status: {
      required: requiredIf(function (vm) {
        return vm.collaboration_type.includes("Project");
      }),
    },
    source_details: {
      required: requiredIf(function (vm) {
        return vm.source == "External" || vm.source == "Both";
      }),
    },
    class_conducted: { vClassConducted },
    student_supervised: { vSupervisedStudents },
    assetModel: { vAsset },
  },
  methods: {
    addObjective() {
      if (this.objective) {
        var objective = {
          objective: this.objective,
        };

        this.objectiveModel.push(objective);

        this.objective = "";
      }
    },
    deleteObjective(index, data) {
      this.isobjectiveDel = true;
      this.objectiveData = data;
      this.objectiveIndex = index;
    },
    getObjectiveConfirmation() {
      this.objectiveModel.splice([this.objectiveIndex], 1);
      this.isobjectiveDel = false;
      this.objectiveData = null;
      this.objectiveIndex = null;
    },
    addMember() {
      if (this.member) {
        var member = {
          member: this.member,
          entity: this.entity,
          role: this.role,
          other_role: this.other_role,
        };

        this.team_member.push(member);

        this.member = "";
        this.role = "";
        this.other_role = "";
        this.entity = "";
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
    addAsset() {
      if (this.asset_name) {
        var asset = {
          asset_name: this.asset_name,
          asset_owner: this.asset_owner,
        };

        this.assetModel.push(asset);

        this.asset_name = "";
        this.asset_owner = "";
      }
    },
    deleteAsset(index, data) {
      this.isAssetDel = true;
      this.assetData = data;
      this.assetIndex = index;
    },
    getAssetConfirmation() {
      this.assetModel.splice([this.assetIndex], 1);
      this.isAssetDel = false;
      this.assetData = null;
      this.assetIndex = null;
    },
    addClaases() {
      if (this.course_name) {
        var classes = {
          course_name: this.course_name,
          no_of_class: this.no_of_class,
        };

        this.class_conducted.push(classes);

        this.course_name = "";
        this.no_of_class = null;
      }
    },
    deleteClass(index, data) {
      this.isCCDel = true;
      this.ccData = data;
      this.ccIndex = index;
    },
    getClassConfirmation() {
      this.class_conducted.splice([this.ccIndex], 1);
      this.isCCDel = false;
      this.ccData = null;
      this.ccIndex = null;
    },
    addSupervised() {
      if (this.student_name) {
        var supervised = {
          student_name: this.student_name,
          student_course: this.student_course,
        };

        this.student_supervised.push(supervised);

        this.student_name = "";
        this.student_course = null;
      }
    },
    deleteSupervised(index, data) {
      this.isSupervisedDel = true;
      this.supervisedData = data;
      this.supervisedIndex = index;
    },
    getSupervisedConfirmation() {
      this.student_supervised.splice([this.supervisedIndex], 1);
      this.isSupervisedDel = false;
      this.supervisedData = null;
      this.supervisedIndex = null;
    },
    addPublication() {
      if (this.pulication_title) {
        var publication = {
          pulication_title: this.pulication_title,
        };

        this.papers_published.push(publication);

        this.pulication_title = "";
      }
    },
    deletePublication(index, data) {
      this.isPublicationDel = true;
      this.publicationData = data;
      this.publicationIndex = index;
    },
    getPublicationConfirmation() {
      this.papers_published.splice([this.publicationIndex], 1);
      this.isPublicationDel = false;
      this.publicationData = null;
      this.publicationIndex = null;
    },
    async _savePending() {
      for (const item of this.files) {
        await dataAccess.saveAttachment(this.requestId, item);
      }
    },
    draft() {
      this.show = true;

      if (!this.collaboration_type.includes("Project")) {
        this.project = "";
        this.activity_status = "";
        this.outcome = "";
        this.source = "";
        this.source_details = "";

        this.objectiveModel = [];
        this.team_member = [];
        this.papers_published = [];
      }

      if (!this.collaboration_type.includes("Taught Classes")) {
        this.class_conducted = [];
      }

      if (!this.collaboration_type.includes("Supervised Students")) {
        this.student_supervised = [];
      }

      if (!this.collaboration_type.includes("Asset or Resource Coordination")) {
        this.assetModel = [];
      }

      dataAccess
        .createUpdateCluster(
          this.requestId,
          "No",
          this.center,
          this.project,
          this.activity_status,
          this.outcome,
          this.source,
          this.source_details,
          JSON.stringify(this.class_conducted),
          JSON.stringify(this.student_supervised),
          JSON.stringify(this.papers_published),
          JSON.stringify(this.objectiveModel),
          JSON.stringify(this.team_member),
          JSON.stringify(this.assetModel),
          JSON.stringify(this.collaboration_type)
        )
        .then((response) => {
          if (response.status === 201) {
            this.requestId = response.data.d.Id;
          }

          return this._savePending();
        })
        .then((success) => {
          return dataAccess.getRequestFiles(this.requestId);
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

        if (!this.collaboration_type.includes("Project")) {
          this.project = "";
          this.activity_status = "";
          this.outcome = "";
          this.source = "";
          this.source_details = "";

          this.objectiveModel = [];
          this.team_member = [];
          this.papers_published = [];
        }

        if (!this.collaboration_type.includes("Taught Classes")) {
          this.class_conducted = [];
        }

        if (!this.collaboration_type.includes("Supervised Students")) {
          this.student_supervised = [];
        }

        if (
          !this.collaboration_type.includes("Asset or Resource Coordination")
        ) {
          this.assetModel = [];
        }


        dataAccess
          .createUpdateCluster(
            this.requestId,
            "Yes",
            this.center,
            this.project,
            this.activity_status,
            this.outcome,
            this.source,
            this.source_details,
            JSON.stringify(this.class_conducted),
            JSON.stringify(this.student_supervised),
            JSON.stringify(this.papers_published),
            JSON.stringify(this.objectiveModel),
            JSON.stringify(this.team_member),
            JSON.stringify(this.assetModel),
            JSON.stringify(this.collaboration_type)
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
        .deleteAttachment(this.requestId, item.FileName)
        .then((sampleContent) => {
          return dataAccess.getRequestFiles(this.requestId);
        })
        .then((fileData) => {
          this.existFile = fileData.data.d.results;

          this.show = false;
        });
    },
    updateRadioSettings(e, your_value) {},
  },
  mounted() {
    LoadForm(this);
  },
};

function LoadForm(v) {
  v.show = true;

  if (v.$route.params.id) {
    v.requestId = parseInt(v.$route.params.id);

    dataAccess
      .getClusterCSEByID(v.requestId)
      .then((response) => {
        v.collaboration_type = JSON.parse(response[0].collaboration_type);

        v.center = response[0].center;

        v.project = response[0].project;

        v.activity_status = response[0].activity_status;

        v.outcome = response[0].outcome;

        v.source = response[0].source;

        v.source_details = response[0].source_details;

        v.class_conducted = JSON.parse(response[0].class_conducted);

        v.student_supervised = JSON.parse(response[0].student_supervised);

        v.papers_published = JSON.parse(response[0].papers_published);

        v.objectiveModel = JSON.parse(response[0].objectives);

        v.team_member = JSON.parse(response[0].team_member);

        v.assetModel = JSON.parse(response[0].assets);

        return dataAccess.getRequestFiles(v.requestId);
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