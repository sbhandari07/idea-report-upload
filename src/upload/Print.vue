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
                    <h2 style="margin-top:25px">NEW PROJECT PROPOSALS FORM</h2>
                </div>
                <div class="col-sm text-right">
                    <img class="align-middle"
                        src="https://hbkuedu.sharepoint.com/sites/Qeeri/projects/SiteAssets/QEERI-RGB.png"
                        style="width:25%" alt="QEERI Logo" />
                </div>
            </div>
            <!-- /print header -->

            <!-- print content (full appraisal detail)-->

            <b-form-group>
                <h4>
                    <span v-if="idea_no != ''" class="badge badge-secondary badge-pill">Project Proposal No : {{ idea_no
                        }}</span>
                </h4>
            </b-form-group>

            <b-row>
                <b-col cols="5"><label class="mr-sm-2" for="inline-form-custom-select-pref">Submission Type
                        :</label>
                    <span style="font-weight: bold;">{{ form.submission_type }}</span>
                </b-col>
            </b-row>

            <b-row v-if="form.submission_type == 'Re-Submission'" style="margin-top:10px">
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Re-Submission
                        Justification / Comment
                        :</label>

                    <div class="text-keep-line-break">
                        {{ justification }}
                    </div>
                </b-col>
            </b-row>

            <b-form-group id="input-group-2" label="Proposal Title :" label-for="input-2" style="margin-top:10px">

                <b-form-input class="form-control" v-model="form.idea" :disabled=true></b-form-input>

            </b-form-group>

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">
                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Brief overview of the project (a non-technical
                        description)</h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ brief_overview }}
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

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">
                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> What need does the proposed research
                        project fulfill?</h6>
                </template>

                <div class="row">
                    <div class="text-keep-line-break">
                        {{ need_idea }}
                    </div>
                </div>
            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> What is the proposed solution?</h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ proposed_solution }}
                    </div>
                </div>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Describe the technical aspects of the
                        project. Do highlight what is new.
                    </h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ technical_aspects }}
                    </div>
                </div>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Detail your primary deliverables and due dates
                        of your proposed idea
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
                            <tr v-for="(item, index) in primary_deliverables" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.deliverable_name }}</td>
                                <td>{{ item.deliverable_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Please provide your thoughts/comments on the
                        prospects of new patents and scientific publications
                    </h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ prospects_new_patents }}
                    </div>
                </div>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> What is your vision of success for this research
                        work?
                    </h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ success_vision }}
                    </div>
                </div>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> What are the compelling reasons for moving ahead
                        with this project?
                    </h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ compelling_reasons }}
                    </div>
                </div>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-task"></span> Provide the top 3 references for your
                        proposal:
                    </h6>
                </template>

                <div class="row">
                    <div class="col-9">
                        <b-table-simple>
                            <b-tbody>
                                <b-tr>
                                    <b-td style="width: 10%; font-weight: bolder">
                                        <span style="color: maroon">Ref 1</span></b-td>

                                    <b-td style="width: 50%">
                                        <div class="text-keep-line-break">
                                            {{ ref1 }}
                                        </div>
                                    </b-td>
                                </b-tr>
                                <b-tr>
                                    <b-td style="width: 10%; font-weight: bolder">
                                        <span style="color: maroon">Ref 2</span></b-td>

                                    <b-td>
                                        <div class="text-keep-line-break">
                                            {{ ref2 }}
                                        </div>
                                    </b-td>
                                </b-tr>
                                <b-tr>
                                    <b-td style="width: 10%; font-weight: bolder">
                                        <span style="color: maroon">Ref 3</span></b-td>

                                    <b-td>
                                        <div class="text-keep-line-break">
                                            {{ ref3 }}
                                        </div>
                                    </b-td>
                                </b-tr>

                            </b-tbody>
                        </b-table-simple>
                        <div class="invalid-feedback" style="display:block" v-if="isOtherError">Atleast 1
                            Reference is mandatory.</div>
                    </div>
                    <div class="col-3"></div>
                </div>

            </b-card>

            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Team members and roles.
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%;">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Name</th>
                                <th class="text-no-wrap">Email</th>
                                <th class="text-no-wrap">Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in collModel" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.name }}</td>
                                <td>{{ item.email }}</td>
                                <td>{{ item.role }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>


            </b-card>

            <br />

            <b-row>
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Estimated Total Project Budget
                        over
                        Project Duration (Amount in
                        QAR) :</label>
                    <b-form-input id="input-5" v-model="form.project_budget" type="text" class="form-control"
                        :disabled=true></b-form-input>
                </b-col>
                <!-- <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Estimated Budget Amount for 2024
                        (Amount
                        in QAR) :</label>
                    <b-form-input id="input-7" v-model="form.current_year_budget" type="text"
                        :disabled=true></b-form-input>

                </b-col> -->
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Total Project Duration (In Years)
                        :</label>
                    <b-form-input id="input-6" v-model="form.project_duration" type="text" class="form-control"
                        :disabled=true></b-form-input>

                </b-col>
            </b-row>
            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Budget Details (Based on Total Project
                        Duration)
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Budget Year</th>
                                <th class="text-no-wrap">OPEX</th>
                                <th class="text-no-wrap">CAPEX</th>
                                <th class="text-no-wrap">Total (OPEX + CAPEX)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in budgetModel" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.year }}</td>
                                <td>
                                    {{ item.opex | toCurrency }}
                                </td>
                                <td>
                                    {{ item.capex | toCurrency }}
                                </td>
                                <td style="text-align: right !important;">{{ rowTotal(item) | toCurrency }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>
            </b-card>

            <!-- <b-row>
                
            </b-row>-->
            <br /> 

            <b-row>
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
            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> List the New Capital Equipment Needed.
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%;">
                        <thead class="thead-dark">
                            <tr >
                                <th class="">S#</th>
                                <th class="text-no-wrap">Equipment Name</th>
                                <th class="text-no-wrap">Required Amount (QAR)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in equipmentModel" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.equipment_name }}</td>
                                <td>{{ item.equipment_amt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>


            </b-card>

            <!-- <b-row>
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">New Capital Equipment
                        needed?</label>

                    <b-form-input id="input-6" v-model="form.new_equipment" type="text" class="form-control"
                        :disabled=true></b-form-input>

                </b-col>
                <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">New Headcount needed?</label>

                    <b-form-input id="input-6" v-model="form.new_headcount" type="text" class="form-control"
                        :disabled=true></b-form-input>

                </b-col>
            </b-row> -->
            <br />

            <b-form-group id="input-group-10" label="Use of In-House QEERI labs? :" label-for="input-10">

                <b-form-input id="input-6" v-model="form.inhouse_labs" type="text" class="form-control"
                    :disabled=true></b-form-input>

            </b-form-group>

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> List the required new positions and, if
                        applicable, provide the expected recruitment date?
                    </h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ new_position }}
                    </div>
                </div>

            </b-card>
            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> List potential collaborators both within and
                        outside of HBKU
                    </h6>
                </template>

                <div class="row">

                    <div class="text-keep-line-break">
                        {{ potential_collab }}
                    </div>
                </div>

            </b-card>
            <br />

            <b-card border-variant="dark" header-bg-variant="light" header-text-variant="black">

                <template #header>
                    <h6 class="mb-0"><span class="oi oi-shield"></span> Detail the impacts or success metrics of
                        your
                        proposed project</h6>
                </template>


                <div class="row">
                    <div class="col-9">
                        <b-table-simple>
                            <b-tbody>
                                <b-tr>
                                    <b-td style="width: 10%; font-weight: bolder">
                                        <span style="color: maroon">KPI 1</span></b-td>

                                    <b-td style="width: 50%">
                                        <div class="text-keep-line-break">
                                            {{ kpi1 }}
                                        </div>
                                    </b-td>
                                </b-tr>
                                <b-tr>
                                    <b-td style="width: 10%; font-weight: bolder">
                                        <span style="color: maroon">KPI 2</span></b-td>

                                    <b-td>
                                        <div class="text-keep-line-break">
                                            {{ kpi2 }}
                                        </div>
                                    </b-td>
                                </b-tr>
                                <b-tr>
                                    <b-td style="width: 10%; font-weight: bolder">
                                        <span style="color: maroon">KPI 3</span></b-td>

                                    <b-td>
                                        <div class="text-keep-line-break">
                                            {{ kpi3 }}
                                        </div>
                                    </b-td>
                                </b-tr>

                            </b-tbody>
                        </b-table-simple>
                    </div>
                    <div class="col-3"></div>
                </div>

            </b-card>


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
            form: {
                submission_type: "",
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
            justification: "",
            brief_overview: "",
            need_idea: "",
            proposed_solution: "",
            technical_aspects: "",
            technical_aspects: "",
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
            .getIdeaByID(v.requestId)
            .then((response) => {

                v.form = JSON.parse(response[0].form);

                v.idea_no = response[0].idea_no;

                v.justification = response[0].justification;

                var kpi = JSON.parse(response[0].kpi);

                var ref = JSON.parse(response[0].ref);

                v.collModel = JSON.parse(response[0].team_member);

                v.brief_overview = response[0].brief_overview;

                v.need_idea = response[0].need_idea;

                v.proposed_solution = response[0].proposed_solution;

                v.technical_aspects = response[0].technical_aspects;

                v.primary_deliverables = JSON.parse(response[0].primary_deliverables);

                v.prospects_new_patents = response[0].prospects_new_patents;

                v.success_vision = response[0].success_vision;

                v.compelling_reasons = response[0].compelling_reasons;

                v.equipmentModel = JSON.parse(response[0].equipment_list);

                v.start_date = response[0].start_date;

                v.end_date = response[0].end_date;

                v.new_position = response[0].new_position;

                v.potential_collab = response[0].potential_collab;

                v.kpi1 = kpi.kpi1;

                v.kpi2 = kpi.kpi2;

                v.kpi3 = kpi.kpi3;

                v.ref1 = ref.ref1;

                v.ref2 = ref.ref2;

                v.ref3 = ref.ref3;

                v.budgetModel = JSON.parse(response[0].budgetData);

                v.objectiveModel = JSON.parse(response[0].projectObjective);

                if (response[0].isSubmit == "Yes") {
                    v.is_submitted = true;
                }


                return dataAccess.getRequestFiles(v.requestId);

            }).then((fileData) => {
                if (fileData.data.d.results.length > 0) {
                    v.existFile = fileData.data.d.results;
                }


                v.show = false;
            });
    } else {
        v.show = false;
    }
}
</script>