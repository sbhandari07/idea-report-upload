<template>
  <div>
    <header class="text-light bg-dark mb-3 app-page-header headercustom print-hidden" style="">
      <b-row style="margin-left: 0px; margin-right: 0px">
        <b-col cols="2"><img alt="Vue logo" height="65px"
            src="https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppReview/hbku-qeeri-logo.png" /></b-col>
        <b-col cols="5">

          <!-- <h3 style="margin-top: 15px">PROJECT CODE GENERATOR</h3> -->

          <h3 style="margin-top: 15px">QEERI LAB PROJECTS</h3>

          <!-- <h3 style="margin-top: 15px">PROJECT PLANNING TEMPLATE</h3> -->

          <!-- <h3 style="margin-top: 15px">AWARDED GRANT</h3> -->

          <!-- <h3 style="margin-top: 15px">INITIATIVE PLANNING TEMPLATE</h3> -->

          <!-- <h3 style="margin-top: 15px">ONGOING PROJECTS - ACTIVITY 2024</h3> -->

          <!-- <h3 style="margin-top: 15px">PROJECTS YEAR-END REPORT 2024</h3> -->

          <!-- <h3 style="margin-top: 15px">QEERI-CSE CLUSTER PROJECTS</h3> -->

          <!-- <h3 style="margin-top: 15px">NEW PROJECT PROPOSALS UPLOAD</h3> -->
        </b-col>
        <b-col cols="4" class="text-right">
          <!-- <a
            href="http://hbku-portal/sites/QEERI/Shared%20Documents/Monthly%20Report%20Upload%20-%20User%20Manual.pdf"
            target="_blank"
          >
            <button title="User Manual" class="btn btn-light btn-default mr-2">
              <span class="oi oi-book"></span>
            </button>
          </a> -->

          <!-- <router-link to="/manage/team">
            <button class="btn btn-light btn-default mr-2">
              Team Project Review
            </button>
          </router-link> -->

          <!-- <router-link to="/project/approvalall">
            <button class="btn btn-light btn-default mr-2">
              Pending Approval
            </button>
          </router-link> -->
          <span class="oi oi-person mr-2" aria-hidden="true" style="margin-top: 3%"></span>
          <span class="current-user-name">{{
            $store.state.currentUser.name
          }}</span>
        </b-col>
        <b-col cols="1" class="text-center">
          <!-- <b-button
            title="Navigation"
            variant="primary"
            style="margin-top: 7%"
            v-b-toggle.sidebar-right
            ><span class="oi oi-menu"></span
          ></b-button> -->
        </b-col>
      </b-row>
    </header>
    <!-- <b-sidebar id="sidebar-right" title="Navigation" right backdrop>
      <template #default="{ hide }">
        <div class="p-3">
          <b-list-group>
            <b-list-group-item
              href="#/monthly-report"
              variant="primary"
              @click="hide"
              ><span class="oi oi-vertical-align-bottom"></span> My Monthly
              Reports</b-list-group-item
            >
            <b-list-group-item
              href="#/staff-report"
              variant="primary"
              @click="hide"
              ><span class="oi oi-bar-chart"></span> Manager Reports
              Download</b-list-group-item
            >

            <b-list-group-item
              href="#/management-report"
              variant="primary"
              @click="hide"
              v-if="$store.state.isCurrentUserFocalPointOrAdmin"
              ><span class="oi oi-bar-chart"></span> ED Reports
              Download</b-list-group-item
            >
          </b-list-group>
        </div>
      </template>
</b-sidebar> -->
  </div>
</template>
<style scoped>
.headercustom {
  background-color: #066cc1 !important;
  position: sticky;
  top: 0;
  z-index: 1030;
  height: 65px;
}

.list-group-item-primary {
  color: #004085;
  background-color: #b8daff;
  cursor: pointer;
}
</style>
