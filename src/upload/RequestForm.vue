<template>
    <div>
        <b-container fluid>

            <b-overlay :show="show" rounded="sm">
                <b-row class="border-bottom bg-light p-2">
                    <b-col cols="11">
                        <h3 style="margin-top: 0px; margin-left: 0px"><i class="fa-solid fa-magnifying-glass-chart"></i>
                            Project
                            Proposal
                            Form</h3>
                    </b-col>
                    <b-col><button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                            title="Back">
                            <i class="fa-solid fa-circle-arrow-left"></i> Back
                        </button></b-col>
                </b-row>
                <hr />

                <b-form-group>
                    <h4>
                        <span v-if="idea_no != ''" class="badge badge-secondary badge-pill">Project Proposal No : {{
                idea_no
            }}</span>
                    </h4>
                </b-form-group>

                <div>

                    <b-row>
                        <b-col cols="3"><label class="mr-sm-2" for="inline-form-custom-select-pref">Submission Type
                                :</label>
                            <b-form-radio-group :options="options" name="radio-inline" v-model="form.submission_type"
                                :class="{
                'form-control is-invalid': $v.form.submission_type.$error,
                'form-control is-valid':
                    !$v.form.submission_type.$error && $v.form.submission_type.$dirty,
            }"></b-form-radio-group>
                            <div style="width: 100%;margin-top: 0.25rem;font-size: 80%;color: #dc3545;"
                                v-if="$v.form.submission_type.$error">
                                Select Submission Type.
                            </div>
                        </b-col>
                    </b-row>

                    <b-row v-if="form.submission_type == 'Re-Submission'" style="margin-top:10px">
                        <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Re-Submission
                                Justification / Comment
                                :</label>

                            <b-form-textarea id="textarea" rows="3" v-model="justification"
                                placeholder="Re-Submission Justification/Comments" @input="$v.justification.$touch()"
                                @blur="$v.justification.$touch()" :class="{
                'is-invalid': $v.justification.$error,
                'is-valid': !$v.justification.$error && $v.justification.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.justification.$error">
                                Please Justify.
                            </div>
                        </b-col>
                    </b-row>

                    <b-form-group id="input-group-2" label="Proposal Title :" label-for="input-2"
                        style="margin-top:10px">

                        <b-form-input class="form-control" v-model="form.idea" placeholder="Proposal Title"
                            @input="$v.form.idea.$touch()" @blur="$v.form.idea.$touch()" :class="{
                'is-invalid': $v.form.idea.$error,
                'is-valid': !$v.form.idea.$error && $v.form.idea.$dirty,
            }"></b-form-input>
                        <div class="invalid-feedback" v-if="$v.form.idea.$error">
                            Enter Proposal Title.
                        </div>
                    </b-form-group>

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> Brief overview of the project (a
                                non-technical
                                description)</h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" v-model="brief_overview"
                                placeholder="What is the project, and why would QEERI want to pursue it ?"
                                @input="$v.brief_overview.$touch()" @blur="$v.brief_overview.$touch()" :class="{
                'is-invalid': $v.brief_overview.$error,
                'is-valid': !$v.brief_overview.$error && $v.brief_overview.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.brief_overview.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> List your project's objectives.
                            </h6>
                        </template>

                        <div class="row">

                            <div class="form-inline">
                                <label class="sr-only" for="inline-form-input-name">Objective</label>
                                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                    v-model="objective" style="width:900px"
                                    placeholder="Objective"></b-form-input>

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

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> What need does the proposed research
                                project fulfill?</h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" v-model="need_idea" placeholder=""
                                @input="$v.need_idea.$touch()" @blur="$v.need_idea.$touch()" :class="{
                'is-invalid': $v.need_idea.$error,
                'is-valid': !$v.need_idea.$error && $v.need_idea.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.need_idea.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> What is the proposed solution?</h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="" v-model="proposed_solution"
                                @input="$v.proposed_solution.$touch()" @blur="$v.proposed_solution.$touch()" :class="{
                'is-invalid': $v.proposed_solution.$error,
                'is-valid': !$v.proposed_solution.$error && $v.proposed_solution.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.proposed_solution.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> Describe the technical aspects of the
                                project. Do highlight what is new.
                            </h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="What might be done? How?"
                                v-model="technical_aspects" @input="$v.technical_aspects.$touch()"
                                @blur="$v.technical_aspects.$touch()" :class="{
                'is-invalid': $v.technical_aspects.$error,
                'is-valid': !$v.technical_aspects.$error && $v.technical_aspects.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.technical_aspects.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> Detail your primary deliverables and due
                                dates of your proposed idea
                            </h6>
                        </template>

                        <!-- <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="" v-model="primary_deliverables"
                                @input="$v.primary_deliverables.$touch()" @blur="$v.primary_deliverables.$touch()"
                                :class="{
                'is-invalid': $v.primary_deliverables.$error,
                'is-valid': !$v.primary_deliverables.$error && $v.primary_deliverables.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.primary_deliverables.$error">
                                Please Describe.
                            </div>
                        </div> -->

                        <div class="row">

                            <div class="form-inline">
                                <label class="sr-only" for="inline-form-input-name">Deliverable</label>
                                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                    v-model="deliverable_name" style="width:800px"
                                    placeholder="Deliverable"></b-form-input>

                                <label class="sr-only" for="inline-form-input-name">Due Date</label>
                                <datepicker class="form-control" v-model="deliverable_dt" placeholder="Select date"
                                    style="border: 1px solid black; margin-right:5px">
                                </datepicker>
                            </div>

                            <button @click="addDeliverable()" type="button" class="btn btn-primary btn-sm"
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
                                    <tr v-for="(item, index) in primary_deliverables" :key="index">
                                        <td class="text-muted">{{ index + 1 }}</td>
                                        <td>{{ item.deliverable_name }}</td>
                                        <td>{{ item.deliverable_dt }}</td>
                                        <td class="text-no-wrap">
                                            <button @click="deleteDeliverable(index, item)" v-if="!is_submitted"
                                                class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                                <i class="fa-solid fa-trash-can"></i>
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </b-row>

                        <div class="invalid-feedback" style="display: block" v-if="!$v.primary_deliverables.vMinimum">
                            Atleast 1 Deliverable is mandatory.
                        </div>

                        <div v-if="isDeliverableDel">
                            <b-modal v-model="isDeliverableDel" title="Delete Confirmation" ok-title="Delete"
                                ok-variant="danger" @ok="getDeliverableConfirmation">
                                <p>Are you sure to delete following?</p>
                                <pre>{{ deliverableData.deliverable_name }}</pre>
                            </b-modal>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> Please provide your thoughts/comments on
                                the prospects of new patents and scientific publications
                            </h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="" v-model="prospects_new_patents"
                                @input="$v.prospects_new_patents.$touch()" @blur="$v.prospects_new_patents.$touch()"
                                :class="{
                'is-invalid': $v.prospects_new_patents.$error,
                'is-valid': !$v.prospects_new_patents.$error && $v.prospects_new_patents.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.prospects_new_patents.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> What is your vision of success for this
                                research work?
                            </h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="" v-model="success_vision"
                                @input="$v.success_vision.$touch()" @blur="$v.success_vision.$touch()" :class="{
                'is-invalid': $v.success_vision.$error,
                'is-valid': !$v.success_vision.$error && $v.success_vision.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.success_vision.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> What are the compelling reasons for
                                moving ahead with this project?
                            </h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3"
                                placeholder="What are the few high impact reasons for moving ahead with this project?"
                                v-model="compelling_reasons" @input="$v.compelling_reasons.$touch()"
                                @blur="$v.compelling_reasons.$touch()" :class="{
                'is-invalid': $v.compelling_reasons.$error,
                'is-valid': !$v.compelling_reasons.$error && $v.compelling_reasons.$dirty,
            }"></b-form-textarea>
                            <div class="invalid-feedback" v-if="$v.compelling_reasons.$error">
                                Please Describe.
                            </div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-task"></span> Share the 3 most relevant journal articles
                                related to your proposed project:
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
                                                <b-form-input v-model="ref1" placeholder="Enter Ref 1"></b-form-input>
                                            </b-td>
                                        </b-tr>
                                        <b-tr>
                                            <b-td style="width: 10%; font-weight: bolder">
                                                <span style="color: maroon">Ref 2</span></b-td>

                                            <b-td>
                                                <b-form-input v-model="ref2" placeholder="Enter Ref 2"></b-form-input>
                                            </b-td>
                                        </b-tr>
                                        <b-tr>
                                            <b-td style="width: 10%; font-weight: bolder">
                                                <span style="color: maroon">Ref 3</span></b-td>

                                            <b-td>
                                                <b-form-input v-model="ref3" placeholder="Enter Ref 3"></b-form-input>
                                            </b-td>
                                        </b-tr>

                                    </b-tbody>
                                </b-table-simple>
                                <div class="invalid-feedback" style="display:block" v-if="isrefError">Atleast 1
                                    Reference is mandatory.</div>
                            </div>
                            <div class="col-3"></div>
                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> Team members and roles.
                            </h6>
                        </template>

                        <div class="row">

                            <div class="form-inline">
                                <label class="sr-only" for="inline-form-input-name">Name</label>
                                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="name"
                                    placeholder="Name"></b-form-input>

                                <label class="sr-only" for="inline-form-input-username">Email</label>
                                <b-input-group prepend="@" class="mb-2 mr-sm-2 mb-sm-0">
                                    <b-form-input id="inline-form-input-username" placeholder="Email"
                                        v-model="email"></b-form-input>
                                </b-input-group>

                                <label class="sr-only" for="inline-form-input-name">Role</label>
                                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="role"
                                    placeholder="Role"></b-form-input>
                            </div>

                            <button @click="addMember()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Team Member
                            </button>
                        </div>

                        <!-- sample form -->
                        <div v-if="formParams.showForm">
                            <b-modal v-model="formParams.showForm" size="sm" title="Team Member Form"
                                @cancel="cancelSaveHandler" @ok="saveForm" :no-close-on-backdrop="true">
                                <div class="container">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <TMForm :sourceModel="formParams.modelItem" :mode="formParams.mode" />
                                        </div>
                                    </div>
                                </div>
                            </b-modal>
                        </div>
                        <!-- sample form -->

                        <!-- Delete confirmation modal -->
                        <div v-if="deleteParams.show">
                            <b-modal v-model="deleteParams.show" title="Delete Confirmation" ok-title="Delete"
                                ok-variant="danger" @cancel="deleteReset" @ok="deleteHandler">
                                <p>Are you sure to delete following ?</p>
                                <pre>{{ deleteParams.sourceDeleteItem.name }}</pre>
                            </b-modal>
                        </div>
                        <!-- Delete confirmation modal [end]-->

                        <b-row>
                            <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                                <thead class="thead-dark">
                                    <tr>
                                        <th class="">S#</th>
                                        <th class="text-no-wrap">Name</th>
                                        <th class="text-no-wrap">Email</th>
                                        <th class="text-no-wrap">Role</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(item, index) in collModel" :key="index">
                                        <td class="text-muted">{{ index + 1 }}</td>
                                        <td>{{ item.name }}</td>
                                        <td>{{ item.email }}</td>
                                        <td>{{ item.role }}</td>
                                        <td class="text-no-wrap">
                                            <!-- <button @click="showEditItemForm(index)" type="button" v-if="!is_submitted"
                                                class="btn btn-outline-secondary btn-sm mr-1" title="Edit">
                                                <i class="fa-solid fa-square-pen"></i>
                                            </button> -->
                                            <button @click="deleteConfirmationHandler(index)" v-if="!is_submitted"
                                                class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                                <i class="fa-solid fa-trash-can"></i>
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </b-row>


                    </b-card>

                    <br />

                    <b-row>
                        <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Estimated Total Project
                                Budget
                                over
                                Project Duration (Amount in
                                QAR) :</label>
                            <!-- <b-form-input id="input-5" v-model="form.project_budget" type="text" class="form-control"
                                :formatter="formatter" placeholder="Enter Estimated Total Project Budget"
                                :disabled="form.isExist"></b-form-input> -->

                            <CurrencyInput v-model="form.project_budget" class="form-control"
                                :options="{ currency: 'EUR', currencyDisplay: 'hidden' }" />
                            <!-- <div class="invalid-feedback" v-if="$v.form.project_budget.$error">
              Please enter Estimated Total Project Budget.
            </div> -->
                        </b-col>
                        <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Total Project Duration (In
                                Years)
                                :</label>
                            <b-form-input id="input-6" v-model="form.project_duration" type="number" min="1"
                                @blur="$v.form.project_duration.$touch()" class="form-control" :class="{
                'is-invalid': $v.form.project_duration.$error,
                'is-valid':
                    !$v.form.project_duration.$error &&
                    $v.form.project_duration.$dirty,
            }" :disabled="form.isExist" placeholder="Enter Project Duration"></b-form-input>
                            <div class="invalid-feedback" v-if="$v.form.project_duration.$error">
                                Please enter Project Duration.
                            </div>
                        </b-col>
                        <!-- <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">Estimated Budget Amount for
                                2024
                                (Amount
                                in QAR) :</label>                            

                            <CurrencyInput v-model="form.current_year_budget" class="form-control"
                                :options="{ currency: 'EUR', currencyDisplay: 'hidden' }"
                                @blur="$v.form.current_year_budget.$touch()" :class="{
                'is-invalid': $v.form.current_year_budget.$error,
                'is-valid':
                    !$v.form.current_year_budget.$error &&
                    $v.form.current_year_budget.$dirty,
            }" />


                            <div class="invalid-feedback" v-if="$v.form.current_year_budget.$error">
                                Please enter Estimated Budget Amount for 2025.
                            </div>
                        </b-col> -->
                    </b-row>
                    <br />

                    <!-- <b-row>

                    </b-row>
                    <br /> -->

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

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
                                            <CurrencyInput v-model="item.opex" class="form-control"
                                                :options="{ currency: 'EUR', currencyDisplay: 'hidden' }" />
                                        </td>
                                        <td>
                                            <CurrencyInput v-model="item.capex" class="form-control"
                                                :options="{ currency: 'EUR', currencyDisplay: 'hidden' }" />
                                        </td>
                                        <td style="text-align: right !important;">{{ rowTotal(item) | toCurrency }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </b-row>

                    </b-card>
                    <br />

                    <b-row>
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


                    </b-row>

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> List the New Capital Equipment Needed.
                            </h6>
                        </template>

                        <div class="row">

                            <div class="form-inline">
                                <label class="sr-only" for="inline-form-input-name">Equipment Name</label>
                                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                    v-model="equipment_name" style="width:500px"
                                    placeholder="Equipment Name"></b-form-input>

                                <label class="sr-only" for="inline-form-input-name">Required Amount (QAR)</label>
                                <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                    v-model="equipment_amt" type="number" min="1"
                                    placeholder="Required Amount (QAR)"></b-form-input>
                            </div>

                            <button @click="addEquipment()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Equipment
                            </button>
                        </div>

                        <b-row>
                            <table class="table table-bordered table-sm" style="margin-top: 10px; width:50%">
                                <thead class="thead-dark">
                                    <tr>
                                        <th class="">S#</th>
                                        <th class="text-no-wrap">Equipment Name</th>
                                        <th class="text-no-wrap">Required Amount (QAR)</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(item, index) in equipmentModel" :key="index">
                                        <td class="text-muted">{{ index + 1 }}</td>
                                        <td>{{ item.equipment_name }}</td>
                                        <td>{{ item.equipment_amt }}</td>
                                        <td class="text-no-wrap">
                                            <button @click="deleteEquipment(index, item)" v-if="!is_submitted"
                                                class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                                <i class="fa-solid fa-trash-can"></i>
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </b-row>

                        <div v-if="isEquipDel">
                            <b-modal v-model="isEquipDel" title="Delete Confirmation" ok-title="Delete"
                                ok-variant="danger" @ok="getEquipConfirmation">
                                <p>Are you sure to delete following?</p>
                                <pre>{{ deleteData.equipment_name }}</pre>
                            </b-modal>
                        </div>

                    </b-card>
                    <!-- <b-row>
                        <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">New Capital Equipment
                                needed?</label>
                            <b-form-select id="input-8" v-model="form.new_equipment"
                                @input="$v.form.new_equipment.$touch()" @blur="$v.form.new_equipment.$touch()" :class="{
                'is-invalid': $v.form.new_equipment.$error,
                'is-valid':
                    !$v.form.new_equipment.$error && $v.form.new_equipment.$dirty,
            }" :disabled="form.isExist">
                                <template v-slot:first>
                                    <option value>Choose...</option>
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </template>
                            </b-form-select>
                            <div class="invalid-feedback" v-if="$v.form.new_equipment.$error">
                                Please choose New Capital Equipment needed.
                            </div>
                        </b-col>
                        <b-col><label class="mr-sm-2" for="inline-form-custom-select-pref">New Headcount needed?</label>
                            <b-form-select id="input-9" v-model="form.new_headcount"
                                @input="$v.form.new_headcount.$touch()" @blur="$v.form.new_headcount.$touch()" :class="{
                'is-invalid': $v.form.new_headcount.$error,
                'is-valid':
                    !$v.form.new_headcount.$error && $v.form.new_headcount.$dirty,
            }" :disabled="form.isExist">
                                <template v-slot:first>
                                    <option value>Choose...</option>
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </template>
                            </b-form-select>
                            <div class="invalid-feedback" v-if="$v.form.new_equipment.$error">
                                Please choose New Headcount needed.
                            </div>
                        </b-col>
                    </b-row> -->
                    <br />

                    <b-form-group id="input-group-10" label="Use of In-House QEERI labs? :" label-for="input-10">
                        <b-form-select id="input-8" v-model="form.inhouse_labs" @input="$v.form.inhouse_labs.$touch()"
                            @blur="$v.form.inhouse_labs.$touch()" :class="{
                'is-invalid': $v.form.inhouse_labs.$error,
                'is-valid':
                    !$v.form.inhouse_labs.$error && $v.form.inhouse_labs.$dirty,
            }" :disabled="form.isExist">
                            <template v-slot:first>
                                <option value>Choose...</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </template>
                        </b-form-select>
                        <div class="invalid-feedback" v-if="$v.form.inhouse_labs.$error">
                            Please choose Use of In-House QEERI labs.
                        </div>
                    </b-form-group>



                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> List the required new positions and, if
                                applicable, provide the expected recruitment date?
                            </h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="Highlight role and tasks"
                                v-model="new_position"></b-form-textarea>

                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

                        <template #header>
                            <h6 class="mb-0"><span class="oi oi-target"></span> List potential collaborators both within
                                and outside of HBKU
                            </h6>
                        </template>

                        <div class="row">

                            <b-form-textarea id="textarea" rows="3" placeholder="Highlight role and contributions"
                                v-model="potential_collab"></b-form-textarea>

                        </div>

                    </b-card>

                    <br />

                    <b-card bg-variant="light" border-variant="info" header-bg-variant="info"
                        header-text-variant="white">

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
                                                <b-form-input v-model="kpi1"></b-form-input>
                                            </b-td>
                                        </b-tr>
                                        <b-tr>
                                            <b-td style="width: 10%; font-weight: bolder">
                                                <span style="color: maroon">KPI 2</span></b-td>

                                            <b-td>
                                                <b-form-input v-model="kpi2"></b-form-input>
                                            </b-td>
                                        </b-tr>
                                        <b-tr>
                                            <b-td style="width: 10%; font-weight: bolder">
                                                <span style="color: maroon">KPI 3</span></b-td>

                                            <b-td>
                                                <b-form-input v-model="kpi3"></b-form-input>
                                            </b-td>
                                        </b-tr>

                                    </b-tbody>
                                </b-table-simple>
                                <div class="invalid-feedback" style="display:block" v-if="isOtherError">Atleast 1
                                    KPI is mandatory.</div>
                            </div>
                            <div class="col-3"></div>
                        </div>

                    </b-card>


                    <br />

                    <h5>Attachment (if applicable, add budget information, journal articles etc related to the project)</h5>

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
                            <a target="_blank"
                                :href="'https://hbkuedu.sharepoint.com/sites/Qeeri' + f.ServerRelativeUrl">
                                {{ f.FileName }}
                            </a>

                            <button @click="deleteAttachment(f)" class="btn btn-sm btn-secondary ml-2"
                                v-if="!is_submitted">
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

                </div>

                <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                    v-if="$v.$error || isOtherError || isrefError">Make sure all mandatory fields (Marked with red) are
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

    if (!_.isArray(this.primary_deliverables) || this.primary_deliverables.length === 0) {
        return false;
    } else {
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
            deliverable_name: "",
            deliverable_dt: "",

            isDeliverableDel: false,
            deliverableData: null,
            deliverableIndex: null,

            objective: "",
            isobjectiveDel: false,
            objectiveData: null,
            objectiveIndex: null,
        }
    },
    validations: {
        justification: {
            required: requiredIf(function (vm) {
                return vm.form.submission_type == "Re-Submission";
            }),
        },
        brief_overview: {
            required,
        },
        need_idea: {
            required,
        },
        proposed_solution: {
            required,
        },
        technical_aspects: {
            required,
        },
        primary_deliverables: { vMinimum },
        // primary_deliverables: {
        //     required,
        // },
        prospects_new_patents: {
            required,
        },
        success_vision: {
            required,
        },
        compelling_reasons: {
            required,
        },
        start_date: {
            required,
        },
        end_date: {
            required,
        },
        form: {
            submission_type: {
                required,
            },
            idea: {
                required,
            },
            project_duration: {
                required,
            },
           // current_year_budget: {
           //     required,
           // },
            // new_equipment: {
            //     required,
            // },
            // new_headcount: {
            //     required,
            // },
            inhouse_labs: {
                required,
            },
        },
    },
    watch: {
        "form.project_duration": function () {

            var oldBudget = _.cloneDeep(this.budgetModel);
            this.budgetModel = [];

            var currentTime = new Date()

            var year = currentTime.getFullYear();

            for (var i = 1; i <= this.form.project_duration; i++) {

                if (i > 1) {
                    year++;
                }

                var newArray = [];

                if (oldBudget) {

                    newArray = oldBudget.filter(function (el) {
                        return el.year == year;
                    });

                }


                var budget = {}

                if (newArray.length > 0) {
                    budget = {
                        year: year,
                        opex: newArray[0].opex,
                        capex: newArray[0].capex,
                    }

                }
                else {

                    budget = {
                        year: year,
                        opex: null,
                        capex: null,
                    }

                }

                this.budgetModel.push(budget);
            }
        }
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
        deleteEquipment(index, data) {
            this.isEquipDel = true;
            this.deleteData = data;
            this.deleteIndex = index;
        },
        getEquipConfirmation() {

            this.equipmentModel.splice([this.deleteIndex], 1);
            this.isEquipDel = false;
            this.deleteData = null;
            this.deleteIndex = null;
        },
        deleteDeliverable(index, data) {
            this.isDeliverableDel = true;
            this.deliverableData = data;
            this.deliverableIndex = index;
        },
        getDeliverableConfirmation() {

            this.primary_deliverables.splice([this.deliverableIndex], 1);
            this.isDeliverableDel = false;
            this.deliverableData = null;
            this.deliverableIndex = null;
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

            if (this.name || this.email || this.role) {

                var member = {
                    name: this.name,
                    email: this.email,
                    role: this.role,
                }

                this.collModel.push(member);

                this.name = "";
                this.email = "";
                this.role = "";
            }
        },
        addEquipment() {

            if (this.equipment_name || this.equipment_amt) {

                var equipment = {
                    equipment_name: this.equipment_name,
                    equipment_amt: this.equipment_amt,
                }

                this.equipmentModel.push(equipment);

                this.equipment_name = "";
                this.equipment_amt = "";
            }
        },
        addDeliverable() {

            if (this.deliverable_name || this.deliverable_dt) {

                var deliverable = {
                    deliverable_name: this.deliverable_name,
                    deliverable_dt: this.deliverable_dt,
                }

                this.primary_deliverables.push(deliverable);

                this.deliverable_name = "";
                this.deliverable_dt = "";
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
        async _savePending() {
            for (const item of this.files) {
                await dataAccess.saveAttachment(this.requestId, item);
            }
        },
        draft() {
            this.show = true;


            var kpi = {
                kpi1: this.kpi1,
                kpi2: this.kpi2,
                kpi3: this.kpi3,
            }

            var ref = {
                ref1: this.ref1,
                ref2: this.ref2,
                ref3: this.ref3,
            }

            dataAccess
                .getAllIdeaList()
                .then((data) => {

                    var idea_no = "";

                    if (!this.idea_no) {

                        idea_no =
                            "QE-PJS-2024-" +
                            String(data.length + 1).padStart(4, "0");

                    }
                    else {
                        idea_no = this.idea_no;
                    }

                    dataAccess
                        .createUpdateIdea(this.requestId, this.form.idea, JSON.stringify(this.form), this.brief_overview, this.need_idea, this.proposed_solution, this.technical_aspects,
                            JSON.stringify(this.primary_deliverables),
                            this.prospects_new_patents,
                            this.success_vision,
                            this.compelling_reasons,
                            this.start_date,
                            this.end_date,
                            JSON.stringify(this.equipmentModel),
                            this.new_position,
                            this.potential_collab,
                            JSON.stringify(kpi), JSON.stringify(ref), JSON.stringify(this.collModel), "No", idea_no, this.justification,
                            JSON.stringify(this.budgetModel),
                            JSON.stringify(this.objectiveModel)
                        )
                        .then((response) => {

                            if (response.status === 201) {
                                this.requestId = response.data.d.Id;
                            }

                            return this._savePending();

                        }).then((success) => {
                            return dataAccess.getRequestFiles(this.requestId);


                        }).then((fileData) => {
                            if (fileData.data.d.results.length > 0) {
                                this.existFile = fileData.data.d.results;
                            }
                            this.$refs["file-input"].reset();

                            this.files = [];

                            toastSavedSuccess(this, "Succcesfully saved form in draft mode");

                            this.show = false;
                        });
                });
        },
        submission() {
            this.form.showSucess = false;
            this.isOtherError = false;
            this.isrefError = false;
            this.$v.$touch();
            // this.$v.form.idea.$touch();

            if (this.$v.$invalid) {
                return;
            } else {
                this.show = true;

                if (!this.kpi1 && !this.kpi1 && !this.kpi1) {

                    this.isOtherError = true;
                    this.show = false;
                    return;

                }

                if (!this.ref1 && !this.ref2 && !this.ref3) {

                    this.isrefError = true;
                    this.show = false;
                    return;

                }

                var kpi = {
                    kpi1: this.kpi1,
                    kpi2: this.kpi2,
                    kpi3: this.kpi3,
                }

                var ref = {
                    ref1: this.ref1,
                    ref2: this.ref2,
                    ref3: this.ref3,
                }
                dataAccess
                    .getAllIdeaList()
                    .then((data) => {

                        var idea_no = "";

                        if (!this.idea_no) {

                            idea_no =
                                "QE-PJS-2024-" +
                                String(data.length + 1).padStart(4, "0");

                        }
                        else {
                            idea_no = this.idea_no;
                        }

                        dataAccess
                            .createUpdateIdea(this.requestId, this.form.idea, JSON.stringify(this.form), this.brief_overview, this.need_idea, this.proposed_solution, this.technical_aspects,
                                JSON.stringify(this.primary_deliverables),
                                this.prospects_new_patents,
                                this.success_vision,
                                this.compelling_reasons,
                                this.start_date,
                                this.end_date,
                                JSON.stringify(this.equipmentModel),
                                this.new_position,
                                this.potential_collab,
                                JSON.stringify(kpi), JSON.stringify(ref), JSON.stringify(this.collModel), "Yes", idea_no, this.justification,
                                JSON.stringify(this.budgetModel),
                                JSON.stringify(this.objectiveModel))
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
                .deleteAttachment(this.requestId, item.FileName)
                .then((sampleContent) => {
                    return dataAccess.getRequestFiles(this.requestId);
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
        LoadForm(this);
    }
}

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
                v.$refs["file-input"].reset();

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