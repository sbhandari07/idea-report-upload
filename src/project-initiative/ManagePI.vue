<template>
  <b-container fluid>
    <b-alert v-if="msgkey === 'Success'" variant="success" show dismissible>Initiative Form submitted successfully
    </b-alert>


    <b-row>
      <b-col cols="9">
        <div class="row">
          <div class="col-md text-left">

            <b-alert show variant="primary"><b style="color: red">Start Here </b><a href="#/project/new"
                class="btn btn-primary" style="margin-left: 5px">
                <i class="fa-solid fa-square-plus"></i> New Project Template Form
              </a></b-alert>
          </div>
        </div>
        <br />
        <b-card no-body>
          <b-tabs v-model="tabIndex" card>
            <b-tab title="Projects Submitted by Me" :title-link-class="linkClass(0)">
              <b-row>
                <b-col cols="3">
                  <h4 style="margin-top: 0px; margin-left: 0px">
                    List of Projects
                  </h4>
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
                <template v-slot:cell(actions)="row">
                  <router-link v-if="row.item.isSubmit == 'No'" title="Edit" class="btn btn-outline-secondary btn-sm"
                    :to="'/project/update/' + row.item.ID">
                    <i class="fa-solid fa-pen-to-square"></i>
                  </router-link>

                  <b-link class="btn btn-outline-secondary btn-sm" style="margin-left: 5px" title="View"
                    :href="'#/project/view/' + row.item.ID">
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
            <b-tab title="Project List" :title-link-class="linkClass(1)">
              <b-table striped hover bordered head-variant="dark" :items="coordinateModel" :fields="co_fields"
                :filter="filter" :busy="isItemsLoaded">
                <template v-slot:cell(actions)="row">
                  <!-- <router-link
                    title="Approval"
                    class="btn btn-primary btn-sm"
                    :to="'/project/approval/' + row.item.ID"
                    style="margin-left: 5px"
                    v-if="row.item.approval_status == 'Pending' && row.item.coordinatorId == $store.state.currentUser.id"
                  >
                    <i class="fa-solid fa-pen-to-square"></i> Approval
                  </router-link> -->

                  <!-- <router-link v-if="row.item.approval_status == 'Pending' || row.item.approval_status == 'Approved'"
                    title="Edit" style="margin-left: 5px" class="btn btn-outline-secondary btn-sm"
                    :to="'/project/inupdate/' + row.item.ID">
                    <i class="fa-solid fa-pen-to-square"> Update</i>
                  </router-link> -->

                  <b-link class="btn btn-outline-secondary btn-sm" style="margin-left: 5px" title="View"
                    :href="'#/project/view/' + row.item.ID">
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
            <strong style="color: #760019">Q: Where do I initiate a new project submission at QEERI?
            </strong>
            <br />
            <span>
              All new project submissions must be initiated through the QEERI SharePoint system. To begin, select the <b
                style="color: #760019">“New Project Template Form”</b> located at the top left of the page.
            </span>
          </p>
          <p>
            <strong style="color: #760019">Q: What information is required for a SharePoint submission?
            </strong>
            <br />
            <span>
              A complete submission package on SharePoint should include:
              <ul>
                <li>Final project proposal (using the approved template).</li>
                <li>Detailed budget sheet with clear CAPEX/OPEX classification.</li>
                <li>Project timeline with defined milestones.</li>
                <li>List of team members and collaborators.</li>
                <li>Relevant linkages to other grants and/or laboratory activities.</li>
              </ul>
            </span>

          </p>

          <p>
            <strong style="color: #760019">Q: What happens after submitting a project on SharePoint?

            </strong>
            <br />
            <span>
              Following submission
              <ul>
                <li>The project undergoes internal technical and administrative review.</li>
                <li>Feedback may be provided via email or through discussions with the line manager.</li>
                <li>Revised versions must be resubmitted with proper version control.</li>
                <li>Once finalized, the project is forwarded to HBKU OVPR (e.g., via Elmi).</li>
              </ul>
            </span>
            Timely responses to feedback are critical to prevent delays in processing.
          </p>

          <p>
            <strong style="color: #760019">Q: What are common issues that delay QEERI SharePoint submissions?

            </strong>
            <br />
            <span>
              Typical causes of delay include
              <ul>
                <li>Incomplete or missing information.</li>
                <li>Inconsistencies across submission sections (e.g., budget vs. proposal).</li>
                <li>Insufficient budget details (such as unit costs or justification).</li>
                <li>Delayed responses to review comments.</li>
              </ul>
            </span>
            Maintaining a clean, finalized PDF version and thoroughly reviewing all sections before submission can
            significantly streamline the process.
          </p>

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
          label: "Submission Status",
          thStyle: { width: "10%" },
          tdClass: "text-center",
          thClass: "text-center",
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
    onClickAction(row) {
      // If this row came from ProjectV (v2) we edit it;
      // otherwise it is a ProjectInitiative (v1) row and we create a new version.
      if (row.__source === 'v2') {
        this.$router.push({ name: 'ProjectForm', query: { id: row.ID } });
      } else {
        this.$router.push({ name: 'ProjectForm', query: { cloneId: row.ID } });
      }
    },
    mergePreferV2(v1Rows, v2Rows) {
      const v1 = Array.isArray(v1Rows) ? v1Rows : [];
      const v2 = Array.isArray(v2Rows) ? v2Rows : [];

      // index v2 by source_pi_id (the v1 ID they came from)
      const v2BySource = new Map();
      v2.forEach(r2 => {
        if (r2 && r2.source_pi_id != null) {
          v2BySource.set(Number(r2.source_pi_id), r2);
        }
      });

      const merged = [];

      // for each v1, prefer a matching v2; otherwise keep v1
      v1.forEach(r1 => {
        const matchV2 = v2BySource.get(Number(r1.ID));
        if (matchV2) {
          merged.push({ ...matchV2, __source: 'v2' });
          v2BySource.delete(Number(r1.ID)); // optional: consume
        } else {
          merged.push({ ...r1, __source: 'v1' });
        }
      });

      // include any v2 that are standalone (no source_pi_id)
      v2.forEach(r2 => {
        if (r2.source_pi_id == null) {
          merged.push({ ...r2, __source: 'v2' });
        }
      });

      return merged;
    },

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

      dataAccess.getPIList(this.$store.state.currentUser.id).then((data) => {
        this.collModel = data;

        dataAccess
          .getPIListByCoordinator(this.$store.state.currentUser.id)
          .then((codata) => {
            this.coordinateModel = _.map(codata, function (element) {
              return _.extend({}, element, {
                initiative: JSON.parse(element.initiative),
              });
            });

            this.isItemsLoaded = false;
          });
      });
    },
  },
  mounted() {
    this.loadData();
  },
};
</script>