<template>
  <div>
    <b-container fluid>
      <b-overlay :show="show" rounded="sm">
        <div class="mb-2">
          <b-row class="border-bottom bg-light p-2">
            <b-col cols="11">
              <h3 style="margin-top: 0px; margin-left: 0px">
                <i class="fa-solid fa-magnifying-glass-chart"></i> Lab Project
                Form
              </h3>
            </b-col>
            <b-col><button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                title="Back">
                <i class="fa-solid fa-circle-arrow-left"></i> Back
              </button></b-col>
          </b-row>
          <hr />

          <b-alert v-if="is_submitted && approval_status == 'Pending'" show variant="danger">Lab Project is Submitted
            for
            approval !!!</b-alert>

          <b-alert v-if="is_submitted && approval_status == 'Approved'" show variant="success">Lab Project
            Approved</b-alert>


          <LabFormDetails :RequestId="requestId" v-if="is_submitted" />

          <div v-if="!is_submitted">
            <b-row>
              <b-form-group id="input-group-5" label="QEERI Lab Name  :" label-for="input-5"
                style="margin-left: 13px; width: 500px">
                <!-- <b-form-select
                v-model="lab"
                @input="$v.lab.$touch()"
                @blur="$v.lab.$touch()"
                :class="{
                  'form-control  is-invalid': $v.lab.$error,
                  'form-control  is-valid': !$v.lab.$error && $v.lab.$dirty,
                }"
              >
                <b-form-select-option value="">QEERI Lab</b-form-select-option>
                <b-form-select-option-group label="Advanced Materials Labs">
                  <b-form-select-option value="Material Fabrication Lab"
                    >Material Fabrication Lab</b-form-select-option
                  >
                  <b-form-select-option value="Lithography Lab"
                    >Lithography Lab</b-form-select-option
                  >
                  <b-form-select-option value="Synthesis Lab"
                    >Synthesis Lab</b-form-select-option
                  >
                  <b-form-select-option value="Metallography Lab"
                    >Metallography Lab</b-form-select-option
                  >
                  <b-form-select-option value="Electrochemical Lab"
                    >Electrochemical Lab</b-form-select-option
                  >
                  <b-form-select-option value="Solid State Electrochemistry Lab"
                    >Solid State Electrochemistry Lab</b-form-select-option
                  >
                  <b-form-select-option value="Atmospheric Corrosion Testbed"
                    >Atmospheric Corrosion Testbed</b-form-select-option
                  >
                </b-form-select-option-group>
                <b-form-select-option-group label="Catalysis and Process Labs">
                  <b-form-select-option value="Polymer Lab"
                    >Polymer Lab</b-form-select-option
                  >
                  <b-form-select-option value="Gas Sorption Lab"
                    >Gas Sorption Lab</b-form-select-option
                  >
                  <b-form-select-option value="Catalysis Lab"
                    >Catalysis Lab</b-form-select-option
                  >
                </b-form-select-option-group>
                <b-form-select-option-group
                  label="Environmental Chemistry and Microbiology Labs"
                >
                  <b-form-select-option value="Environmental Chemistry Lab"
                    >Environmental Chemistry Lab</b-form-select-option
                  >
                  <b-form-select-option
                    value="Environmental Microbiology and Bioprocess Lab"
                    >Environmental Microbiology and Bioprocess
                    Lab</b-form-select-option
                  >
                  <b-form-select-option value="Environmental Radioactivity Lab"
                    >Environmental Radioactivity Lab</b-form-select-option
                  >
                </b-form-select-option-group>
                <b-form-select-option-group label="Water Labs">
                  <b-form-select-option value="Water Processing Lab"
                    >Water Processing Lab</b-form-select-option
                  >
                  <b-form-select-option value="Membrane Lab"
                    >Membrane Lab</b-form-select-option
                  >
                  <b-form-select-option value="Desalination Pilot / LFC"
                    >Desalination Pilot / LFC</b-form-select-option
                  >
                  <b-form-select-option
                    value="Advanced Oxidation Pilot (Micro Farm) – Testbed"
                    >Advanced Oxidation Pilot (Micro Farm) –
                    Testbed</b-form-select-option
                  >
                  <b-form-select-option value="Advanced Oxidation Pilot Testbed"
                    >Advanced Oxidation Pilot Testbed</b-form-select-option
                  >
                </b-form-select-option-group>
                <b-form-select-option-group label="Sustainable Systems Labs">
                  <b-form-select-option value="Solar Technology Lab"
                    >Solar Technology Lab</b-form-select-option
                  >
                  <b-form-select-option value="Power Electronics Lab"
                    >Power Electronics Lab</b-form-select-option
                  >
                  <b-form-select-option value="Micro-Grid Test bed"
                    >Micro-Grid Test bed</b-form-select-option
                  >
                  <b-form-select-option value="HVAC Testbed"
                    >HVAC Testbed</b-form-select-option
                  >
                  <b-form-select-option value="H2 Testbed"
                    >H2 Testbed</b-form-select-option
                  >
                  <b-form-select-option value="Heat harvesting Testbed"
                    >Heat harvesting Testbed</b-form-select-option
                  >
                  <b-form-select-option value="EWF Nexus Portal"
                    >EWF Nexus Portal</b-form-select-option
                  >
                  <b-form-select-option value="Smart House"
                    >Smart House</b-form-select-option
                  >
                </b-form-select-option-group>
                <b-form-select-option-group label="Environmental Sensing Lab">
                  <b-form-select-option value="Solar radiation network"
                    >Solar radiation network</b-form-select-option
                  >
                  <b-form-select-option value="Air quality network"
                    >Air quality network</b-form-select-option
                  >
                  <b-form-select-option value="Environmental Atlas"
                    >Environmental Atlas</b-form-select-option
                  >
                  <b-form-select-option value="Indoor sensing test bed"
                    >Indoor sensing test bed</b-form-select-option
                  >
                  <b-form-select-option value="Calibration Lab"
                    >Calibration Lab</b-form-select-option
                  >
                </b-form-select-option-group>
                <b-form-select-option-group label="Common Labs">
                  <b-form-select-option value="Dark Room"
                    >Dark Room</b-form-select-option
                  >
                  <b-form-select-option value="Preparation Lab"
                    >Preparation Lab</b-form-select-option
                  >
                  <b-form-select-option value="Furnace Room"
                    >Furnace Room</b-form-select-option
                  >
                  <b-form-select-option value="Cold Room"
                    >Cold Room</b-form-select-option
                  >
                  <b-form-select-option value="Tool Box Area"
                    >Tool Box Area</b-form-select-option
                  >
                </b-form-select-option-group>
              </b-form-select> -->


                <b-form-select v-model="lab" @input="$v.lab.$touch()" @blur="$v.lab.$touch()" :class="{
                  'form-control  is-invalid': $v.lab.$error,
                  'form-control  is-valid': !$v.lab.$error && $v.lab.$dirty,
                }">
                  <b-form-select-option-group v-for="group in groupedOptions" :label="group.label" :key="group.label">
                    <b-form-select-option v-for="item in group.options" :key="item.value" :value="item.value">
                      {{ item.text }}
                    </b-form-select-option>
                  </b-form-select-option-group>
                </b-form-select>
                <div class="invalid-feedback" v-if="$v.lab.$error">
                  Select Lab
                </div>
              </b-form-group>


              <!-- <b-form-group
              id="input-group-4"
              label="Thematic Area :"
              label-for="input-4"
              style="margin-left: 13px; width: 400px"
            >
              <div
                style="width: 100%; height: 55px"
                :class="{
                  'form-control is-invalid': $v.thematic_area.$error,
                  'form-control is-valid':
                    !$v.thematic_area.$error && $v.thematic_area.$dirty,
                }"
              >
                <v-select
                  label="theme"
                  :options="lab_options"
                  v-model="thematic_area"
                  @input="$v.thematic_area.$touch()"
                  @blur="$v.thematic_area.$touch()"
                  placeholder="Search & Choose"
                ></v-select>
              </div>
            </b-form-group> -->
              <b-form-group id="input-group-4" label="Project Work Type :" label-for="input-4"
                style="margin-left: 13px; width: 400px">
                <b-form-radio-group :options="work_types" v-model="work_type" name="radio-inline"
                  button-variant="outline-info" size="lg" buttons @change="changePWT">
                </b-form-radio-group>
              </b-form-group>
            </b-row>

            <b-form-group id="input-group-2" label="Project Title :" label-for="input-2">
              <b-form-input class="form-control" v-model="project_title" placeholder="Project Title"
                @input="$v.project_title.$touch()" @blur="$v.project_title.$touch()" :class="{
                  'is-invalid': $v.project_title.$error,
                  'is-valid': !$v.project_title.$error && $v.project_title.$dirty,
                }"></b-form-input>

              <div class="invalid-feedback" v-if="$v.project_title.$error">
                Enter Project Title.
              </div>
            </b-form-group>

            <div v-if="work_type == 'Service'">
              <h4 class="border-bottom bg-light p-2">Service Project Details</h4>

              <div class="row" style="margin-top: 30px">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <b-form-group id="input-group-5" label="Is this service associated with a research project?"
                    label-for="input-5" style="margin-left: 13px; width: 500px">
                  </b-form-group>
                  <b-form-radio-group id="radio-group-2" v-model="service_associated" name="radio-sub-component"
                    @input="$v.service_associated.$touch()" @blur="$v.service_associated.$touch()" :class="{
                      'form-control  is-invalid': $v.service_associated.$error,
                      'form-control  is-valid':
                        !$v.service_associated.$error &&
                        $v.service_associated.$dirty,
                    }">
                    <b-form-radio value="Yes">Yes</b-form-radio>
                    <b-form-radio value="No">No</b-form-radio>
                  </b-form-radio-group>

                  <div class="invalid-feedback" v-if="$v.service_associated.$error" style="margin-left: 13px">
                    Choose Service Association
                  </div>
                </div>
              </div>
              <br />

              <b-row v-if="service_associated == 'Yes'">
                <b-form-group id="input-group-4" label="Associated Research project :" label-for="input-4"
                  style="margin-left: 13px; width: 90%">
                  <div style="width: 100%; height: 60px" :class="{
                    'form-control is-invalid': $v.associated_project.$error,
                    'form-control is-valid':
                      !$v.associated_project.$error &&
                      $v.associated_project.$dirty,
                  }">
                    <v-select label="project_title" :options="project_list" v-model="associated_project"
                      placeholder="Search & Choose Associated Research Project" @input="$v.associated_project.$touch()"
                      @blur="$v.associated_project.$touch()"></v-select>
                  </div>
                  <div class="invalid-feedback" v-if="$v.associated_project.$error">
                    Select Research Project.
                  </div>
                </b-form-group>
              </b-row>

              <!-- <div v-if="service_associated == 'No'">
                <h5>Attach Business Case</h5>

                <b-alert v-if="isFileError" show dismissible>
                  <b style="color: red">{{ fileerrormsg }}</b>
                </b-alert>

                <b-form-file id="file-default" ref="file-input" @change="onFileSelection"
                  style="width: 50%"></b-form-file>
                <br />

                <b-list-group style="width: 50%; margin-top: 5px">
                  <b-list-group-item class="list-group-item bg-dark text-white p-2"
                    v-if="existFile.length > 0 || files.length > 0">Files</b-list-group-item>

                  <b-list-group-item variant="light" v-for="(f, index) in existFile" :key="index">
                    <i class="fa-solid fa-link"></i>
                    <a target="_blank" :href="'https://hbkuedu.sharepoint.com' + f.ServerRelativeUrl
                      ">
                      {{ f.FileName }}
                    </a>

                    <button @click="deleteAttachment(f)" class="btn btn-sm btn-secondary ml-2" v-if="!is_submitted">
                      <i class="fa-solid fa-rectangle-xmark"></i>
                    </button>
                  </b-list-group-item>
                </b-list-group>

                <b-list-group style="width: 50%; margin-top: 5px">
                  <b-list-group-item variant="light" v-for="(f, file) in files" :key="file">
                    <i class="fa-solid fa-link"></i>
                    <span>
                      {{ f.name }}
                    </span>

                    <button @click="removeFile(file)" class="btn btn-sm btn-secondary ml-2">
                      <i class="fa-solid fa-rectangle-xmark"></i>
                    </button>
                  </b-list-group-item>
                </b-list-group>

               
                <div v-if="confirmDeleteAttach">
                  <b-modal v-model="confirmDeleteAttach" title="Save Confirmation" ok-title="Confirm"
                    ok-variant="success" @cancel="confirmDeleteAttach == false" @ok="confirmAttachDelete(deleteItem)">
                    <p>Are you sure to delete selected attachment?</p>
                  </b-modal>
                </div>
               
              </div> -->

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Service Description
                  </h6>
                </template>

                <div class="row">
                  <b-form-textarea id="textarea" rows="3" v-model="wt_description" placeholder="Describe the service"
                    @input="$v.wt_description.$touch()" @blur="$v.wt_description.$touch()" :class="{
                      'is-invalid': $v.wt_description.$error,
                      'is-valid':
                        !$v.wt_description.$error && $v.wt_description.$dirty,
                    }"></b-form-textarea>
                  <div class="invalid-feedback" v-if="!$v.wt_description.required">
                    Please Describe.
                  </div>
                </div>
              </b-card>

              <b-row>
                <b-form-group id="input-group-39" label="Service Start Date :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <datepicker class="form-control" v-model="wt_start_dt" placeholder="Service Start"
                    style="border: 1px solid black; margin-right: 5px"></datepicker>
                </b-form-group>
                <b-form-group id="input-group-36" label="Service Completion Date :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <datepicker class="form-control" v-model="wt_end_dt" placeholder="Service Completion"
                    style="border: 1px solid black; margin-right: 5px">
                  </datepicker>
                </b-form-group>
                <b-form-group id="input-group-3" label="Priority Level :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <b-form-select v-model="priority_level" id="input-priority">
                    <b-form-select-option value="">Priority Level</b-form-select-option>
                    <b-form-select-option value="High">High</b-form-select-option>
                    <b-form-select-option value="Medium">Medium</b-form-select-option>
                    <b-form-select-option value="Low">Low</b-form-select-option>
                  </b-form-select>
                </b-form-group>
              </b-row>

              <b-row style="margin-top: 10px">
                <b-col>
                  <label style="font-weight: bolder; color: darkred">
                    Client Company Name
                  </label>
                  <div class="input-group">
                    <b-form-input class="form-control" v-model="client_company"></b-form-input>
                  </div>
                </b-col>

                <b-col>
                  <label style="font-weight: bolder; color: darkred">
                    Client Contact Person Name
                  </label>
                  <div class="input-group">
                    <b-form-input class="form-control" v-model="client_contact"></b-form-input>
                  </div>
                </b-col>

                <b-col>
                  <label style="font-weight: bolder; color: darkred">
                    Client Email
                  </label>
                  <div class="input-group">
                    <b-form-input class="form-control" v-model="client_email"></b-form-input>
                  </div>
                </b-col>
              </b-row>

              <b-row style="margin-top: 10px">
                <b-col md="4">
                  <label style="font-weight: bolder; color: darkred">
                    Revenue Amount (if applicable)
                  </label>
                  <div class="input-group">
                    <b-form-input class="form-control" v-model="revenue_amt" type="number"></b-form-input>
                  </div>
                </b-col>

                <!-- <b-col>
                <label style="font-weight: bolder; color: darkred">
                  Service Focal Point Name
                </label>
                <div class="input-group">
                  <b-form-input
                    class="form-control"
                    v-model="service_focalpoint"
                  ></b-form-input>
                </div>
              </b-col> -->

                <b-col md="4">
                  <label style="font-weight: bolder; color: darkred">
                    Test Location Area
                  </label>
                  <div class="input-group">
                    <!-- <b-form-input
                    class="form-control"
                    v-model="test_area"
                  ></b-form-input> -->

                    <v-select label="lab" :options="lab_list" v-model="test_area" placeholder="Search & Choose"
                      style="width: 100%"></v-select>
                  </div>
                </b-col>
              </b-row>

              <div>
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
                        style="width:400px; margin-right: 15px; " v-model="member"></v-select>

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

                    <button @click="addMember()" type="button" class="btn btn-primary btn-sm"
                      v-if="teamShowForm == 'New'">
                      <i class="fa-solid fa-square-plus"></i> Add Team Member
                    </button>
                    <button @click="updateTeam()" type="button" class="btn btn-info btn-sm"
                      v-if="teamShowForm == 'Edit'">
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
                          <th class="text-no-wrap">Role</th>
                          <th class="text-no-wrap">Time Allocation</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(item, index) in team_member" :key="index">
                          <td class="text-muted">{{ index + 1 }}</td>
                          <td>{{ item.member.Title }}</td>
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
              </div>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Lab Equipment
                  </h6>
                </template>

                <div class="row">
                  <div class="form-inline">
                    <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="le_name"
                      style="width: 500px" placeholder="Equipment"></b-form-input>

                    <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="no_of"
                      style="width: 300px" type="number" placeholder="Number of days(Equipment Use)"></b-form-input>

                    <v-select label="lab" :options="lab_list" v-model="le_lab" placeholder="Search & Choose Lab"
                      style="width: 400px"></v-select>
                  </div>

                  <button @click="addLE()" type="button" class="btn btn-primary btn-sm" style="margin-left: 5px"
                    v-if="leShowForm == 'New'">
                    <i class="fa-solid fa-square-plus"></i> Add Equipment
                  </button>

                  <button @click="updateLE()" type="button" class="btn btn-info btn-sm" v-if="leShowForm == 'Edit'"
                    style="margin-left: 5px">
                    <i class="fa-solid fa-circle-check"></i> Update
                  </button>

                  <button @click="cancelLE()" type="button" style="margin-left: 5px" class="btn btn-danger btn-sm"
                    v-if="leShowForm == 'Edit'">
                    <i class="fa-solid fa-rectangle-xmark"></i> Cancel
                  </button>
                </div>

                <b-row>
                  <table class="table table-bordered table-sm" style="margin-top: 10px; width: 50%">
                    <thead class="thead-dark">
                      <tr>
                        <th class="">S#</th>
                        <th class="text-no-wrap">Equipment</th>
                        <th class="text-no-wrap">No. Of Days</th>
                        <th class="text-no-wrap">Lab</th>
                        <th class="text-no-wrap">Lab Location</th>
                        <th class="text-no-wrap">Focalpoint</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(item, index) in equipment_list" :key="index">
                        <td class="text-muted">{{ index + 1 }}</td>
                        <td>{{ item.le_name }}</td>
                        <td>{{ item.no_of }}</td>
                        <td>{{ item.le_lab.lab }}</td>
                        <td>{{ item.le_lab.location }}</td>
                        <td>{{ item.le_lab.focalpoint }}</td>
                        <td class="text-no-wrap">
                          <button @click="showLEEdit(index, item)" class="btn btn-outline-secondary btn-sm mr-1"
                            title="Edit" v-if="leShowForm == 'New'">
                            <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                          </button>

                          <button @click="deleteLE(index, item)" v-if="leShowForm == 'New'"
                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                            <i class="fa-solid fa-trash-can"></i>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </b-row>

                <div v-if="isLEDel">
                  <b-modal v-model="isLEDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                    @ok="getLEConfirmation">
                    <p>Are you sure to delete following?</p>
                    <pre v-if="leData">{{ leData.le_name }}</pre>
                  </b-modal>
                </div>
              </b-card>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Key Deliverables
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

                    <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                      v-model="deliverable_type_oth" style="width: 250px" placeholder="Specify Other"
                      v-if="deliverable_type == 'Other'"></b-form-input>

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

                <div v-if="isDeliverableDel">
                  <b-modal v-model="isDeliverableDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                    @ok="getDeliverableConfirmation">
                    <p>Are you sure to delete following?</p>
                    <pre>{{ deliverableData.deliverable_name }}</pre>
                  </b-modal>
                </div>
              </b-card>

              <!-- <b-row style="margin-top: 10px">
              <b-col>
                <label style="font-weight: bolder; color: darkred">
                  Test Equipment
                </label>
                <div class="input-group">
                  <b-form-textarea
                    id="textarea"
                    rows="3"
                    v-model="test_equipment"
                  >
                  </b-form-textarea>
                </div>
              </b-col>
            </b-row> -->

              <b-row style="margin-top: 10px">
                <b-col>
                  <label style="font-weight: bolder; color: darkred">
                    Resources Needed
                  </label>
                  <div class="input-group">
                    <b-form-textarea id="textarea" rows="3" v-model="resources_needed">
                    </b-form-textarea>
                  </div>
                </b-col>
              </b-row>
            </div>

            <div v-if="work_type == 'Engineering'">
              <h4 class="border-bottom bg-light p-2">Engineering Details</h4>

              <div class="row" style="margin-top: 30px">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <b-form-group id="input-group-5" label="Is this work linked to a research project?"
                    label-for="input-5" style="margin-left: 13px; width: 500px">
                  </b-form-group>
                  <b-form-radio-group id="radio-group-2" v-model="service_associated" name="radio-sub-component"
                    @input="$v.service_associated.$touch()" @blur="$v.service_associated.$touch()" :class="{
                      'form-control  is-invalid': $v.service_associated.$error,
                      'form-control  is-valid':
                        !$v.service_associated.$error &&
                        $v.service_associated.$dirty,
                    }">
                    <b-form-radio value="Yes">Yes</b-form-radio>
                    <b-form-radio value="No">No</b-form-radio>
                  </b-form-radio-group>

                  <div class="invalid-feedback" v-if="$v.service_associated.$error" style="margin-left: 13px">
                    Choose one option
                  </div>
                </div>
              </div>
              <br />

              <b-row v-if="service_associated == 'Yes'">
                <b-form-group id="input-group-4" label="Associated Research project :" label-for="input-4"
                  style="margin-left: 13px; width: 90%">
                  <div style="width: 100%; height: 60px" :class="{
                    'form-control is-invalid': $v.associated_project.$error,
                    'form-control is-valid':
                      !$v.associated_project.$error &&
                      $v.associated_project.$dirty,
                  }">
                    <v-select label="project_title" :options="project_list" v-model="associated_project"
                      placeholder="Search & Choose Associated Research Project" @input="$v.associated_project.$touch()"
                      @blur="$v.associated_project.$touch()"></v-select>
                  </div>
                  <div class="invalid-feedback" v-if="$v.associated_project.$error">
                    Select Research Project.
                  </div>
                </b-form-group>
              </b-row>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Engineering Task
                    Description
                  </h6>
                </template>

                <div class="row">
                  <b-form-textarea id="textarea" rows="3" v-model="wt_description"
                    placeholder="Describe Engineering Task" @input="$v.wt_description.$touch()"
                    @blur="$v.wt_description.$touch()" :class="{
                      'is-invalid': $v.wt_description.$error,
                      'is-valid':
                        !$v.wt_description.$error && $v.wt_description.$dirty,
                    }"></b-form-textarea>
                  <div class="invalid-feedback" v-if="!$v.wt_description.required">
                    Please Describe.
                  </div>
                </div>
              </b-card>

              <b-row>
                <b-form-group id="input-group-39" label="Engineering Start Date :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <datepicker class="form-control" v-model="wt_start_dt" placeholder="Engineering Start"
                    style="border: 1px solid black; margin-right: 5px"></datepicker>
                </b-form-group>
                <b-form-group id="input-group-36" label="Engineering Completion Date :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <datepicker class="form-control" v-model="wt_end_dt" placeholder="Engineering Completion"
                    style="border: 1px solid black; margin-right: 5px">
                  </datepicker>
                </b-form-group>
                <b-form-group id="input-group-36" label="Estimated Total Budget  :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <b-form-input class="form-control" v-model="est_total_budget"></b-form-input>
                </b-form-group>
              </b-row>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Engineering Requirements
                  </h6>
                </template>

                <div class="row">
                  <b-form-textarea id="textarea" rows="3" v-model="eng_requirements"
                    placeholder="Engineering Requirements Details"></b-form-textarea>
                </div>
              </b-card>
            </div>

            <div v-if="work_type == 'Monitoring'">
              <h4 class="border-bottom bg-light p-2">Monitoring Details</h4>

              <div class="row" style="margin-top: 30px">
                <div class="form-inline" style="width: 100%; align-items: flex-start">
                  <b-form-group id="input-group-5" label="Is this work linked to a research project?"
                    label-for="input-5" style="margin-left: 13px; width: 500px">
                  </b-form-group>
                  <b-form-radio-group id="radio-group-2" v-model="service_associated" name="radio-sub-component"
                    @input="$v.service_associated.$touch()" @blur="$v.service_associated.$touch()" :class="{
                      'form-control  is-invalid': $v.service_associated.$error,
                      'form-control  is-valid':
                        !$v.service_associated.$error &&
                        $v.service_associated.$dirty,
                    }">
                    <b-form-radio value="Yes">Yes</b-form-radio>
                    <b-form-radio value="No">No</b-form-radio>
                  </b-form-radio-group>

                  <div class="invalid-feedback" v-if="$v.service_associated.$error" style="margin-left: 13px">
                    Choose one option
                  </div>
                </div>
              </div>
              <br />

              <b-row v-if="service_associated == 'Yes'">
                <b-form-group id="input-group-4" label="Associated Research project :" label-for="input-4"
                  style="margin-left: 13px; width: 90%">
                  <div style="width: 100%; height: 60px" :class="{
                    'form-control is-invalid': $v.associated_project.$error,
                    'form-control is-valid':
                      !$v.associated_project.$error &&
                      $v.associated_project.$dirty,
                  }">
                    <v-select label="project_title" :options="project_list" v-model="associated_project"
                      placeholder="Search & Choose Associated Research Project" @input="$v.associated_project.$touch()"
                      @blur="$v.associated_project.$touch()"></v-select>
                  </div>
                  <div class="invalid-feedback" v-if="$v.associated_project.$error">
                    Select Research Project.
                  </div>
                </b-form-group>
              </b-row>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Monitoring Task Description
                  </h6>
                </template>

                <div class="row">
                  <b-form-textarea id="textarea" rows="3" v-model="wt_description"
                    placeholder="Describe Monitoring Task" @input="$v.wt_description.$touch()"
                    @blur="$v.wt_description.$touch()" :class="{
                      'is-invalid': $v.wt_description.$error,
                      'is-valid':
                        !$v.wt_description.$error && $v.wt_description.$dirty,
                    }"></b-form-textarea>
                  <div class="invalid-feedback" v-if="!$v.wt_description.required">
                    Please Describe.
                  </div>
                </div>
              </b-card>

              <b-row>
                <b-form-group id="input-group-39" label="Monitoring Start Date :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <datepicker class="form-control" v-model="wt_start_dt" placeholder="Monitoring Start"></datepicker>
                </b-form-group>
                <b-form-group id="input-group-36" label="Monitoring End Date :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <datepicker class="form-control" v-model="wt_end_dt" placeholder="Monitoring End"
                    style="border: 1px solid black; margin-right: 5px">
                  </datepicker>
                </b-form-group>
                <b-form-group id="input-group-36" label="Estimated Total Budget  :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <b-form-input class="form-control" v-model="est_total_budget"></b-form-input>
                </b-form-group>
              </b-row>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Data/Reporting Requirements
                  </h6>
                </template>

                <div class="row">
                  <b-form-textarea id="textarea" rows="3" v-model="data_reporting"
                    placeholder="Data/Reporting Requirements Details"></b-form-textarea>
                </div>
              </b-card>

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Resources and Equipment
                    Needed
                  </h6>
                </template>

                <div class="row">
                  <b-form-textarea id="textarea" rows="3" v-model="lab_equipment"
                    placeholder="Please list any specific resources or equipment required for the project"></b-form-textarea>
                </div>
              </b-card>
            </div>

            <div v-if="work_type == 'Monitoring' || work_type == 'Engineering'">
              <b-row>
                <b-form-group id="input-group-36" label="PI Name :" label-for="input-3"
                  style="margin-top: 10px; margin-left: 13px">
                  <b-form-input class="form-control" v-model="pi_name" style="width: 400px"></b-form-input>
                </b-form-group>
              </b-row>

              <div>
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
                        style="width:400px; margin-right: 15px; " v-model="member"></v-select>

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

                    <button @click="addMember()" type="button" class="btn btn-primary btn-sm"
                      v-if="teamShowForm == 'New'">
                      <i class="fa-solid fa-square-plus"></i> Add Team Member
                    </button>
                    <button @click="updateTeam()" type="button" class="btn btn-info btn-sm"
                      v-if="teamShowForm == 'Edit'">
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
                          <th class="text-no-wrap">Role</th>
                          <th class="text-no-wrap">Time Allocation</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(item, index) in team_member" :key="index">
                          <td class="text-muted">{{ index + 1 }}</td>
                          <td>{{ item.member.Title }}</td>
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
                      <pre>{{ memberData.member }}</pre>
                    </b-modal>
                  </div>
                </b-card>
              </div>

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
                    <span class="oi oi-target"></span> Key Deliverables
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

                    <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                      v-model="deliverable_type_oth" style="width: 250px" placeholder="Specify Other"
                      v-if="deliverable_type == 'Other'"></b-form-input>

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

                <div v-if="isDeliverableDel">
                  <b-modal v-model="isDeliverableDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                    @ok="getDeliverableConfirmation">
                    <p>Are you sure to delete following?</p>
                    <pre>{{ deliverableData.deliverable_name }}</pre>
                  </b-modal>
                </div>
              </b-card>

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
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
                        Net Funding
                      </td>
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
                        {{ total_colbudget(25) }}
                      </td>
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
                        {{ total_colbudget(26) }}
                      </td>
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
                        {{ total_colbudget(27) }}
                      </td>
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
                        {{ total_colbudget(28) }}
                      </td>
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
                        {{ total_colbudget(29) }}
                      </td>
                      <td role="columnheader" scope="colspan" class="text-left table-secondary"
                        style="font-weight: bold">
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

                <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold"
                  v-if="isCCError">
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

                <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold"
                  v-if="isNSError">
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
                            title="Edit">
                            <span class="oi oi-pencil mr-1" aria-hidden="true"></span>
                          </button>
                          <button @click="deletNS(index, item)" class="btn btn-outline-secondary btn-sm" type="button"
                            title="Delete">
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

              <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                  <h6 class="mb-0">
                    <span class="oi oi-target"></span> Timeline & Milestones
                  </h6>
                </template>
                <!-- <div class="container">
              <div ref="ganttContainer" class="left-container"></div>
            </div> -->

                <GanttComponent :wp_tasks="collWP" />
              </b-card>
            </div>


            <br />
            <h5>Attachment</h5>

            <b-alert v-if="isFileError" show dismissible>
              <b style="color: red">{{ fileerrormsg }}</b>
            </b-alert>

            <b-form-file id="file-default" ref="file-input" @change="onFileSelection" style="width:50%"></b-form-file>
            <br />

            <b-list-group style="width: 50%; margin-top: 5px">
              <b-list-group-item class="list-group-item bg-dark text-white p-2">Files</b-list-group-item>

              <b-list-group-item variant="light" v-for="(f, index) in existFile" :key="index">
                <i class="fa-solid fa-link"></i>
                <a target="_blank" :href="'https://hbkuedu.sharepoint.com/sites/Qeeri' + f.ServerRelativeUrl">
                  {{ f.FileName }}
                </a>

                <button @click="deleteAttachment(f)" class="btn btn-sm btn-secondary ml-2" v-if="!is_submitted">
                  <i class="fa-solid fa-rectangle-xmark"></i>
                </button>
              </b-list-group-item>
            </b-list-group>

            <b-list-group style="width: 50%; margin-top: 5px">
              <b-list-group-item v-if="files.length == 0 && existFile.length == 0 "> No Files Attached</b-list-group-item>
              <b-list-group-item variant="light" v-for="(f, file) in files" :key="file">
                <i class="fa-solid fa-link"></i>
                <span>
                  {{ f.name }}
                </span>

                <button @click="removeFile(file)" class="btn btn-sm btn-secondary ml-2">
                  <i class="fa-solid fa-rectangle-xmark"></i>
                </button>
              </b-list-group-item>
            </b-list-group>

            <!-- Delete Attachment Confirmation Modal -->
            <div v-if="confirmDeleteAttach">
              <b-modal v-model="confirmDeleteAttach" title="Save Confirmation" ok-title="Confirm" ok-variant="success"
                @cancel="confirmDeleteAttach == false" @ok="confirmAttachDelete(deleteItem)">
                <p>Are you sure to delete selected attachment?</p>
              </b-modal>
            </div>
            <!-- Delete Attachment Confirmation Modal [end]-->



            <hr />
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

              <a href="#/" class="btn btn-danger" style="margin-bottom: 10px; margin-left: 5px">
                Cancel <span class="oi oi-circle-x"></span>
              </a>
            </div>

          </div>

        </div>

        <b-modal :no-close-on-backdrop="true" title="Upload Form" @ok="saveWP" size="xl" :hide-footer="false"
          v-model="formParams.showForm" ok-title="Save">
          <h4 class="border-bottom bg-light p-2">Work Package Form</h4>

          <div class="row">
            <div class="form-group col">
              <label style="font-weight: bolder; color: darkred">
                Work Package No -
                <span v-if="wpmode == 'New'">{{ current_wp_no }}</span>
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
              <b-form-group id="input-group-wp2" label="Work Package Leader :" label-for="input-4">
                <b-form-input class="form-control" v-model="wp_leader" placeholder="Work Package Leader"></b-form-input>
              </b-form-group>
            </div>
            <div class="form-group col">
              <b-form-group id="input-group-wp3" label="Start Date :" label-for="input-4">
                <datepicker class="form-control" v-model="wp_start_dt" placeholder="Start Date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>
              </b-form-group>
            </div>
            <div class="form-group col">
              <b-form-group id="input-group-wp3" label="End Date :" label-for="input-4">
                <datepicker class="form-control" v-model="wp_end_dt" placeholder="End Date"
                  style="border: 1px solid black; margin-right: 5px">
                </datepicker>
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
                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="wp_member"
                  placeholder="Name"></b-form-input>

                <b-form-select v-model="wp_role" id="input-role" style="margin-right: 15px; width: 250px">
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
                    <td>{{ item.wp_member }}</td>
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

@media (min-width: 1200px) {
  .modal-xl {
    max-width: 1300px !important;
  }
}

.container {
  height: 25vh;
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

.vs--searchable .vs__dropdown-toggle {
  cursor: text !important;
  height: 40px !important;
}

.vs__dropdown-toggle {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  display: flex;
  padding: 0 0 4px;
  background: none;
  border: 1px solid black !important;
  border-radius: 4px;
  white-space: normal;
}
</style>
<script>
import { required, requiredIf, between } from "vuelidate/lib/validators";

import dataAccess from "@/data_access/LPBLL";

import emailNotification from "@/email_notification/emailservice";

import mixForm from "../_mixins/form";

import moment from "moment";

import GanttComponent from "@/components/GC.vue";

import appSettings from "../app_settings";

import { gantt } from "dhtmlx-gantt";

import dataAccessPI from "@/data_access/PIBLL";

import LabFormDetails from "./LabFormDetails";

gantt.plugins({
  tooltip: true,
});

function vMinimum(value) {
  if (this.work_type == "Engineering" || this.work_type == "Monitoring") {
    if (!_.isArray(this.colldeliverables) || this.colldeliverables.length < 3) {
      return false;
    } else {
      return true;
    }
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

// maximum file size allowed (in bytes)
const MAX_FILE_SIZE = 15728640;
const MAX_FILE_SIZE_TITLE = "15MB";

export default {
  mixins: [mixForm],
  components: { GanttComponent, LabFormDetails },
  data() {
    return {
      approval_status: "",
      member_user_options: [],
      isChart: true,
      isFileError: false,
      files: [],
      existFile: [],
      confirmDeleteAttach: false,
      deleteItem: {},
      isFileError: false,
      fileerrormsg: "",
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

      teamEditIndex: null,
      teamShowForm: "New",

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

      current_wp_no: 0,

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

      work_type: "Service",
      lab: "",
      work_types: [
        { text: "Service", value: "Service" },
        { text: "Engineering", value: "Engineering" },
        { text: "Monitoring", value: "Monitoring" },
      ],

      approver: 0,
      approver_name: "",
      approver_email: "",

      thematic: "",
      thematic_area: null,

      priority_level: "",

      wt_description: "",

      wt_start_dt: "",

      wt_end_dt: "",

      client_company: "",

      client_contact: "",

      client_email: "",

      revenue_amt: null,

      service_focalpoint: "",

      test_equipment: "",

      test_area: "",

      resources_needed: "",

      eng_requirements: "",

      est_total_budget: null,

      pi_name: "",

      service_associated: "",

      associated_project: null,

      data_reporting: "",

      lab_equipment: "",

      lab_options: [],

      lab_list: [],

      delEditIndex: null,
      delShowForm: "New",

      ccEditIndex: null,
      ccShowForm: "New",

      nsEditIndex: null,
      nsShowForm: "New",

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

      equipment_list: [],
      le_name: "",
      no_of: null,
      le_lab: null,
      isLEDel: false,
      leData: null,
      leIndex: null,

      leEditIndex: null,
      leShowForm: "New",

      project_list: [],

      editForm: {
        selectedItem: 'carrot' // loaded from API or database
      },
      groupedOptions: [
        {
          label: 'Advanced Materials Labs',
          options: [
            { value: 'Material Fabrication Lab', text: 'Material Fabrication Lab' },
            { value: 'Lithography Lab', text: 'Lithography Lab' },
            { value: 'Synthesis Lab', text: 'Synthesis Lab' },
            { value: 'Metallography Lab', text: 'Metallography Lab' },
            { value: 'Electrochemical Lab', text: 'Electrochemical Lab' },
            { value: 'Solid State Electrochemistry Lab', text: 'Solid State Electrochemistry Lab' },
            { value: 'Atmospheric Corrosion Testbed', text: 'Atmospheric Corrosion Testbed' },
          ]
        },
        {
          label: 'Catalysis and Process Labs',
          options: [
            { value: 'Polymer Lab', text: 'Polymer Lab' },
            { value: 'Gas Sorption Lab', text: 'Gas Sorption Lab' },
            { value: 'Catalysis Lab', text: 'Catalysis Lab' }
          ]
        },
        {
          label: 'Environmental Chemistry and Microbiology Labs',
          options: [
            { value: 'Environmental Chemistry Lab', text: 'Environmental Chemistry Lab' },
            { value: 'Environmental Microbiology and Bioprocess Lab', text: 'Environmental Microbiology and Bioprocess Lab' },
            { value: 'Environmental Radioactivity Lab', text: 'Environmental Radioactivity Lab' }
          ]
        },
        {
          label: 'Environmental Chemistry and Microbiology Labs',
          options: [
            { value: 'Environmental Chemistry Lab', text: 'Environmental Chemistry Lab' },
            { value: 'Environmental Microbiology and Bioprocess Lab', text: 'Environmental Microbiology and Bioprocess Lab' },
            { value: 'Environmental Radioactivity Lab', text: 'Environmental Radioactivity Lab' }
          ]
        },
        {
          label: 'Water Labs',
          options: [
            { value: 'Water Processing Lab', text: 'Water Processing Lab' },
            { value: 'Membrane Lab', text: 'Membrane Lab' },
            { value: 'Desalination Pilot / LFC', text: 'Desalination Pilot / LFC' },
            { value: 'Advanced Oxidation Pilot (Micro Farm) - Testbed', text: 'Advanced Oxidation Pilot (Micro Farm) - Testbed' },
            { value: 'Advanced Oxidation Pilot Testbed', text: 'Advanced Oxidation Pilot Testbed' }
          ]
        },
        {
          label: 'Sustainable Systems Labs',
          options: [
            { value: 'Solar Technology Lab', text: 'Solar Technology Lab' },
            { value: 'Power Electronics Lab', text: 'Power Electronics Lab' },
            { value: 'Micro-Grid Test bed', text: 'Micro-Grid Test bed' },
            { value: 'HVAC Testbed', text: 'HVAC Testbed' },
            { value: 'H2 Testbed', text: 'H2 Testbed' },
            { value: 'Heat harvesting Testbed', text: 'Heat harvesting Testbed' },
            { value: 'EWF Nexus Portal', text: 'EWF Nexus Portal' },
            { value: 'Smart House', text: 'Smart House' }
          ]
        },
        {
          label: 'Environmental Sensing Lab',
          options: [
            { value: 'Solar radiation network', text: 'Solar radiation network' },
            { value: 'Air quality network', text: 'Air quality network' },
            { value: 'Environmental Atlas', text: 'Environmental Atlas' },
            { value: 'Indoor sensing test bed', text: 'Indoor sensing test bed' },
            { value: 'Calibration Lab', text: 'Calibration Lab' }
          ]
        },
        {
          label: 'Common Labs',
          options: [
            { value: 'Dark Room', text: 'Dark Room' },
            { value: 'Preparation Lab', text: 'Preparation Lab' },
            { value: 'Furnace Room', text: 'Furnace Room' },
            { value: 'Cold Room', text: 'Cold Room' },
            { value: 'Tool Box Area', text: 'Tool Box Area' }
          ]
        },
      ],
      selectedGroup: null,
      team_member: [],
      member: "",
      role: "",
      time_allocation: "",
      isMemberDel: false,
      memberData: null,
      memberIndex: null,

      wf_list: [],
    };
  },
  validations: {
    lab: {
      required,
    },
    project_title: {
      required,
    },
    service_associated: {
      required,
    },
    associated_project: {
      required: requiredIf(function (vm) {
        return vm.service_associated == "Yes";
      }),
    },
    wt_description: {
      required,
    },
  },
  watch: {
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
    'lab'(newValue) {
      for (const group of this.groupedOptions) {
        if (group.options.some(opt => opt.value === newValue)) {
          this.selectedGroup = group.label;
          break;
        }
      }
    }
  },
  methods: {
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
    showTeamEdit(index, item) {
      this.teamEditIndex = index;
      this.teamShowForm = "Edit";

      this.member = item.member;
      this.role = item.role;
      this.time_allocation = item.time_allocation;
    },
    updateTeam() {
      var member = {
        member: this.member,
        role: this.role,
        time_allocation: this.time_allocation,
      };

      this.$set(this.team_member, this.teamEditIndex, member);

      this.member = "";
      this.role = "";
      this.time_allocation = "";

      this.teamEditIndex = null;
      this.teamShowForm = "New";
    },
    cancelTeam() {
      this.member = "";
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
    addLE() {
      if (this.le_name && this.no_of && this.le_lab) {
        var le = {
          le_name: this.le_name,
          no_of: this.no_of,
          le_lab: this.le_lab,
        };

        this.equipment_list.push(le);

        this.le_name = "";
        this.no_of = null;
        this.le_lab = null;
      }
    },
    showLEEdit(index, item) {
      this.leEditIndex = index;
      this.leShowForm = "Edit";

      this.le_name = item.le_name;
      this.no_of = item.no_of;
      this.le_lab = item.le_lab;
    },
    updateLE() {
      var le = {
        le_name: this.le_name,
        no_of: this.no_of,
        le_lab: this.le_lab,
      };

      this.$set(this.equipment_list, this.leEditIndex, le);

      this.le_name = "";
      this.no_of = null;
      this.le_lab = null;

      this.leEditIndex = null;
      this.leShowForm = "New";
    },
    cancelLE() {
      this.le_name = "";
      this.no_of = null;
      this.le_lab = null;

      this.leEditIndex = null;
      this.leShowForm = "New";
    },
    deleteLE(index, data) {
      this.isLEDel = true;
      this.leData = data;
      this.leIndex = index;
    },
    getLEConfirmation() {
      this.equipment_list.splice([this.leIndex], 1);
      this.isLEDel = false;
      this.leData = null;
      this.leIndex = null;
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

      this.current_wp_no = this.wp_no + 1;

      this.formParams.showForm = true;
      // window.scrollTo(0, 0);
    },
    saveWP() {
      var new_wp_no = 0;

      if (this.wpmode == "New") {
        new_wp_no = this.current_wp_no;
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

        this.wp_no = this.current_wp_no;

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

      if (this.thematic_area) {
        this.approver = this.thematic_area.ApproverId;
        this.approver_name = this.thematic_area.Approver.Title;
        this.approver_email = this.thematic_area.Approver.EMail;
      }

      var th = "";

      if (this.thematic_area) {
        th = this.thematic_area.theme;
      }

      dataAccess
        .createUpdateLP(
          this.requestId,
          "No",
          this.lab,
          th,
          JSON.stringify(this.thematic_area),
          this.project_title,
          this.work_type,
          this.service_associated,
          JSON.stringify(this.associated_project),
          this.wt_description,
          this.wt_start_dt,
          this.wt_end_dt,
          this.priority_level,
          this.client_company,
          this.client_contact,
          this.client_email,
          this.revenue_amt,
          this.service_focalpoint,
          JSON.stringify(this.test_area),
          JSON.stringify(this.equipment_list),
          this.resources_needed,
          this.eng_requirements,
          this.est_total_budget,
          this.data_reporting,
          this.lab_equipment,
          this.pi_name,
          JSON.stringify(this.collWP),
          JSON.stringify(this.colldeliverables),
          JSON.stringify(this.collBudget),
          JSON.stringify(this.colCC),
          JSON.stringify(this.colNS),
          this.wp_no,
          this.approver,
          "",
          this.selectedGroup,
          JSON.stringify(this.team_member),
          null,
          null,
          null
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
    async submission() {
      this.$v.$touch();
      // this.$v.form.idea.$touch();

      if (this.$v.$invalid) {
        return;
      } else {
        this.show = true;

        if (this.thematic_area) {
          this.approver = this.thematic_area.ApproverId;
          this.approver_name = this.thematic_area.Approver.Title;
          this.approver_email = this.thematic_area.Approver.EMail;
        }

        var wf = null;

        if (this.work_type == "Service") {
          wf = 5;
        }
        else {
          wf = 6;
        }

        const wf_details = this.wf_list.find(
          item => item.wf_master_id === wf && item.is_wf_start === true
        );


        var assign_to;
        var assign_name;
        var assign_email;
        var wf_task_id = wf_details.ID;

        if (wf_details.assign_to == "bdm") {
          assign_to = 21;
          assign_name = "Fathima M. Thowfeek";
          assign_email = "fathowfeek@hbku.edu.qa";
        }
        else if (wf_details.assign_to == "lcc") {

          assign_to = 6;
          assign_name = "Dr. Mohammed A. Al-Azba";
          assign_email = "malazba@hbku.edu.qa";
        }
        else if (wf_details.assign_to == "ed") {

          assign_to = 492;
          assign_name = "Dr. Tareq A. Al-Ansari";
          assign_email = "talansari@hbku.edu.qa";
        }

        var current_stage = "Approval pending - " + assign_name;

        const response = await dataAccess
          .createUpdateLP(
            this.requestId,
            "Yes",
            this.lab,
            "",
            JSON.stringify(this.thematic_area),
            this.project_title,
            this.work_type,
            this.service_associated,
            JSON.stringify(this.associated_project),
            this.wt_description,
            this.wt_start_dt,
            this.wt_end_dt,
            this.priority_level,
            this.client_company,
            this.client_contact,
            this.client_email,
            this.revenue_amt,
            this.service_focalpoint,
            JSON.stringify(this.test_area),
            JSON.stringify(this.equipment_list),
            this.resources_needed,
            this.eng_requirements,
            this.est_total_budget,
            this.data_reporting,
            this.lab_equipment,
            this.pi_name,
            JSON.stringify(this.collWP),
            JSON.stringify(this.colldeliverables),
            JSON.stringify(this.collBudget),
            JSON.stringify(this.colCC),
            JSON.stringify(this.colNS),
            this.wp_no,
            this.approver,
            "Pending",
            this.selectedGroup,
            JSON.stringify(this.team_member),
            wf_task_id,
            current_stage,
            wf,
          )

        if (response.status === 201) {
          this.requestId = response.data.d.Id;
        }
        if (response.status === 201 || response.status === 204) {

          var payload = {
            wf_task_id: wf_task_id,
            project_req_id: this.requestId,
            assigned_to: assign_to,
            approval_status: "Pending",
          };

          var task_data = await dataAccess.createWFTask(payload);

          var requestorEmail =
            this.$store.state.currentUser.email;    // .split("@")[0];

          var requestorName = this.$store.state.currentUser.name;

          await emailNotification.sendLabProjectForApprovalNotification(
            assign_name,
            assign_email,
            this.project_title,
            requestorName,
            requestorEmail,
            this.lab,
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
    async _savePending() {
      for (const item of this.files) {
        await dataAccess.saveOPAttachment(this.requestId, item);
      }
    },
    addNewOption(newValue) {
      const newOption = { Title: newValue, Id: null, Email: null };
      this.member_user_options.push(newOption);
      this.wp_member = newOption; // optional: auto-select new value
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
        .finally(() => { });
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
    initGantt() {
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
    },
    changePWT(arg) {
      console.log(arg);

      if (arg == "Monitoring" || arg == "Engineering") {
        // this.initGantt();
      }
    },
  },
  async mounted() {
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

    const users = await dataAccessPI.getEmployee();

    this.wf_list = await dataAccessPI.getWFList();

    this.member_user_options = users.map((user) =>
      _.pick(user, ["Title", "Id", "Email"])
    );

    dataAccess
      .getLabMaster()
      .then((items) => {
        this.lab_options = items.map((item) =>
          _.pick(item, [
            "theme",
            "ID",
            "ApproverId",
            "Approver.EMail",
            "Approver.Title",
          ])
        );

        return dataAccess.getLabList();
      })
      .then((lab) => {
        this.lab_list = lab.map((item) =>
          _.pick(item, ["lab", "ID", "location", "focalpoint"])
        );

        return dataAccess.getAllPFList();
      })
      .then((project) => {
        this.project_list = project.map((item) =>
          _.pick(item, ["project_title", "ID"])
        );

        // this.initGantt();

        LoadForm(this);
      });

    //
  },
};

function LoadForm(v) {
  v.show = true;

  if (v.$route.params.id) {
    v.requestId = parseInt(v.$route.params.id);

    dataAccess
      .getLPByID(v.requestId)
      .then((response) => {
        v.project_title = response[0].project_title;

        v.coordinator = response[0].coordinatorId;

        v.lab = response[0].lab;

        v.thematic = response[0].thematic;

        if (response[0].thematic_area) {
          v.thematic_area = JSON.parse(response[0].thematic_area);
        }

        v.work_type = response[0].work_type;

        v.service_associated = response[0].service_associated;

        if (response[0].associated_project) {
          v.associated_project = JSON.parse(response[0].associated_project);
        }

        v.wt_description = response[0].wt_description;

        v.wt_start_dt = response[0].wt_start_dt;
        v.wt_end_dt = response[0].wt_end_dt;

        v.priority_level = response[0].priority_level;

        v.client_company = response[0].client_company;
        v.client_contact = response[0].client_contact;
        v.client_email = response[0].client_email;
        v.revenue_amt = response[0].revenue_amt;
        v.service_focalpoint = response[0].service_focalpoint;

        if (response[0].test_area) {
          v.test_area = JSON.parse(response[0].test_area);
        }

        if (response[0].test_equipment) {
          v.equipment_list = JSON.parse(response[0].test_equipment);
        } else {
          v.equipment_list = [];
        }

        if (response[0].approval_status) {
          v.approval_status = response[0].approval_status;
        }

        v.resources_needed = response[0].resources_needed;

        v.eng_requirements = response[0].eng_requirements;
        v.est_total_budget = response[0].est_total_budget;
        v.data_reporting = response[0].data_reporting;

        v.lab_equipment = response[0].lab_equipment;
        v.pi_name = response[0].pi_name;

        if (response[0].colldeliverables) {
          v.colldeliverables = JSON.parse(response[0].colldeliverables);
        }

        if (response[0].collWP) {
          v.collWP = JSON.parse(response[0].collWP);
        }

        if (response[0].collBudget) {
          v.collBudget = JSON.parse(response[0].collBudget);
        }

        v.wp_no = response[0].wp_no;

        if (response[0].colCC) {
          v.colCC = JSON.parse(response[0].colCC);
        }

        if (response[0].colNS) {
          v.colNS = JSON.parse(response[0].colNS);
        }

        if (response[0].isSubmit == "Yes") {
          v.is_submitted = true;
        }

        if (response[0].team_member) {
          v.team_member = JSON.parse(response[0].team_member);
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
    v.collWP = [];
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