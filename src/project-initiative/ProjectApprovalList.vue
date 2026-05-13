<template>

    <b-container fluid>



        <b-row>
            <b-col cols="9">
                <h3 style="margin-top: 0px; margin-left: 0px">
                    Project Approval Pending List
                </h3>
            </b-col>
            <b-col><button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                    title="Back">
                    <i class="fa-solid fa-circle-arrow-left"></i> Back
                </button></b-col>
        </b-row>

        <b-row class="flex-nowrap" style="margin-top:10px">

            <b-col cols="11">

                <b-table striped hover bordered head-variant="dark" :items="coordinateModel" :fields="co_fields"
                    show-empty empty-text="<strong>No data available</strong> for your approval."
                    empty-filtered-text="No matches for your search." :filter="filter" :busy="isItemsLoaded">
                    <template v-slot:cell(actions)="row">
                        <router-link title="Approval" class="btn btn-primary btn-sm"
                            :to="'/project/approval/' + row.item.approval_id" style="margin-left: 5px"
                            v-if="row.item.approval_status == 'Pending'">
                            <i class="fa-solid fa-pen-to-square"></i> Approval
                        </router-link>

                        <!-- <router-link v-if="row.item.approval_status == 'Pending' || row.item.approval_status == 'Approved'"
                        title="Edit" style="margin-left: 5px" class="btn btn-outline-secondary btn-sm"
                        :to="'/project/inupdate/' + row.item.ID">
                        <i class="fa-solid fa-pen-to-square"> Update</i>
                    </router-link> -->

                        <b-link class="btn btn-outline-secondary btn-sm" style="margin-left: 5px" title="View"
                            :href="'#/project/view/' + row.item.project_id">
                            <span class="oi oi-eye"></span></b-link>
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
                                Rejected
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

                    <template #empty>
                        <div class="text-center text-muted p-4">
                            <i class="fas fa-box-open fa-2x mb-2"></i>
                            <div>No records found.</div>
                        </div>
                    </template>
                </b-table>

            </b-col>
        </b-row>
    </b-container>

</template>

<script>
import dataAccess from "@/data_access/PIBLL";

export default {
    data() {
        return {
            tabIndex: 0,
            msgkey: this.$route.params.msgkey,
            items: [],
            filter: null,
            fields: [
                {
                    key: "project_title",
                    sortable: true,
                    label: "Project Title",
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
                    key: "is_submitted",
                    sortable: true,
                    label: "Status",
                    thStyle: { width: "10%" },
                    tdClass: "text-center",
                    thClass: "text-center",
                },
                {
                    key: "approval_status",
                    sortable: true,
                    label: "Coordinator Approval Status",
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
        async loadData() {
            this.collModel = [];
            this.isItemsLoaded = true;

            const projectList = await dataAccess.getAllPFList();


            const taskList = await dataAccess.getAllTaskByUser(this.$store.state.currentUser.id);

            console.log(projectList)

            console.log(taskList)

            const pendingApprovals = taskList
                .filter(item => item.approval_status === 'Pending') // filter second array
                .map(approval => {
                    const matchingProject = projectList.find(project => project.Id === approval.project_req_id);
                    if (matchingProject) {
                        return {
                            project_id: matchingProject.Id,
                            project_title: matchingProject.project_title,
                            project_status: matchingProject.project_status,
                            project_duration: matchingProject.project_duration,
                            initiative: JSON.parse(matchingProject.initiative),
                            approval_status: approval.approval_status,
                            approval_id: approval.Id,
                            assigned_to: approval.assigned_to?.Title || '',
                            assigned_email: approval.assigned_to?.EMail || '',
                            approval_date: approval.approval_date,

                        };
                    }
                    return null;
                })
                .filter(item => item !== null); // remove unmatched items

            console.log(pendingApprovals)

            this.coordinateModel = pendingApprovals;
            this.isItemsLoaded = false;
        },
    },
    mounted() {
        this.loadData();
    },
};
</script>