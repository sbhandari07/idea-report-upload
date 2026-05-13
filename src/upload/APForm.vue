<template>
    <div>
        <b-container fluid>

            <b-overlay :show="show" rounded="sm">
                <b-row class="border-bottom bg-light p-2">
                    <b-col cols="11">
                        <h3 style="margin-top: 0px; margin-left: 0px"><i class="fa-solid fa-magnifying-glass-chart"></i>
                            Project Report Form 2024</h3>
                    </b-col>
                    <b-col><button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                            title="Back">
                            <i class="fa-solid fa-circle-arrow-left"></i> Back
                        </button></b-col>
                </b-row>
                <hr />

                <b-form-group id="input-group-5" label="Project Title:" label-for="input-3">

                    <b-form-input class="form-control" v-if="project" v-model="project" :disabled=true></b-form-input>

                </b-form-group>

                <b-form-group id="input-group-5" label="Category:" label-for="input-cat">

                    <b-form-input class="form-control" v-if="project" v-model="category" :disabled=true></b-form-input>

                </b-form-group>


                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Review of Project Performance Against
                            Targets or Deliverables
                        </h6>
                    </template>

                    <table class="table table-bordered table-sm">
                        <thead class="thead-dark">
                            <th>Deliverable No.</th>
                            <th>Deliverable Name</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Progress Made / Updates</th>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in collDeliverable" :key="index">
                                <td style="width: 6%">{{ index + 1 }}</td>
                                <td style="width: 30%">{{ item.deliverable1_name }}</td>
                                <td style="width: 10%">
                                    <span v-if="item.deliverable1_dt !== ''"> {{ item.deliverable1_dt }}</span>
                                    <span id="delblank" v-if="item.deliverable1_dt == ''"> 2024-06-30</span>
                                </td>
                                <td style="width: 10%">

                                    <b-form-select v-model="item.status" id="input-3">
                                        <b-form-select-option value="Not Started">Not Started</b-form-select-option>
                                        <b-form-select-option value="In Progress">In Progress</b-form-select-option>
                                        <b-form-select-option value="Completed">Completed</b-form-select-option>
                                        <b-form-select-option value="Suspended">Suspended</b-form-select-option>
                                    </b-form-select>
                                </td>
                                <td style="width: 44%">
                                    <textarea v-model="item.updates" class="form-control" rows="3"
                                        placeholder=""></textarea>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="invalid-feedback" style="display: block" v-if="!$v.collDeliverable.vDelStatus">
                        Update status for all Deliverables.
                    </div>

                </b-card>

                <b-row style="margin-top: 10px;">
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Overall Project Progress Summary *
                        </label>
                        <div class="input-group">
                            <b-form-textarea id="textarea" rows="3" v-model="project_summary"
                                @input="$v.project_summary.$touch()" @blur="$v.project_summary.$touch()" :class="{
                'is-invalid': $v.project_summary.$error,
                'is-valid': !$v.project_summary.$error && $v.project_summary.$dirty,
            }">
                            </b-form-textarea>
                            <div class="invalid-feedback" style="font-size: x-large;" v-if="$v.project_summary.$error">
                                Please Describe.
                            </div>
                        </div>
                    </b-col>
                </b-row>

                <b-row>
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Comment on Team Performance
                        </label>
                        <div class="input-group">
                            <b-form-textarea id="textarea" rows="3" v-model="team_performance">
                            </b-form-textarea>
                        </div>
                    </b-col>
                </b-row>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Publication Details
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline" style="width:100%">
                            <label class="sr-only" for="inline-form-input-name">Author Names</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="author_names" style="width:20%" placeholder="Author Names"></b-form-input>


                            <label class="sr-only" for="inline-form-input-name">Publication Title</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="publication_title" style="width:35%"
                                placeholder="Publication Title"></b-form-input>


                            <label class="sr-only" for="inline-form-input-name">Journal Name</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="journal_name" style="width:20%" placeholder="Journal Name"></b-form-input>

                            <label class="sr-only" for="inline-form-input-name">Publication Date</label>
                            <datepicker class="form-control" v-model="publication_date" placeholder="Publication Date"
                                style="border: 1px solid black; margin-right:5px">
                            </datepicker>

                            <button @click="addPublication()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Publication
                            </button>

                        </div>


                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isPublicationError">
                        Please enter Publication Title.
                    </div>

                    <b-row>
                        <table v-if="collPublication.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:100%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Author Names</th>
                                    <th class="text-no-wrap">Publication Title</th>
                                    <th class="text-no-wrap">Journal Name</th>
                                    <th class="text-no-wrap">Publication Date</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collPublication" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.author_names }}</td>
                                    <td>{{ item.publication_title }}</td>
                                    <td>{{ item.journal_name }}</td>
                                    <td>{{ item.publication_date }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deletePublication(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isPublicationDel">
                        <b-modal v-model="isPublicationDel" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getPublicationConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ publicationData.publication_title }}</pre>
                        </b-modal>
                    </div>
                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Invention Disclosures or Patents
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline" style="width:100%">
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="inventor_names" style="width:20%" placeholder="Inventor Names"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="ip_name"
                                style="width:20%" placeholder="Name of IP"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="ip_ref_no"
                                style="width:20%" placeholder="IP Ref Number"></b-form-input>

                            <datepicker class="form-control" v-model="filed_date" placeholder="Date Filed"
                                style="border: 1px solid black; margin-right:5px">
                            </datepicker>

                            <datepicker class="form-control" v-model="elected_date" placeholder="Date Elected"
                                style="border: 1px solid black; margin-right:5px">
                            </datepicker>

                            <datepicker class="form-control" v-model="granted_date" placeholder="Date Granted"
                                style="border: 1px solid black; margin-right:5px">
                            </datepicker>

                        </div>

                    </div>
                    <div class="row" style="margin-top: 20px;">
                        <div class="form-inline" style="width:100%;align-items: flex-start;">
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="funding_name" style="width:20%" placeholder="Funding Name"></b-form-input>
                            <b-form-textarea id="textarea" style="width:35%;margin-right:5px" rows="3"
                                v-model="application_description" placeholder="Application Description">
                            </b-form-textarea>
                            <button @click="addInvention()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Invention/Patents
                            </button>
                        </div>
                    </div>
                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isInventionError">
                        Please enter IP Ref Number.
                    </div>

                    <b-row>
                        <table v-if="collInvention.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:100%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Inventor Names</th>
                                    <th class="text-no-wrap">Name of IP</th>
                                    <th class="text-no-wrap">IP Ref Number</th>
                                    <th class="text-no-wrap">Date Filed</th>
                                    <th class="text-no-wrap">Date Elected</th>
                                    <th class="text-no-wrap">Date Granted</th>
                                    <th class="text-no-wrap">Funding Name</th>
                                    <th class="text-no-wrap">Application Description</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collInvention" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.inventor_names }}</td>
                                    <td>{{ item.ip_name }}</td>
                                    <td>{{ item.ip_ref_no }}</td>
                                    <td>{{ item.filed_date }}</td>
                                    <td>{{ item.elected_date }}</td>
                                    <td>{{ item.granted_date }}</td>
                                    <td>{{ item.funding_name }}</td>
                                    <td>{{ item.application_description }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteInvention(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isInventionDel">
                        <b-modal v-model="isInventionDel" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getInventionConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ inventionData.ip_ref_no }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Systems and Products
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline" style="width:100%;align-items: flex-start;">
                            <label class="sr-only" for="inline-form-input-name">Name</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="system_name"
                                style="width:20%" placeholder="Name of Systems/Products"></b-form-input>

                            <label class="sr-only" for="inline-form-input-name">Developed Year</label>
                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="system_year"
                                style="width:10%" placeholder="Developed Year"></b-form-input>

                            <b-form-textarea id="textarea" style="width:30%;margin-right:5px" rows="3"
                                v-model="system_description" placeholder="Application Description">
                            </b-form-textarea>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="system_beneficiary" style="width:20%" placeholder="Beneficiary"></b-form-input>

                            <b-form-select v-model="system_status" id="input-3" style="margin-right:5px">
                                <b-form-select-option value="">Status</b-form-select-option>
                                <b-form-select-option value="Piloted">Piloted</b-form-select-option>
                                <b-form-select-option value="Established">Established</b-form-select-option>
                                <b-form-select-option value="Sold">Sold</b-form-select-option>
                                <b-form-select-option value="Abandoned">Abandoned</b-form-select-option>
                            </b-form-select>

                            <button @click="addSystem()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Systems/Products
                            </button>
                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isSystemError">
                        Please enter Name of Systems/Products.
                    </div>

                    <b-row>
                        <table v-if="collSystem.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:100%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Name of Systems/Products</th>
                                    <th class="text-no-wrap">Developed Year</th>
                                    <th class="text-no-wrap">Application Description</th>
                                    <th class="text-no-wrap">Beneficiary</th>
                                    <th class="text-no-wrap">Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collSystem" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.system_name }}</td>
                                    <td>{{ item.system_year }}</td>
                                    <td>{{ item.system_description }}</td>
                                    <td>{{ item.system_beneficiary }}</td>
                                    <td>{{ item.system_status }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteSystem(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isSystemDel">
                        <b-modal v-model="isSystemDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                            @ok="getSystemConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ systemData.system_name }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Service or Consulting Details
                        </h6>
                    </template>

                    <div class="row">

                        <div class="form-inline" style="width:100%;align-items: flex-start;">

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="service_name" style="width:20%"
                                placeholder="Stakeholder/Customer Name"></b-form-input>

                            <b-form-textarea id="textarea" style="width:25%;margin-right:5px" rows="3"
                                v-model="service_description" placeholder="Service Description">
                            </b-form-textarea>

                            <b-form-select v-model="link_project" id="input-3" style="margin-right:5px;width:10%">
                                <b-form-select-option value="">Link to project</b-form-select-option>
                                <b-form-select-option value="Yes">Yes</b-form-select-option>
                                <b-form-select-option value="No">No</b-form-select-option>
                            </b-form-select>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="revenue_received" type="number" style="width:12%"
                                placeholder="Revenue Received(QAR)"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="beneficiary_country" type="text" style="width:20%"
                                placeholder="Beneficiary Country"></b-form-input>

                            <button @click="addService()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Service/Consulting
                            </button>

                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isServiceError">
                        Please enter Stakeholder/Customer Name.
                    </div>

                    <b-row>
                        <table v-if="collService.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:100%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Stakeholder/Customer Name</th>
                                    <th class="text-no-wrap">Service Description</th>
                                    <th class="text-no-wrap">Link to the Project?</th>
                                    <th class="text-no-wrap">Revenue Received (QAR)</th>
                                    <th class="text-no-wrap">Beneficiary Country</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collService" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.service_name }}</td>
                                    <td>{{ item.service_description }}</td>
                                    <td>{{ item.link_project }}</td>
                                    <td>{{ item.revenue_received }}</td>
                                    <td>{{ item.beneficiary_country }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteService(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isServiceDel">
                        <b-modal v-model="isServiceDel" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getServiceConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ serviceData.service_name }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Startup Details
                        </h6>
                    </template>

                    <div class="row">
                        <div class="form-inline" style="width:100%;align-items: flex-start;">

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="startup_name" style="width:20%" placeholder="Startup Name"></b-form-input>

                            <b-form-textarea id="textarea" style="width:25%;margin-right:5px" rows="3"
                                v-model="business_description" placeholder="Business Description">
                            </b-form-textarea>

                            <datepicker class="form-control" v-model="incorporation_date"
                                placeholder="Date of Incorporation" style="border: 1px solid black; margin-right:5px">
                            </datepicker>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="funding_amount" type="number" style="width:10%"
                                placeholder="Funding Amount"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="staff_number" type="number" style="width:20%"
                                placeholder="Number of Staff"></b-form-input>

                            <button @click="addStartup()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Startup Details
                            </button>

                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isStartupError">
                        Please enter Startup Name.
                    </div>
                    <b-row>
                        <table v-if="collStartup.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:100%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Startup Name</th>
                                    <th class="text-no-wrap">Business Description</th>
                                    <th class="text-no-wrap">Date of Incorporation</th>
                                    <th class="text-no-wrap">Funding Amount</th>
                                    <th class="text-no-wrap">Number of Staff</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collStartup" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.startup_name }}</td>
                                    <td>{{ item.business_description }}</td>
                                    <td>{{ item.incorporation_date }}</td>
                                    <td>{{ item.funding_amount }}</td>
                                    <td>{{ item.staff_number }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteStartup(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isStartupeDel">
                        <b-modal v-model="isStartupeDel" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getStartupConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ startupData.startup_name }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Grant Details
                        </h6>

                        <span style="color: black;">(Provide a list of proposals if more funding is sought for this
                            project.)</span>
                    </template>

                    <div class="row">
                        <div class="form-inline" style="width:100%;align-items: flex-start;">

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="proposal_title" style="width:15%" placeholder="Proposal Title"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="nprp_no"
                                style="width:15%" placeholder="NPRP Reference"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="amount_awarded" type="number" style="width:10%"
                                placeholder="Amount Awarded"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="funding_body" style="width:15%" placeholder="Funding Body"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0" v-model="lpi_name"
                                style="width:10%" placeholder="LPI Name"></b-form-input>

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="collaborators" style="width:15%" placeholder="Collaborators"></b-form-input>

                            <b-form-select v-model="award_status" id="input-role" style="width:10%; margin-right:10px">
                                <b-form-select-option value="">Awarded Status</b-form-select-option>
                                <b-form-select-option value="Proposed">Proposed</b-form-select-option>
                                <b-form-select-option value="Awarded">Awarded</b-form-select-option>
                            </b-form-select>

                            <button @click="addGrant()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Grant
                            </button>

                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isGrantError">
                        Please enter NPRP Reference.
                    </div>

                    <b-row>
                        <table v-if="collGrant.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:100%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Proposal Title</th>
                                    <th class="text-no-wrap">NPRP Reference</th>
                                    <th class="text-no-wrap">Amount Awarded</th>
                                    <th class="text-no-wrap">Funding Body</th>
                                    <th class="text-no-wrap">LPI Name</th>
                                    <th class="text-no-wrap">Collaborators</th>
                                    <th class="text-no-wrap">Awarded Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collGrant" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.proposal_title }}</td>
                                    <td>{{ item.nprp_no }}</td>
                                    <td>{{ item.amount_awarded }}</td>
                                    <td>{{ item.funding_body }}</td>
                                    <td>{{ item.lpi_name }}</td>
                                    <td>{{ item.collaborators }}</td>
                                    <td>{{ item.award_status }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteGrant(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isGrantDel">
                        <b-modal v-model="isGrantDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                            @ok="getGrantConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ grantData.nprp_no }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Review of Collaborators
                        </h6>

                        <span style="color: black;">(Kindly provide a summary of what has been achieved with the
                            collaborators (local/international) and identify any open issues remaining to be resolved at
                            this time.)</span>
                    </template>

                    <div class="row">
                        <div class="form-inline" style="width:100%;align-items: flex-start;">

                            <b-form-input id="inline-form-input-name" class="mb-2 mr-sm-2 mb-sm-0"
                                v-model="collaborators_name" style="width:20%"
                                placeholder="Name of Collaborator"></b-form-input>

                            <b-form-textarea id="textarea" style="width:25%;margin-right:5px" rows="3"
                                v-model="collaborators_remark" placeholder="Remarks">
                            </b-form-textarea>

                            <button @click="addCollaborator()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Collaborators Review
                            </button>

                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="iscollaboratorError">
                        Please enter Name of Collaborator.
                    </div>

                    <b-row>
                        <table v-if="collCollaborator.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:60%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Name of Collaborator</th>
                                    <th class="text-no-wrap">Remarks</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collCollaborator" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.collaborators_name }}</td>
                                    <td>{{ item.collaborators_remark }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteCollaborator(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isCollaboratorDel">
                        <b-modal v-model="isCollaboratorDel" title="Delete Confirmation" ok-title="Delete"
                            ok-variant="danger" @ok="getCollaboratorConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ collaboratorData.collaborators_name }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Review of Delayed Tasks
                        </h6>

                        <span style="color: black;">(Kindly provide a list of delayed tasks, causes of delay, impact on
                            Budget and Timeline and outline
                            any changed plans.)</span>
                    </template>

                    <div class="row">
                        <div class="form-inline" style="width:100%;align-items: flex-start;">

                            <b-form-textarea id="textarea" style="width:20%;margin-right:5px" rows="3"
                                v-model="delayed_task" placeholder="Delayed Tasks">
                            </b-form-textarea>

                            <b-form-textarea id="textarea" style="width:20%;margin-right:5px" rows="3"
                                v-model="delayed_causes" placeholder="Causes">
                            </b-form-textarea>

                            <b-form-textarea id="textarea" style="width:20%;margin-right:5px" rows="3"
                                v-model="impact_task" placeholder="Impact on Budget and Timeline">
                            </b-form-textarea>

                            <b-form-textarea id="textarea" style="width:20%;margin-right:5px" rows="3"
                                v-model="mitigation_plan" placeholder="Changed Plan">
                            </b-form-textarea>

                            <button @click="addDelay()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Delayed Task
                            </button>

                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isDelayError">
                        Please enter Delayed Tasks.
                    </div>

                    <b-row>
                        <table v-if="collDelay.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:75%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Delayed Tasks</th>
                                    <th class="text-no-wrap">Causes</th>
                                    <th class="text-no-wrap">Impact on Budget and Timeline</th>
                                    <th class="text-no-wrap">Changed Plan</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in collDelay" :key="index">
                                    <td class="text-muted">{{ index + 1 }}</td>
                                    <td>{{ item.delayed_task }}</td>
                                    <td>{{ item.delayed_causes }}</td>
                                    <td>{{ item.impact_task }}</td>
                                    <td>{{ item.mitigation_plan }}</td>
                                    <td class="text-no-wrap">
                                        <button @click="deleteDelay(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </b-row>

                    <div v-if="isDelayDel">
                        <b-modal v-model="isDelayDel" title="Delete Confirmation" ok-title="Delete" ok-variant="danger"
                            @ok="getDelayConfirmation">
                            <p>Are you sure to delete following?</p>
                            <pre>{{ delayData.delayed_task }}</pre>
                        </b-modal>
                    </div>

                </b-card>

                <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                    style="margin-top: 10px;">

                    <template #header>
                        <h6 class="mb-0"><span class="oi oi-target"></span> Review of Project Risks
                        </h6>

                        <span style="color: black;">(Project risk is an unpredictable event that causes a project to not
                            go as planned. Kindly provide a list of key risks, frequency of occurrence (high, low,
                            medium) and its impact on the project.)</span>
                    </template>

                    <div class="row">
                        <div class="form-inline" style="width:100%;align-items: flex-start;">

                            <b-form-textarea id="textarea" style="width:25%;margin-right:5px" rows="3"
                                v-model="project_risk" placeholder="Risks">
                            </b-form-textarea>

                            <b-form-select v-model="risk_frequency" id="input-3" style="margin-right:5px">
                                <b-form-select-option value="">Frequency</b-form-select-option>
                                <b-form-select-option value="High">High</b-form-select-option>
                                <b-form-select-option value="Medium">Medium</b-form-select-option>
                                <b-form-select-option value="Low">Low</b-form-select-option>
                            </b-form-select>

                            <b-form-textarea id="textarea" style="width:25%;margin-right:5px" rows="3"
                                v-model="risk_impact" placeholder="Impact on Project">
                            </b-form-textarea>

                            <b-form-textarea id="textarea" style="width:25%;margin-right:5px" rows="3"
                                v-model="risk_mitigation" placeholder="Mitigation Plan">
                            </b-form-textarea>

                            <button @click="addRisk()" type="button" class="btn btn-primary btn-sm"
                                v-if="!is_submitted">
                                <i class="fa-solid fa-square-plus"></i> Add Project Risk
                            </button>

                        </div>
                    </div>

                    <div class="invalid-feedback" style="display:block;font-size: 18px;font-weight: bold;"
                        v-if="isRiskError">
                        Please enter Risks.
                    </div>

                    <b-row>
                        <table v-if="collRisk.length > 0" class="table table-bordered table-sm"
                            style="margin-top: 10px; width:75%">
                            <thead class="thead-dark">
                                <tr>
                                    <th class="">S#</th>
                                    <th class="text-no-wrap">Risks</th>
                                    <th class="text-no-wrap">Frequency</th>
                                    <th class="text-no-wrap">Impact on Project</th>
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
                                        <button @click="deleteRisk(index, item)"
                                            class="btn btn-outline-secondary btn-sm" type="button" title="Delete">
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

                <b-row style="margin-top: 10px;">
                    <b-col>
                        <label style="font-weight: bolder; color: darkred">
                            Review of Lessons Learned
                        </label>
                        <div class="input-group">
                            <b-form-textarea id="textarea" rows="3" v-model="lesson_learned">
                            </b-form-textarea>
                        </div>
                    </b-col>
                </b-row>
                <br />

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
                        <a target="_blank" :href="'https://hbkuedu.sharepoint.com' + f.ServerRelativeUrl">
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
                    mandatory fields (Marked with *) are
                    updated.</div>

                <div style="display: flex; flex-wrap: wrap; justify-content: center">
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

import dataAccess from "@/data_access/BLL";

const MAX_FILE_SIZE = 5242880;
const MAX_FILE_SIZE_TITLE = "5MB";

function vDelStatus(value) {

    const projectD = _.filter(this.collDeliverable, del => del.status == "" || del.status == undefined);

    if(projectD.length > 0)
    {
        return false;
    }
    else
    {
        return true;
    }

}


export default {
    data() {
        return {
            projectId: 0,
            reviewId: 0,
            show: false,
            project_options: [],
            project: "",
            category: "",
            project_summary: "",
            team_performance: "",
            lesson_learned: "",
            collDeliverable: [],

            author_names: "",
            publication_title: "",
            journal_name: "",
            publication_date: "",
            collPublication: [],
            isPublicationError: false,

            isPublicationDel: false,
            publicationData: null,
            publicationIndex: null,


            inventor_names: "",
            ip_name: "",
            ip_ref_no: "",
            filed_date: "",
            elected_date: "",
            granted_date: "",
            funding_name: "",
            application_description: "",
            isInventionError: false,

            collInvention: [],

            isInventionDel: false,
            inventionData: null,
            inventionIndex: null,

            system_name: "",
            system_year: "",
            system_description: "",
            system_beneficiary: "",
            system_status: "",
            collSystem: [],

            isSystemError: false,

            isSystemDel: false,
            systemData: null,
            systemIndex: null,

            service_name: "",
            service_description: "",
            link_project: "",
            revenue_received: null,
            beneficiary_country: "",
            collService: [],

            isServiceError: false,

            isServiceDel: false,
            serviceData: null,
            serviceIndex: null,

            startup_name: "",
            business_description: "",
            incorporation_date: "",
            funding_amount: null,
            staff_number: null,

            collStartup: [],
            isStartupError: false,

            isStartupeDel: false,
            startupData: null,
            startupIndex: null,

            proposal_title: "",
            nprp_no: "",
            amount_awarded: null,
            funding_body: "",
            lpi_name: "",
            collaborators: "",
            award_status:"",
            isGrantError: false,

            collGrant: [],

            isGrantDel: false,
            grantData: null,
            grantIndex: null,

            collaborators_name: "",
            collaborators_remark: "",

            collCollaborator: [],
            iscollaboratorError: false,

            isCollaboratorDel: false,
            collaboratorData: null,
            collaboratorIndex: null,

            delayed_task: "",
            delayed_causes: "",
            mitigation_plan: "",
            impact_task:"",

            isDelayError: false,
            collDelay: [],

            isDelayDel: false,
            delayData: null,
            delayIndex: null,

            project_risk: "",
            risk_frequency: "",
            risk_impact: "",
            risk_mitigation: "",

            collRisk: [],
            isRiskError: false,

            isRiskDel: false,
            riskData: null,
            riskIndex: null,

            isFileError: false,
            files: [],
            existFile: [],
            confirmDeleteAttach: false,
            deleteItem: {},

            is_submitted: false,

        }
    },
    validations: {
        project_summary: {
            required,
        },
        collDeliverable: { vDelStatus },
    },
    methods: {
        addPublication() {
            this.isPublicationError = false;

            if (this.publication_title) {

                var publication = {
                    author_names: this.author_names,
                    publication_title: this.publication_title,
                    journal_name: this.journal_name,
                    publication_date: this.publication_date,
                }

                this.collPublication.push(publication);

                this.author_names = "";
                this.publication_title = "";
                this.journal_name = "";
                this.publication_date = "";
            }
            else {
                this.isPublicationError = true;
            }
        },
        deletePublication(index, data) {
            this.isPublicationDel = true;
            this.publicationData = data;
            this.publicationIndex = index;
        },
        getPublicationConfirmation() {

            this.collPublication.splice([this.publicationIndex], 1);
            this.isPublicationDel = false;
            this.publicationData = null;
            this.publicationIndex = null;
        },
        addInvention() {

            this.isInventionError = false;

            if (this.ip_ref_no) {

                var invention = {
                    inventor_names: this.inventor_names,
                    ip_name: this.ip_name,
                    ip_ref_no: this.ip_ref_no,
                    filed_date: this.filed_date,
                    elected_date: this.elected_date,
                    granted_date: this.granted_date,
                    funding_name: this.funding_name,
                    application_description: this.application_description,
                }

                this.collInvention.push(invention);

                this.inventor_names = "";
                this.ip_name = "";
                this.ip_ref_no = "";
                this.filed_date = "";
                this.elected_date = "";
                this.granted_date = "";
                this.funding_name = "";
                this.application_description = "";
            }
            else {
                this.isInventionError = true;
            }
        },
        deleteInvention(index, data) {
            this.isInventionDel = true;
            this.inventionData = data;
            this.inventionIndex = index;
        },
        getInventionConfirmation() {

            this.collInvention.splice([this.inventionIndex], 1);
            this.isInventionDel = false;
            this.inventionData = null;
            this.inventionIndex = null;
        },
        addSystem() {

            this.isSystemError = false;

            if (this.system_name) {

                var system = {
                    system_name: this.system_name,
                    system_year: this.system_year,
                    system_description: this.system_description,
                    system_beneficiary: this.system_beneficiary,
                    system_status: this.system_status,
                }

                this.collSystem.push(system);

                this.system_name = "";
                this.system_year = "";
                this.system_description = "";
                this.system_beneficiary = "";
                this.system_status = "";
            }
            else {
                this.isSystemError = true;
            }
        },
        deleteSystem(index, data) {
            this.isSystemDel = true;
            this.systemData = data;
            this.systemIndex = index;
        },
        getSystemConfirmation() {

            this.collSystem.splice([this.systemIndex], 1);
            this.isSystemDel = false;
            this.systemData = null;
            this.systemIndex = null;
        },
        addService() {

            this.isServiceError = false;

            if (this.service_name) {

                var service = {
                    service_name: this.service_name,
                    service_description: this.service_description,
                    link_project: this.link_project,
                    revenue_received: this.revenue_received,
                    beneficiary_country: this.beneficiary_country,
                }

                this.collService.push(service);

                this.service_name = "";
                this.service_description = "";
                this.link_project = "";
                this.revenue_received = null;
                this.beneficiary_country = "";
            }
            else {
                this.isServiceError = true;
            }
        },
        deleteService(index, data) {
            this.isServiceDel = true;
            this.serviceData = data;
            this.serviceIndex = index;
        },
        getServiceConfirmation() {

            this.collService.splice([this.serviceIndex], 1);
            this.isServiceDel = false;
            this.serviceData = null;
            this.serviceIndex = null;
        },
        addStartup() {

            this.isStartupError = false;

            if (this.startup_name) {

                var startup = {
                    startup_name: this.startup_name,
                    business_description: this.business_description,
                    incorporation_date: this.incorporation_date,
                    funding_amount: this.funding_amount,
                    staff_number: this.staff_number,
                }

                this.collStartup.push(startup);

                this.startup_name = "";
                this.business_description = "";
                this.incorporation_date = "";
                this.funding_amount = null;
                this.staff_number = "";
            }
            else {
                this.isStartupError = true;
            }
        },
        deleteStartup(index, data) {
            this.isStartupeDel = true;
            this.startupData = data;
            this.startupIndex = index;
        },
        getStartupConfirmation() {

            this.collStartup.splice([this.startupIndex], 1);
            this.isStartupeDel = false;
            this.startupData = null;
            this.startupIndex = null;
        },
        addGrant() {

            this.isGrantError = false;

            if (this.nprp_no) {

                var startup = {
                    proposal_title: this.proposal_title,
                    nprp_no: this.nprp_no,
                    amount_awarded: this.amount_awarded,
                    funding_body: this.funding_body,
                    lpi_name: this.lpi_name,
                    collaborators: this.collaborators,
                    award_status: this.award_status
                }

                this.collGrant.push(startup);

                this.proposal_title = "";
                this.nprp_no = "";
                this.amount_awarded = null;
                this.funding_body = null;
                this.lpi_name = "";
                this.collaborators = "";
                this.award_status = "";
            }
            else {
                this.isGrantError = true;
            }
        },
        deleteGrant(index, data) {
            this.isGrantDel = true;
            this.grantData = data;
            this.grantIndex = index;
        },
        getGrantConfirmation() {

            this.collGrant.splice([this.grantIndex], 1);
            this.isGrantDel = false;
            this.grantData = null;
            this.grantIndex = null;
        },
        addCollaborator() {
            this.iscollaboratorError = false;

            if (this.collaborators_name) {

                var collaborator = {
                    collaborators_name: this.collaborators_name,
                    collaborators_remark: this.collaborators_remark,
                }

                this.collCollaborator.push(collaborator);

                this.collaborators_name = "";
                this.collaborators_remark = "";
            }
            else {
                this.iscollaboratorError = true;
            }
        },
        deleteCollaborator(index, data) {
            this.isCollaboratorDel = true;
            this.collaboratorData = data;
            this.collaboratorIndex = index;
        },
        getCollaboratorConfirmation() {

            this.collCollaborator.splice([this.collaboratorIndex], 1);
            this.isCollaboratorDel = false;
            this.collaboratorData = null;
            this.collaboratorIndex = null;
        },
        addDelay() {

            this.isDelayError = false;

            if (this.delayed_task) {

                var delay = {
                    delayed_task: this.delayed_task,
                    delayed_causes: this.delayed_causes,
                    impact_task: this.impact_task,
                    mitigation_plan: this.mitigation_plan,
                }

                this.collDelay.push(delay);

                this.delayed_task = "";
                this.delayed_causes = "";
                this.impact_task = "";
                this.mitigation_plan = "";
            }
            else {
                this.isDelayError = true;
            }
        },
        deleteDelay(index, data) {
            this.isDelayDel = true;
            this.delayData = data;
            this.delayIndex = index;
        },
        getDelayConfirmation() {

            this.collDelay.splice([this.delayIndex], 1);
            this.isDelayDel = false;
            this.delayData = null;
            this.delayIndex = null;
        },
        addRisk() {

            this.isRiskError = false;

            if (this.project_risk) {

                var risk = {
                    project_risk: this.project_risk,
                    risk_frequency: this.risk_frequency,
                    risk_impact: this.risk_impact,
                    risk_mitigation: this.risk_mitigation,
                }

                this.collRisk.push(risk);

                this.project_risk = "";
                this.risk_frequency = "";
                this.risk_impact = "";
                this.risk_mitigation = "";
            }
            else {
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
        draft() {
            this.show = true;

            dataAccess
                .createUpdateProjectYER(this.reviewId,
                    "No",
                    this.project,
                    this.projectId,
                    this.project_summary,
                    this.team_performance,
                    JSON.stringify(this.collPublication),
                    JSON.stringify(this.collInvention),
                    JSON.stringify(this.collSystem),
                    JSON.stringify(this.collService),
                    JSON.stringify(this.collStartup),
                    JSON.stringify(this.collGrant),
                    JSON.stringify(this.collCollaborator),
                    JSON.stringify(this.collDelay),
                    JSON.stringify(this.collRisk),
                    this.lesson_learned,
                    JSON.stringify(this.collDeliverable),
                    this.category)
                .then((response) => {

                    if (response.status === 201) {
                        this.reviewId = response.data.d.Id;
                    }

                    return this._savePending();

                }).then((success) => {
                    return dataAccess.getYERRequestFiles(this.reviewId);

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

                dataAccess
                    .createUpdateProjectYER(this.reviewId,
                        "Yes",
                        this.project,
                        this.projectId,
                        this.project_summary,
                        this.team_performance,
                        JSON.stringify(this.collPublication),
                        JSON.stringify(this.collInvention),
                        JSON.stringify(this.collSystem),
                        JSON.stringify(this.collService),
                        JSON.stringify(this.collStartup),
                        JSON.stringify(this.collGrant),
                        JSON.stringify(this.collCollaborator),
                        JSON.stringify(this.collDelay),
                        JSON.stringify(this.collRisk),
                        this.lesson_learned,
                        JSON.stringify(this.collDeliverable),
                        this.category)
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
        async _savePending() {
            for (const item of this.files) {
                await dataAccess.saveYERAttachment(this.reviewId, item);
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
                .deleteYERAttachment(this.reviewId, item.FileName)
                .then((sampleContent) => {
                    return dataAccess.getYERRequestFiles(this.reviewId);
                })
                .then((fileData) => {
                    this.existFile = fileData.data.d.results;

                    this.show = false;
                });
        },
    },
    mounted() {

        this.show = true;

        this.projectId = this.$route.params.pid;


        dataAccess.getAllOGProjectList().then((items) => {

            // var newArr = _.map(items, function (element) {

            //     return _.extend({}, element, {

            //         deliverables_1: JSON.parse(element.deliverables_1),
            //     });
            // });

            // this.project_options = newArr.map((item) =>
            //     _.pick(item, ["applicable_project", "deliverables_1"])
            // );

            const projectD = _.filter(items, item => item.ID == this.projectId);

            var project = JSON.parse(projectD[0].project);

            var other_category = projectD[0].other_category;

            if (project.Title == "Other") {
                this.category = other_category;
            }
            else {
                this.category = project.Title;
            }

            this.project = projectD[0].applicable_project;

            this.collDeliverable = JSON.parse(projectD[0].deliverables_1);

            // this.project_options = newArr;
            return dataAccess.yerItemsByID(
                this.projectId,
                this.$store.state.currentUser.id
            );
        }).then((data) => {

            if (data.length > 0) {

                this.reviewId = data[0].ID;
                this.project = data[0].project;
                this.category = data[0].category;
                this.collDeliverable = JSON.parse(data[0].deliverable);
                this.project_summary = data[0].progress_summary;
                this.team_performance = data[0].team_performance;
                this.lesson_learned = data[0].lessons_learned;

                this.collPublication = JSON.parse(data[0].publication);
                this.collInvention = JSON.parse(data[0].invention);
                this.collSystem = JSON.parse(data[0].system);
                this.collService = JSON.parse(data[0].consulting);
                this.collStartup = JSON.parse(data[0].startup);
                this.collGrant = JSON.parse(data[0].grant);
                this.collCollaborator = JSON.parse(data[0].collaborators);
                this.collDelay = JSON.parse(data[0].task);
                this.collRisk = JSON.parse(data[0].risk);

                return dataAccess.getYERRequestFiles(this.reviewId);
            }



        }).then((fileData) => {
            if (fileData) {
                if (fileData.data.d.results.length > 0) {
                    this.existFile = fileData.data.d.results;
                }
            }
            // v.$refs["file-input"].reset();

            this.show = false;
        });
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