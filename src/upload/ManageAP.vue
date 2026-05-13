<template>
    <b-container fluid>
        <b-alert v-if="msgkey === 'Success'" variant="success" show dismissible>Project Report Form submitted
            successfully
        </b-alert>
        <b-row>
            <b-col cols="9">


                <b-row>
                    <b-col cols="3">
                        <h4 style="margin-top: 0px; margin-left: 0px">List of Ongoing Project</h4>
                    </b-col>
                    <b-col cols="7">
                        <b-form-group label="Filter" label-cols-sm="3" label-align-sm="right" label-size="sm"
                            label-for="filterInput" class="mb-0">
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

                <b-table striped hover bordered head-variant="dark" :items="collModel" :fields="fields" :filter="filter"
                    :busy="isItemsLoaded">

                    <template v-slot:cell(deliverables)="row">

                        <table style="width:100%">
                            <tr v-for="(item, index) in row.item.deliverables_1" :key="index">
                                <td style="width:60%">{{ item.deliverable1_name }}</td>
                                <td style="width:40%">{{ item.deliverable1_dt }}</td>
                            </tr>
                            <tr v-for="(item, index) in row.item.deliverables_2" :key="index">
                                <td style="width:60%">{{ item.deliverable2_name }}</td>
                                <td style="width:40%">{{ item.deliverable2_dt }}</td>
                            </tr>
                        </table>


                    </template>
                    <template v-slot:cell(actions)="row">

                        <router-link v-if="row.item.is_submitted == 'No' || row.item.is_submitted == 'Nos' " title="Edit"
                            class="btn btn-outline-secondary btn-sm" :to="'/form/update/' + row.item.ID">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </router-link>

                        <b-link class="btn btn-outline-secondary btn-sm" style="margin-left:5px" title="View" :href="'#/form/view/' + row.item.ID
            ">
                            <span class="oi oi-eye"></span></b-link>
                    </template>


                    <template v-slot:cell(is_submitted)="row">
                        <div v-if="row.item.is_submitted == 'Yes'">
                            <b-badge pill variant="success">
                                <i class="fa-solid fa-square-check"></i> Completed
                            </b-badge>
                        </div>

                        <div v-if="row.item.is_submitted == 'No'">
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

                    <template #table-busy>
                        <div class="text-center my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Loading...</strong>
                        </div>
                    </template>
                </b-table>

            </b-col>
            <b-col cols="3"><b-card title="FAQ"
                    img-src="https://hbkuedu.sharepoint.com/:i:/r/sites/Qeeri/projects/SiteAssets/SitePages/Project%20Report/Project-Status-Report.jpg"
                    img-alt="Image" img-top tag="FAQ" class="mb-2">
                    <hr />
                    
                    <p>
                        <strong style="color: #760019">Q: How to edit the submission?
                        </strong>
                        <br />
                        <span> A: Click on "Edit" icon on right end of the table under Actions column. </span>
                    </p>
                    <p>
                        <strong style="color: #760019">Q: How to view the submission?
                        </strong>
                        <br />
                        <span> A: Click on "View" icon on right end of the table under Actions column. </span>
                    </p>

                </b-card></b-col>
        </b-row>

    </b-container>
</template>
<script>

import dataAccess from "@/data_access/BLL";

export default {
    data() {
        return {
            msgkey: this.$route.params.msgkey,
            items: [],
            filter: null,
            fields: [                
                {
                    key: "applicable_project",
                    sortable: true,
                    label: "Project Title",
                },
                {
                    key: "project_brief",
                    sortable: true,
                    label: "Project Brief",
                },
                {
                    key: "lpi",
                    sortable: true,
                    label: "LPI",
                },
                {
                    key: "is_submitted",
                    sortable: true,
                    label: "Status",
                    thStyle: { width: "10%" },
                    tdClass: "text-center",
                    thClass: "text-center"
                },
                {
                    key: "actions",
                    sortable: false,
                    label: "Actions",
                    thStyle: { width: "10%" },
                },
            ],
            collModel: [],
            isItemsLoaded: false,
        }
    },
    methods: {
        loadData() {
            this.collModel = [];
            this.isItemsLoaded = true;

            dataAccess
                .getProjectYER(this.$store.state.currentUser.id)
                .then((data) => {

                    this.collModel = data;
                    this.isItemsLoaded = false;
                });
        },
    },
    mounted() {

        this.loadData();

    },
}
</script>