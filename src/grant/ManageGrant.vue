<template>
    <b-container fluid>
        <b-alert v-if="msgkey === 'Success'" variant="success" show dismissible>Grant Form submitted successfully
        </b-alert>
        <div class="row">
            <div class="col-md-9 text-left">
                <!-- <b-button variant="primary" style="margin-left: 5px" v-b-modal.modal-prevent-closing><span
              class="oi oi-data-transfer-upload"></span> Upload</b-button> -->
                <b-alert show variant="primary"><b style="color: red">Start Here </b><a href="#/form/new"
                        class="btn btn-primary" style="margin-left: 5px">
                        <i class="fa-solid fa-square-plus"></i> New Awarded Grant Form
                    </a></b-alert>
            </div>
        </div>
        <br />

        <b-row>
            <b-col cols="9">
                <b-card no-body>
                    <b-tabs v-model="tabIndex" card>
                        <b-tab title="Grants List" :title-link-class="linkClass(0)">
                            <b-row>
                                <b-col cols="3">
                                    <h4 style="margin-top: 0px; margin-left: 0px">
                                        List of Grants
                                    </h4>
                                </b-col>
                                <b-col cols="7">
                                    <b-form-group label="Filter" label-cols-sm="3" label-align-sm="right"
                                        label-size="sm" label-for="filterInput" class="mb-0">
                                        <b-input-group size="sm">
                                            <b-form-input v-model="filter" type="search" id="filterInput"
                                                placeholder="Type to Search"></b-form-input>
                                            <b-input-group-append>
                                                <b-button :disabled="!filter" @click="filter = ''">Clear</b-button>
                                            </b-input-group-append>
                                        </b-input-group>
                                    </b-form-group>
                                </b-col>
                                <b-col cols="2">
                                    <button class="btn btn-secondary ml-2" @click="loadData()" title="Refresh">
                                        <span class="oi oi-reload"></span> Refresh
                                    </button>
                                </b-col>
                            </b-row>
                            <hr />

                            <b-table striped hover bordered head-variant="dark" :items="collModel" :fields="fields"
                                :filter="filter" :busy="isItemsLoaded">
                                <template v-slot:cell(actions)="row">
                                    <router-link v-if="row.item.isSubmit == 'No'" title="Edit"
                                        class="btn btn-outline-secondary btn-sm" :to="'/form/update/' + row.item.ID">
                                        <i class="fa-solid fa-pen-to-square"></i>
                                    </router-link>

                                    <b-link class="btn btn-outline-secondary btn-sm" style="margin-left: 5px"
                                        title="View" :href="'#/grant/view/' + row.item.ID">
                                        <span class="oi oi-eye"></span></b-link>
                                </template>

                                <template v-slot:cell(is_submitted)="row">
                                    <div v-if="row.item.isSubmit == 'Yes'">
                                        <b-badge pill variant="success">
                                            <i class="fa-solid fa-square-check"></i> Completed
                                        </b-badge>
                                    </div>

                                    <div v-if="row.item.isSubmit == 'No'">
                                        <b-badge pill variant="warning">
                                            <i class="fa-solid fa-circle-exclamation"></i>
                                            In Progress
                                        </b-badge>
                                    </div>

                                    <div v-if="row.item.is_submitted == 'Nos'">
                                        <b-badge pill variant="danger">
                                            <i class="fa-solid fa-circle-exclamation"></i>
                                            Not Started
                                        </b-badge>
                                    </div>
                                </template>

                                <template v-slot:cell(approval_status)="row">
                                    <div v-if="row.item.approval_status == 'Approved'">
                                        <b-badge pill variant="success">
                                            <i class="fa-solid fa-square-check"></i> Approved
                                        </b-badge>
                                    </div>

                                    <div v-if="row.item.approval_status == 'Rejected'">
                                        <b-badge pill variant="warning">
                                            <i class="fa-solid fa-circle-exclamation"></i>
                                            Returned
                                        </b-badge>
                                    </div>

                                    <div v-if="row.item.approval_status == 'Pending'">
                                        <b-badge pill variant="danger">
                                            <i class="fa-solid fa-circle-exclamation"></i>
                                            Pending
                                        </b-badge>
                                    </div>
                                </template>

                                <template #table-busy>
                                    <div class="text-center my-2">
                                        <b-spinner class="align-middle"></b-spinner>
                                        <strong>Loading...</strong>
                                    </div>
                                </template>
                            </b-table>
                        </b-tab>

                    </b-tabs>
                </b-card>
            </b-col>
            <b-col cols="3"><b-card title="FAQ"
                    img-src="https://hbkuedu.sharepoint.com/:i:/r/sites/Qeeri/projects/SiteAssets/SitePages/Project%20Report/initiative.jpg"
                    img-alt="Image" img-top tag="FAQ" class="mb-2">
                    <hr />

                    <p>
                        <strong style="color: #760019">Q: How to edit the submission?
                        </strong>
                        <br />
                        <span>
                            A: Click on "Edit" icon on right end of the table under Actions
                            column.
                        </span>
                    </p>
                    <p>
                        <strong style="color: #760019">Q: How to view the submission?
                        </strong>
                        <br />
                        <span>
                            A: Click on "View" icon on right end of the table under Actions
                            column.
                        </span>
                    </p>
                </b-card></b-col>
        </b-row>
    </b-container>
</template>
<script>
import dataAccess from "@/data_access/GABLL";

export default {
    data() {
        return {
            tabIndex: 0,
            msgkey: this.$route.params.msgkey,
            items: [],
            filter: null,
            fields: [
                {
                    key: "FundingAgency",
                    sortable: true,
                    label: "Funding Agency",
                },
                {
                    key: "CallName",
                    sortable: true,
                    label: "Call Name",
                },
                {
                    key: "ProjectName",
                    sortable: true,
                    label: "Project Name",
                },
                {
                    key: "ProjectCode",
                    sortable: true,
                    label: "Project Code",
                },
                {
                    key: "is_submitted",
                    sortable: true,
                    label: "Submission Status",
                    thStyle: { width: "10%" },
                    tdClass: "text-center",
                    thClass: "text-center",
                },
                {
                    key: "actions",
                    sortable: false,
                    label: "Actions",
                    thStyle: { width: "10%" },
                },
            ],
            collModel: [],
            coordinateModel: [],
            isItemsLoaded: false,
            co_fields: [
                {
                    key: "project_title",
                    sortable: true,
                    label: "Project Title",
                },
                {
                    key: "initiative.initiative_name",
                    sortable: true,
                    label: "Initiative",
                },
                {
                    key: "project_duration",
                    sortable: true,
                    label: "Project Duration",
                },
                {
                    key: "project_status",
                    sortable: true,
                    label: "Project Status",
                },
                {
                    key: "current_stage",
                    sortable: true,
                    label: "Pending With",
                },
                {
                    key: "approval_status",
                    sortable: true,
                    label: "Approval Status",
                    thStyle: { width: "10%" },
                    tdClass: "text-center",
                    thClass: "text-center",
                },
                {
                    key: "actions",
                    sortable: false,
                    label: "Actions",
                    thStyle: { width: "15%" },
                },
            ],
        };
    },
    methods: {
        linkClass(idx) {
            if (this.tabIndex === idx) {
                return ["bg-primary", "text-light"];
            } else {
                return ["bg-light", "text-info"];
            }
        },
        loadData() {
            this.collModel = [];
            this.isItemsLoaded = true;

            dataAccess.getGrantList(this.$store.state.currentUser.id).then((data) => {


                this.collModel = data;

                this.isItemsLoaded = false;


            });
        },
    },
    mounted() {
        this.loadData();
    },
};
</script>