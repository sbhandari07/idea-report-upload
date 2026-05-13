<template>
    <div>
        <b-container fluid>

            <b-overlay :show="show" rounded="sm">
                <b-row class="border-bottom bg-light p-2">
                    <b-col cols="11">
                        <h3 style="margin-top: 0px; margin-left: 0px"><i class="fa-solid fa-magnifying-glass-chart"></i>
                            Ongoing Project Details Form - Activity 2024</h3>
                    </b-col>
                    <b-col><button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                            title="Back">
                            <i class="fa-solid fa-circle-arrow-left"></i> Back
                        </button></b-col>
                </b-row>
                <hr />

                <b-form-group id="input-group-5" label="Category:" label-for="input-3">
                    <div style="width: 100%; height: 50px" :class="{
                'form-control is-invalid': $v.project.$error,
                'form-control is-valid':
                    !$v.project.$error &&
                    $v.project.$dirty,
            }">
                        <v-select label="Title" :options="project_options" v-model="project"
                            @input="$v.project.$touch()" @blur="$v.project.$touch()"
                            placeholder="Search & Choose"></v-select>
                    </div>
                    <div class="invalid-feedback" v-if="$v.project.$error">
                        Select Category.
                    </div>
                </b-form-group>

                <b-form-group id="input-group-23" label="Specify Other Category:" label-for="input-23"
                    v-if="project.Title == 'Other'" style="margin-top:10px">

                    <b-form-input class="form-control" v-model="other_category" placeholder=""
                        @input="$v.other_category.$touch()" @blur="$v.other_category.$touch()" :class="{
                'is-invalid': $v.other_category.$error,
                'is-valid': !$v.other_category.$error && $v.other_category.$dirty,
            }"></b-form-input>

                    <div class="invalid-feedback" v-if="$v.other_category.$error">
                        Enter Other Category.
                    </div>

                </b-form-group>

                <b-form-group id="input-group-2" label="Specific Project Title :" label-for="input-2"
                    style="margin-top:10px">

                    <b-form-input class="form-control" v-model="applicable_project" placeholder="Project Title"
                        @input="$v.applicable_project.$touch()" @blur="$v.applicable_project.$touch()" :class="{
                'is-invalid': $v.applicable_project.$error,
                'is-valid': !$v.applicable_project.$error && $v.applicable_project.$dirty,
            }"></b-form-input>

                    <div class="invalid-feedback" v-if="$v.applicable_project.$error">
                        Enter Project Title.
                    </div>

                </b-form-group>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Project Brief (in 300 words) </h6>
                    </template>

                    <div class="row">

                        <b-form-textarea id="textarea" rows="3" v-model="project_brief" placeholder="Project Brief ..."
                            @input="$v.project_brief.$touch()" @blur="$v.project_brief.$touch()" :class="{
                'is-invalid': $v.project_brief.$error,
                'is-valid': !$v.project_brief.$error && $v.project_brief.$dirty,
            }"></b-form-textarea>
                        <div class="invalid-feedback" v-if="!$v.project_brief.required">
                            Please Describe.
                        </div>
                        <div class="invalid-feedback" style="display: block" v-if="!$v.project_brief.wMax">
                            Describe in 300 words.
                        </div>
                    </div>

                </b-card>
                <br />

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> List your project's objectives.
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline">
                            <label class="sr-only" for="inline-form-input-name">Objective</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="objective"
                                style="width:900px" placeholder="Objective"></b-form-input>

                        </div>

                        <button @click="addObjective()" type="button" class="btn btn-primary btn-sm"
                            v-if="!is_submitted">
                            <i class="fa-solid fa-square-plus"></i> Add Objective
                        </button>
                    </div>

                    <b-row>
                        <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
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
                                        <button @click="deleteObjective(index, item)" v-if="!is_submitted"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isobjectiveDel">
                        <b-modal v-model="isobjectiveDel" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getObjectiveConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ objectiveData.objective }}</pre>
                        </b-modal>
                    </div>

                </b-card>


                <!-- <br /> -->

                <!-- <b-row>
                    <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Project Duration (In
                            Years)
                            :</label>
                        <b-form-input id="input-6" v-model="project_duration" type="number" min="1"
                            @blur="$v.project_duration.$touch()" class="form-control" :class="{
                'is-invalid': $v.project_duration.$error,
                'is-valid':
                    !$v.project_duration.$error &&
                    $v.project_duration.$dirty,
            }" placeholder="Enter Project Duration"></b-form-input>
                        <div class="invalid-feedback" v-if="$v.project_duration.$error">
                            Please enter Project Duration.
                        </div>
                    </b-col>
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Project Start Date <i class="fa-solid fa-calendar-days"></i>
                        </label>
                        <b-form-group>

                            <datepicker class="form-control" v-model="start_date" placeholder="Select date"
                                style="border: 1px solid black" @blur="$v.start_date.$touch()" :class="{
                'is-invalid': $v.start_date.$error,
                'is-valid':
                    !$v.start_date.$error && $v.start_date.$dirty,
            }">
                            </datepicker>
                            <div class="invalid-feedback" v-if="$v.start_date.$error">
                                Select start date.
                            </div>
                        </b-form-group>
                    </b-col>

                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Project End Date <i class="fa-solid fa-calendar-days"></i>
                        </label>
                        <b-form-group>

                            <datepicker class="form-control search" v-model="end_date" placeholder="Select date"
                                style="border: 1px solid black" @blur="$v.end_date.$touch()" :class="{
                'is-invalid': $v.end_date.$error,
                'is-valid':
                    !$v.end_date.$error && $v.end_date.$dirty,
            }">
                            </datepicker>
                            <div class="invalid-feedback" v-if="$v.end_date.$error">
                                Select end date.
                            </div>
                        </b-form-group>
                    </b-col>


                </b-row> -->

                <br />

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Existing Team Members
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline">
                            <label class="sr-only" for="inline-form-input-name">Name</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="member"
                                placeholder="Name"></b-form-input>


                            <label class="sr-only" for="inline-form-input-name">Role</label>
                            <!-- <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="role"
                                placeholder="Role"></b-form-input> -->

                            <b-form-select v-model="role" id="input-role" style="margin-right:15px;width:250px">
                                <b-form-select-option value="">Role</b-form-select-option>
                                <b-form-select-option value="LPI">LPI</b-form-select-option>
                                <b-form-select-option value="PI">PI</b-form-select-option>
                                <b-form-select-option value="Post Doc">Post Doc</b-form-select-option>
                                <b-form-select-option value="RA">RA</b-form-select-option>
                                <b-form-select-option value="Technician">Technician</b-form-select-option>
                                <b-form-select-option value="Student">Student</b-form-select-option>
                            </b-form-select>


                        </div>

                        <button @click="addMember()" type="button" class="btn btn-primary btn-sm" v-if="!is_submitted">
                            <i class="fa-solid fa-square-plus"></i> Add Team Member
                        </button>
                    </div>

                    <b-row>
                        <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Name</th>
                                    <th class="text-no-wrap">Role</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in team_member" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.member }}</td>
                                    <td>{{ item.role }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteMember(index, item)" v-if="!is_submitted"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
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

                <br />

                <b-row>
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Source of Funding
                        </label>
                        <b-form-select v-model="source" id="input-role" style="margin-left:15px;width:250px"
                            @input="$v.source.$touch()" @blur="$v.source.$touch()" :class="{
                'is-invalid': $v.source.$error,
                'is-valid':
                    !$v.source.$error && $v.source.$dirty,
            }">
                            <b-form-select-option value="QEERI">QEERI</b-form-select-option>
                            <b-form-select-option value="External">External</b-form-select-option>
                            <b-form-select-option value="Both">Both</b-form-select-option>
                        </b-form-select>
                        <div class="invalid-feedback" v-if="$v.source.$error">
                            Select Source.
                        </div>
                    </b-col>
                </b-row>

                <b-row v-if="source == 'External' || source == 'Both'">
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Source Details
                        </label>
                        <b-form-textarea id="textarea" rows="3" v-model="source_details"
                            @input="$v.source_details.$touch()" @blur="$v.source_details.$touch()" :class="{
                'is-invalid': $v.source_details.$error,
                'is-valid':
                    !$v.source_details.$error && $v.source_details.$dirty,
            }"></b-form-textarea>
                        <div class="invalid-feedback" v-if="$v.source_details.$error">
                            Specify Source details.
                        </div>
                    </b-col>
                </b-row>

                <br />

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Detail your Deliverables by June 2024 (If
                            Applicable)
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline">
                            <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="deliverable1_name" style="width:800px"
                                placeholder="Deliverable"></b-form-input>

                            <label class="sr-only" for="inline-form-input-name">Due Date</label>
                            <datepicker class="form-control" v-model="deliverable1_dt" placeholder="Select date"
                                style="border: 1px solid black; margin-right:5px">
                            </datepicker>
                        </div>

                        <button @click="addDeliverable1()" type="button" class="btn btn-info btn-sm"
                            v-if="!is_submitted">
                            <i class="fa-solid fa-square-plus"></i> Add Deliverable
                        </button>
                    </div>

                    <b-row>
                        <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Deliverable</th>
                                    <th class="text-no-wrap">Due Date</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in colldeliverables_1" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.deliverable1_name }}</td>
                                    <td>{{ item.deliverable1_dt }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteDeliverable1(index, item)" v-if="!is_submitted"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isDeliverable1Del">
                        <b-modal v-model="isDeliverable1Del" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getDeliverable1Confirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ deliverable1Data.deliverable1_name }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <br />

                <b-card bg-variant="light" border-variant="primary" header-bg-variant="primary"
                    header-text-variant="primary">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Detail your Deliverables by December 2024
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline">
                            <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="deliverable2_name" style="width:800px"
                                placeholder="Deliverable"></b-form-input>

                            <label class="sr-only" for="inline-form-input-name">Due Date</label>
                            <datepicker class="form-control" v-model="deliverable2_dt" placeholder="Select date"
                                style="border: 1px solid black; margin-right:5px">
                            </datepicker>
                        </div>

                        <button @click="addDeliverable2()" type="button" class="btn btn-primary btn-sm"
                            v-if="!is_submitted">
                            <i class="fa-solid fa-square-plus"></i> Add Deliverable
                        </button>
                    </div>

                    <b-row>
                        <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Deliverable</th>
                                    <th class="text-no-wrap">Due Date</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in colldeliverables_2" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.deliverable2_name }}</td>
                                    <td>{{ item.deliverable2_dt }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteDeliverable2(index, item)" v-if="!is_submitted"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div class="invalid-feedback" style="display: block" v-if="!$v.colldeliverables_2.vMinimum">
                        Deliverables are mandatory for December 2024.
                    </div>

                    <div v-if="isDeliverable2Del">
                        <b-modal v-model="isDeliverable2Del" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getDeliverable2Confirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ deliverable2Data.deliverable2_name }}</pre>
                        </b-modal>
                    </div>


                </b-card>

                <br />

                <b-row>
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Comments
                        </label>
                        <div class="input-group">
                            <b-form-textarea id="textarea" rows="3" v-model="comments">
                            </b-form-textarea>
                        </div>
                    </b-col>
                </b-row>
                <!-- 
                <h5>Attachment (if applicable)</h5>

                <b-alert v-if="isFileError" show dismissible>
                    <b style="color: red">{{ fileerrormsg }}</b>
                </b-alert>

                <b-form-file id="file-default" ref="file-input" @change="onFileSelection"
                    style="width:50%"></b-form-file>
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
                    <b-list-group-item variant="light" v-for="(f, file) in files" :key="file">
                        <i class="fa-solid fa-link"></i>
                        <span>
                            {{ f.name }}
                        </span>

                        <button @click="removeFile(file)" class="btn btn-sm btn-secondary ml-2">
                            <i class="fa-solid fa-rectangle-xmark"></i>
                        </button>
                    </b-list-group-item>
                </b-list-group> -->

                <!-- Delete Attachment Confirmation Modal -->
                <div v-if="confirmDeleteAttach">
                    <b-modal v-model="confirmDeleteAttach" title="Save Confirmation" ok-title="Confirm"
                        ok-variant="success" @cancel="confirmDeleteAttach == false"
                        @ok="confirmAttachDelete(deleteItem)">
                        <p>Are you sure to delete selected attachment?</p>
                    </b-modal>
                </div>
                <!-- Delete Attachment Confirmation Modal [end]-->

                <hr />
                <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;" v-if="$v.$error">
                    Make sure all
                    mandatory fields (Marked with red) are
                    updated.</div>

                <div style="display: flex; flex-wrap: wrap; justify-content: center">
                    <button class="btn btn-warning" @click="draft()" style="margin-bottom: 10px" type="button"
                        v-if="!is_submitted">
                        Save as draft
                        <span class="oi oi-data-transfer-download"></span>
                    </button>

                    <button class="btn btn-primary" @click="submission()" style="margin-bottom: 10px; margin-left: 5px"
                        type="button" v-if="!is_submitted">
                        Submit
                        <span class="oi oi-check"></span>
                    </button>

                    <a href="#/" class="btn btn-danger" style="margin-bottom: 10px; margin-left: 5px">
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
<style>
.custom-control-label {
    position: relative;
    margin-bottom: 0;
    vertical-align: top;
    color: black !important;
}

label {
    display: inline-block;
    margin-bottom: 0.5rem;
    color: darkred !important;
    font-weight: bolder !important;
}

d-block {
    display: block !important;
    color: darkred !important;
    font-weight: bolder !important;
}
</style>
<script>
require("flatpickr/dist/themes/material_blue.css");

import mixForm from "@/_mixins/form";

import { required, requiredIf } from "vuelidate/lib/validators";
import formHelper from "@/helper/ProjectReportBLL";
import dataAccess from "@/data_access/BLL";

import TMForm from "./TeamMember";

import TMModel from "@/model/team_member";


const _ = require('lodash');

var documenttype_options = [
    { text: "Project Presentation", id: 1, value: "PPT" },
    { text: "Project Plan", id: 2, value: "PLN" },
];

// maximum file size allowed (in bytes)
const MAX_FILE_SIZE = 5242880;
const MAX_FILE_SIZE_TITLE = "5MB";

import CurrencyInput from "./CurrencyInput.vue";

function vMinimum(value) {

    if (!_.isArray(this.colldeliverables_2) || this.colldeliverables_2.length === 0) {
        return false;
    } else {
        return true;
    }
}

function wMax(value) {

    var total = this.project_brief.split(" ").length;

    if (total > 300) {

        return false;
    }
    else {
        return true;
    }
}


export default {
    mixins: [mixForm],
    name: "app",
    components: {
        TMForm,
        CurrencyInput
    },
    data() {
        return {
            options: [
                { text: 'New Submission', value: 'New Submission' },
                { text: 'Re-Submission', value: 'Re-Submission' },
            ],
            isItemsLoaded: false,
            project_options: [],
            program: "",
            project: "",
            other_category: "",
            comments: "",
            source: "",
            source_details: "",
            applicable_project: "",
            project_brief: "",
            project_duration: "",
            start_date: "",
            end_date: "",
            colldeliverables_1: [],
            colldeliverables_2: [],
            team_member: [],
            justification: "",
            brief_overview: "",
            need_idea: "",
            proposed_solution: "",
            technical_aspects: "",
            // primary_deliverables: "",
            prospects_new_patents: "",
            success_vision: "",
            compelling_reasons: "",
            start_date: "",
            end_date: "",
            new_position: "",
            potential_collab: "",
            kpi1: "",
            kpi2: "",
            kpi3: "",
            ref1: "",
            ref2: "",
            ref3: "",
            documenttype_options: documenttype_options,
            requestId: 0,
            collModel: [],
            equipmentModel: [],
            primary_deliverables: [],
            budgetModel: [],
            objectiveModel: [],
            isOtherError: false,
            isrefError: false,
            is_submitted: false,
            isFileError: false,
            files: [],
            existFile: [],
            confirmDeleteAttach: false,
            deleteItem: {},
            show: false,
            name: "",
            role: "",
            email: "",
            idea_no: "",
            value: 1234,
            equipment_name: "",
            equipment_amt: "",
            isEquipDel: false,
            deleteData: null,
            deleteIndex: null,


            deliverable1_name: "",
            deliverable1_dt: "",

            isDeliverable1Del: false,
            deliverable1Data: null,
            deliverable1Index: null,

            deliverable2_name: "",
            deliverable2_dt: "",

            isDeliverable2Del: false,
            deliverable2Data: null,
            deliverable2Index: null,

            member: "",
            role: "",
            isMemberDel: false,
            memberData: null,
            memberIndex: null,

            objective: "",
            isobjectiveDel: false,
            objectiveData: null,
            objectiveIndex: null,

        }
    },
    validations: {
        project: {
            required,
        },
        other_category: {
            required: requiredIf(function (vm) {
                return vm.project.Title == "Other";
            })
        },
        applicable_project: {
            required,
        },
        project_brief: {
            required,
            wMax
        },
        source: {
            required,
        },
        source_details: {
            required: requiredIf(function (vm) {
                return vm.source == "External" || vm.source == "Both";
            })
        },
        // start_date: {
        //     required,
        // },
        // end_date: {
        //     required,
        // },
        // project_duration: {
        //     required,
        // },
        colldeliverables_2: { vMinimum },
    },
    watch: {

    },
    methods: {
        onKeyDown(evt) {

            var total = this.project_brief.split(" ").length;

            if (total > 310) {

                evt.preventDefault()
                return
            }

        },
        addObjective() {

            if (this.objective) {

                var objective = {
                    objective: this.objective,
                }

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

            if (this.member && this.role.length > 0) {

                var member = {
                    member: this.member,
                    role: this.role,
                }

                this.team_member.push(member);

                this.member = "";
                this.role = "";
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
        addDeliverable1() {

            if (this.deliverable1_name || this.deliverable1_dt) {

                var deliverable = {
                    deliverable1_name: this.deliverable1_name,
                    deliverable1_dt: this.deliverable1_dt,
                }

                this.colldeliverables_1.push(deliverable);

                this.deliverable1_name = "";
                this.deliverable1_dt = "";
            }
        },
        deleteDeliverable1(index, data) {
            this.isDeliverable1Del = true;
            this.deliverable1Data = data;
            this.deliverable1Index = index;
        },
        getDeliverable1Confirmation() {

            this.colldeliverables_1.splice([this.deliverable1Index], 1);
            this.isDeliverable1Del = false;
            this.deliverable1Data = null;
            this.deliverable1Index = null;
        },
        addDeliverable2() {

            if (this.deliverable2_name || this.deliverable2_dt) {

                var deliverable = {
                    deliverable2_name: this.deliverable2_name,
                    deliverable2_dt: this.deliverable2_dt,
                }

                this.colldeliverables_2.push(deliverable);

                this.deliverable2_name = "";
                this.deliverable2_dt = "";
            }
        },
        deleteDeliverable2(index, data) {
            this.isDeliverable2Del = true;
            this.deliverable2Data = data;
            this.deliverable2Index = index;
        },
        getDeliverable2Confirmation() {

            this.colldeliverables_2.splice([this.deliverable2Index], 1);
            this.isDeliverable2Del = false;
            this.deliverable2Data = null;
            this.deliverable2Index = null;
        },
        async _savePending() {
            for (const item of this.files) {
                await dataAccess.saveOPAttachment(this.requestId, item);
            }
        },
        draft() {
            this.show = true;

            if (this.project.Title != 'Other') {
                this.other_category = "";
            }

            dataAccess
                .createUpdateOngoingProject(this.requestId,
                    "No",
                    this.program,
                    JSON.stringify(this.project),
                    this.project_brief,
                    this.project_duration,
                    this.start_date,
                    this.end_date,
                    JSON.stringify(this.colldeliverables_1),
                    JSON.stringify(this.colldeliverables_2),
                    JSON.stringify(this.team_member),
                    this.applicable_project,
                    this.comments,
                    this.source,
                    this.source_details,
                    JSON.stringify(this.objectiveModel),
                    this.other_category)
                .then((response) => {

                    if (response.status === 201) {
                        this.requestId = response.data.d.Id;
                    }

                    return this._savePending();

                }).then((success) => {
                    return dataAccess.getOPRequestFiles(this.requestId);

                }).then((fileData) => {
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

                if (this.project.Title != 'Other') {
                    this.other_category = "";
                }

                dataAccess
                    .createUpdateOngoingProject(this.requestId,
                        "Yes",
                        this.program,
                        JSON.stringify(this.project),
                        this.project_brief,
                        this.project_duration,
                        this.start_date,
                        this.end_date,
                        JSON.stringify(this.colldeliverables_1),
                        JSON.stringify(this.colldeliverables_2),
                        JSON.stringify(this.team_member),
                        this.applicable_project,
                        this.comments,
                        this.source,
                        this.source_details,
                        JSON.stringify(this.objectiveModel),
                        this.other_category)
                    .then((response) => {

                        if (response.status === 201 || response.status === 204) {

                            this.is_submitted = true;

                        }

                        return this._savePending();

                    }).then((success) => {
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
        newModelItemCreator() {
            var model = TMModel();

            return model;
        },
    },
    mounted() {
        dataAccess.getProject().then((items) => {

            this.project_options = items.map((item) =>
                _.pick(item, ["Title"])
            );

            LoadForm(this);
        });
    }
}

function LoadForm(v) {
    v.show = true;

    if (v.$route.params.id) {
        v.requestId = parseInt(v.$route.params.id);

        dataAccess
            .getonGoingProjectByID(v.requestId)
            .then((response) => {

                v.project = JSON.parse(response[0].project);

                v.other_category = response[0].other_category;

                v.applicable_project = response[0].applicable_project;

                v.comments = response[0].comments;

                v.source = response[0].source;

                v.source_details = response[0].source_details;

                v.comments = response[0].comments;

                if (response[0].projectObjective) {

                    v.objectiveModel = JSON.parse(response[0].projectObjective);
                }

                v.project_brief = response[0].project_brief;
                v.project_duration = response[0].project_duration;
                v.start_date = response[0].start_date;
                v.end_date = response[0].end_date;

                v.colldeliverables_1 = JSON.parse(response[0].deliverables_1);

                v.colldeliverables_2 = JSON.parse(response[0].deliverables_2);

                if (response[0].team_member) {

                    v.team_member = JSON.parse(response[0].team_member);
                }

                if (response[0].isSubmit == "Yes") {
                    v.is_submitted = true;
                }


                return dataAccess.getOPRequestFiles(v.requestId);

            }).then((fileData) => {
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