<!--
This is common printable component
-->
<template>
    <div class="container-fluid">

        
        <b-overlay :show="show" rounded="sm">
            <p class="print-hidden text-center">
                <button class="btn btn-primary" onclick="window.print()">
                    <span class="oi oi-print" aria-hidden="true"></span>
                    Click here to print
                </button>

                <button class="btn btn-secondary ml-2" @click="$router.go(-1)">
                    <span class="oi oi-arrow-circle-left"></span>
                    Go Back
                </button>
            </p>

            <!-- print header -->
            <div class="row border-bottom mb-5">
                <div class="col-sm">
                    <h2 style="margin-top:25px">ONGOING PROJECT FORM - ACTIVITY 2024</h2>
                </div>
                <div class="col-sm text-right">
                    <img class="align-middle"
                        src="https://hbkuedu.sharepoint.com/sites/Qeeri/projects/SiteAssets/QEERI-RGB.png"
                        style="width:25%" alt="QEERI Logo" />
                </div>
            </div>
            <!-- /print header -->

            <!-- print content (full appraisal detail)-->



            <b-form-group id="input-group-2" label="Category :" label-for="input-2" style="margin-top:10px">

                <b-form-input class="form-control" v-if="project" v-model="project.Title" :disabled=true></b-form-input>

            </b-form-group>

            <b-form-group id="input-group-33" label="Specify Other Category :" label-for="input-33" v-if="project.Title == 'Other'" style="margin-top:10px">

                <b-form-input class="form-control"  v-model="other_category" :disabled=true></b-form-input>

            </b-form-group>

            <b-form-group id="input-group-26" label="Specific Project Title (If Applicable) :" label-for="input-26"
                style="margin-top:10px">

                <b-form-input class="form-control" v-if="applicable_project" v-model="applicable_project"
                    :disabled=true></b-form-input>

            </b-form-group>

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">
                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Project Brief</h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ project_brief }}
                    </div>
                </div>
            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> List your project's objectives.
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Objective</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in objectiveModel" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.objective }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

            </b-card>

            <br />

            <!-- <b-row>
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Total Project Duration (In Years)
                        :</label>
                    <b-form-input id="input-6" v-model="project_duration" type="text" class="form-control"
                        :disabled=true></b-form-input>

                </b-col>
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Project Start Date <i
                            class="fa-solid fa-calendar-days"></i>
                        :</label>
                    <b-form-input id="input-6" v-model="start_date" type="text" class="form-control"
                        :disabled=true></b-form-input>

                </b-col>
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Project End Date
                        <i class="fa-solid fa-calendar-days"></i>:</label>
                    <b-form-input id="input-6" v-model="end_date" type="text" class="form-control"
                        :disabled=true></b-form-input>

                </b-col>
            </b-row>
            <br /> -->

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Existing Team Members
                    </h6>
                </template>


                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Name</th>
                                <th class="text-no-wrap">Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in team_member" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.member }}</td>
                                <td>{{ item.role }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

            </b-card>
            <br />

            <b-row>
                <b-col>
                    <label style="font-weight: bolder; color: darkred">
                        Source of Funding
                    </label>
                    <b-form-input class="form-control" v-model="source" :disabled=true></b-form-input>
                </b-col>
            </b-row>
            <br />

            <b-row v-if="source == 'External' || source == 'Both'">
                <b-col>
                    <label style="font-weight: bolder; color: darkred">
                        Source Details
                    </label>
                    <div class="text-keep-line-break">
                        {{ source_details }}
                    </div>
                </b-col>
            </b-row>
            <br />


            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Detail your Deliverables by June 2024
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Deliverable</th>
                                <th class="text-no-wrap">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in colldeliverables_1" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.deliverable1_name }}</td>
                                <td>{{ item.deliverable1_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Detail your Deliverables by December 2024
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Deliverable</th>
                                <th class="text-no-wrap">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in colldeliverables_2" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.deliverable2_name }}</td>
                                <td>{{ item.deliverable2_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

            </b-card>

            <br />

            <b-row>
                <b-col>
                    <label style="font-weight: bolder; color: darkred">
                        Comments
                    </label>
                    <div class="text-keep-line-break">
                        {{ comments }}
                    </div>
                </b-col>
            </b-row>

            <br />

            <!-- signature section -->
            <table class="table table-bordered mt-5" style="margin-top:5px !important; border: 1px solid black;">
                <thead>
                    <tr class="thead-light">
                        <th colspan="3">Signature Section</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="height:175px;"></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="text-center text-muted">(Preparer Signature)</td>
                        <td class="text-center text-muted">(Reviewer Signature)</td>
                        <td class="text-center text-muted">(SRD/ED Signature)</td>
                    </tr>
                </tbody>
            </table>
            <template #overlay>
                <div class="text-center">
                    <b-icon icon="stopwatch" font-scale="3" animation="cylon"></b-icon>
                    <p id="cancel-label">Please wait...</p>
                </div>
            </template>
        </b-overlay>
    </div>
</template>
<style>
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
    border: 1.3px solid black !important;
    border-radius: 0.25rem;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.mb-0,
.my-0 {
    margin-bottom: 0 !important;
    color: black;
    /* font-size: 16px; */
    font-weight: bold;
}

.bg-light {
    background-color: #e9ecef !important;
}
</style>
<script>
import dataAccess from "@/data_access/BLL";

export default {
    components: {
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
            project: null,
            other_category: "",
            project_brief: "",
            project_duration: "",
            start_date: "",
            end_date: "",
            colldeliverables_1: [],
            colldeliverables_2: [],
            team_member: [],
            requestId: 0,
            collModel: [],
            equipmentModel: [],
            primary_deliverables: [],
            budgetModel: [],
            objectiveModel: [],
            isOtherError: false,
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
            idea_no: ""
        }
    },
    mounted() {
        LoadForm(this);
    },
    methods: {
        rowTotal(item) {
            if (item.opex || item.opex) {
                return Number(item.opex) + Number(item.capex);
            }
            else {
                return 0;
            }
        },
    }
};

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
</script>