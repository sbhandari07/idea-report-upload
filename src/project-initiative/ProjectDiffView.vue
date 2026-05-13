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
                    <h2 style="margin-top: 25px">PROJECT PLANNING</h2>
                </div>
                <div class="col-sm text-right">
                    <img class="align-middle"
                        src="https://hbkuedu.sharepoint.com/sites/Qeeri/projects/SiteAssets/QEERI-RGB.png"
                        style="width: 25%" alt="QEERI Logo" />
                </div>
            </div>
            <!-- /print header -->

            <b-form-group id="input-group-2" label-for="input-2" style="margin-top: 10px">
                <template #label>
                    Project Title :
                    <span v-if="isModifiedField('project_title')" class="diff-pill">
                        <i class="diff-pill-dot"></i> Modified
                    </span>
                </template>

                <b-form-input class="form-control" v-model="project_title" placeholder="Project Title"
                    :disabled="true"></b-form-input>
            </b-form-group>

            <b-form-group id="input-group-2" label-for="input-2" style="margin-top: 10px">
                <template #label>
                    LPI :
                    <span
                        v-if="!deepEqualCompare(baseVersionRow && baseVersionRow.lpi && baseVersionRow.lpi.ID, compareVersionRow && compareVersionRow.lpi && compareVersionRow.lpi.ID)"
                        class="diff-pill">
                        <i class="diff-pill-dot"></i> Modified
                    </span>
                </template>

                <b-form-input class="form-control" v-model="lpi" placeholder="LPI" :disabled="true"></b-form-input>
            </b-form-group>


            <b-row>
                <b-form-group id="input-group-39" label-for="input-3" style="margin-top: 10px; margin-left: 13px">
                    <template #label>
                        Project Start :
                        <span v-if="isModifiedField('project_start')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </template>

                    <b-form-input class="form-control" type="text" v-model="project_start" style="width: 300px"
                        :disabled="true"></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-36" label="Project End :" label-for="input-3"
                    style="margin-top: 10px; margin-left: 13px">
                    <b-form-input class="form-control" type="text" v-model="project_end" placeholder="Project Duration"
                        style="width: 300px" :disabled="true"></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-3" label="Project Duration(In Years) :" label-for="input-3"
                    style="margin-top: 10px; margin-left: 13px">
                    <b-form-input class="form-control" type="number" v-model="project_duration"
                        placeholder="Project Duration" style="width: 300px" :disabled="true"></b-form-input>
                </b-form-group>
            </b-row>

            <b-form-group id="input-group-2" label="Initiative :" label-for="input-2" style="margin-top: 10px">
                <b-form-input class="form-control" v-model="initiative.initiative_name" :disabled="true"
                    v-if="initiative"></b-form-input>
            </b-form-group>

            <b-row>
                <b-form-group id="input-group-4" label="Project Status :" label-for="input-4"
                    style="margin-left: 13px; width: 300px">
                    <b-form-input class="form-control" type="text" v-model="project_status" style="width: 300px"
                        :disabled="true"></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-st" label="Ongoing Status :" label-for="input-4"
                    style="margin-left: 13px; width: 300px" v-if="project_status == 'Previously Ongoing'">
                    <b-form-input class="form-control" type="text" v-model="ongoing_status" style="width: 300px"
                        :disabled="true"></b-form-input>
                </b-form-group>
            </b-row>

            <b-form-group>
                <template #label>
                    Keywords :
                    <span v-if="isModifiedField('keywords')" class="diff-pill">
                        <i class="diff-pill-dot"></i> Modified
                    </span>
                </template>

                <!-- chips -->
                <div class="d-flex flex-wrap">
                    <h3>
                        <b-badge v-for="(k, i) in keywords" :key="i" pill variant="warning" class="mr-2 mb-2 px-3 py-2">
                            {{ k }}
                        </b-badge>
                    </h3>
                </div>
            </b-form-group>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span>Project Description
                        <span v-if="isModifiedField('project_description')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <div class="row">
                    <div class="text-keep-line-break">
                        {{ project_description }}
                    </div>
                </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Current Knowledge

                        <span v-if="isModifiedField('current_knowledge')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <div class="row">
                    <div class="text-keep-line-break">
                        {{ current_knowledge }}
                    </div>
                </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> State of the Art
                        <span v-if="isModifiedField('new_knowledge')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <div class="row">
                    <div class="text-keep-line-break">
                        {{ new_knowledge }}
                    </div>
                </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0"><span class="oi oi-target"></span> Project Team Members <span
                            v-if="isModifiedField('team_member')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span></h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Name</th>
                                <th class="text-no-wrap">Role</th>
                                <th class="text-no-wrap">Time Allocation</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in team_member" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.member.Title }}</td>
                                <td>{{ item.role }}</td>
                                <td>{{ item.time_allocation }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>
            </b-card>


            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Strategic Alignment
                        <span v-if="isModifiedField('ref_nds') || isModifiedField('nds_description')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <div class="row">
                    <b-col style="padding-left: 0px">
                        <b-form-group id="input-group-2" label="Refer National Development Strategy :"
                            label-for="input-2">
                            <b-form-input class="form-control" v-model="ref_nds"
                                placeholder="Provide the reference number" :disabled="true"></b-form-input>
                        </b-form-group>
                    </b-col>
                </div>

                <div class="row">
                    <b-col style="padding-left: 0px">
                        <b-form-group id="input-group-2" label="Description :" label-for="input-2"
                            style="margin-top: 10px">
                        </b-form-group>

                        <div class="text-keep-line-break">
                            {{ nds_description }}
                        </div>
                    </b-col>
                </div>
            </b-card>

            <h4 style="margin-top: 5px" class="border-bottom bg-light p-2">
                Work Package:
            </h4>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px" v-for="(item, index) in collWP" :key="index">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Work Packages No -
                        {{ item.wp_no }} <span v-if="getWorkPackageDiffStatus(item) === 'updated'" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>

                        <span v-if="getWorkPackageDiffStatus(item) === 'new'" class="diff-pill diff-pill-new">
                            <i class="diff-pill-dot"></i> Newly Added
                        </span>
                    </h6>
                </template>

                <b-form-group id="input-group-wp1" label="Work Package Title :" label-for="input-4">
                    <b-form-input class="form-control" v-model="item.wp_title" placeholder="Work Package Title"
                        :disabled="true"></b-form-input>
                </b-form-group>

                <b-form-group id="input-group-wp3" label="Description :" label-for="input-4" style="margin-top: 10px">
                    <div class="text-keep-line-break">
                        {{ item.wp_desc }}
                    </div>
                </b-form-group>

                <b-row>
                    <div class="form-group col">
                        <b-form-group id="input-group-wp2" label="Work Package Leader :" label-for="input-4">
                            <b-form-input class="form-control" v-model="item.wp_leader"
                                placeholder="Work Package Leader" :disabled="true"></b-form-input>
                        </b-form-group>
                    </div>
                    <div class="form-group col">
                        <b-form-group id="input-group-wp3" label="Start Date :" label-for="input-4">
                            <b-form-input class="form-control" v-model="item.wp_start_dt"
                                placeholder="Work Package Leader" :disabled="true"></b-form-input>
                        </b-form-group>
                    </div>
                    <div class="form-group col">
                        <b-form-group id="input-group-wp3" label="End Date :" label-for="input-4">
                            <b-form-input class="form-control" v-model="item.wp_end_dt"
                                placeholder="Work Package Leader" :disabled="true"></b-form-input>
                        </b-form-group>
                    </div>
                </b-row>

                <b-form-group id="input-group-wp4" label="Work Package Objectives :" label-for="input-4"
                    style="margin-top: 10px">
                </b-form-group>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 50%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Objective</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in item.collObjective" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.objective_wp }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

                <b-form-group id="input-group-wp4" label="Team Members :" label-for="input-4" style="margin-top: 10px">
                </b-form-group>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Name</th>
                                <th class="text-no-wrap">Role</th>
                                <th class="text-no-wrap">Time Allocation</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in item.wp_team_member" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.wp_member.Title }}</td>
                                <td>{{ item.wp_role }}</td>
                                <td>{{ item.wp_time_allocation }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

                <b-form-group id="input-group-wp4" label="Work Package Task Breakdown :" label-for="input-4"
                    style="margin-top: 10px">
                </b-form-group>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Task Name</th>
                                <th class="text-no-wrap">Task Leader</th>
                                <th class="text-no-wrap">Deliverable Description</th>
                                <th class="text-no-wrap">Expected Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in item.wp_task_breakdown" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.wp_task_name }}</td>
                                <td>{{ item.wp_task_leader }}</td>
                                <td>{{ item.wp_del_desc }}</td>
                                <td>{{ item.wp_expected_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

                <b-form-group id="input-group-wp6" label="Dependencies :" label-for="input-4" style="margin-top: 10px">
                    <div class="text-keep-line-break">
                        {{ item.wp_dependencies }}
                    </div>
                </b-form-group>

                <b-form-group id="input-group-wp4" label="Work Package Deliverable :" label-for="input-4"
                    style="margin-top: 10px">
                </b-form-group>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Deliverable Name</th>
                                <th class="text-no-wrap">Deliverable Type</th>
                                <th class="text-no-wrap">Deliverable Description</th>
                                <th class="text-no-wrap">Responsible Person</th>
                                <th class="text-no-wrap">Expected Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in item.wp_del_breakdown" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.wp_del_name }}</td>
                                <td v-if="item.wp_del_type !== 'Other'">
                                    {{ item.wp_del_type }}
                                </td>
                                <td v-if="item.wp_del_type == 'Other'">
                                    {{ item.wp_del_type_oth }}
                                </td>
                                <td>{{ item.wp_del_description }}</td>
                                <td>{{ item.wp_del_rp }}</td>
                                <td>{{ item.wp_del_ed }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>

                <b-form-group id="input-group-wp4" label="Success Metrics :" label-for="input-4"
                    style="margin-top: 10px">
                </b-form-group>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">KPI</th>
                                <th class="text-no-wrap">Target</th>
                                <th class="text-no-wrap">Target Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in item.wp_collKPI" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.wp_kpi }}</td>
                                <td>{{ item.wp_target }}</td>
                                <td>{{ item.wp_target_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Key Deliverables or Milestones
                        for the project

                        <span v-if="isModifiedField('colldeliverables')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Deliverable Name</th>
                                <th class="text-no-wrap">Deliverable Type</th>
                                <th class="text-no-wrap">Deliverable Description</th>
                                <th class="text-no-wrap">Responsible Person</th>
                                <th class="text-no-wrap">Deliverable Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in colldeliverables" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.deliverable_name }}</td>
                                <td v-if="item.deliverable_type !== 'Other'">
                                    {{ item.deliverable_type }}
                                </td>
                                <td v-if="item.deliverable_type == 'Other'">
                                    {{ item.deliverable_type_oth }}
                                </td>
                                <td>{{ item.deliverable_description }}</td>
                                <td>{{ item.deliverable_rp }}</td>
                                <td>{{ item.deliverable_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>
            </b-card>

            <!-- <h4 class="border-bottom bg-light p-2">Resource Requirements:</h4>

      <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
        style="margin-top: 10px">
        <template #header>
          <h6 class="mb-0"><span class="oi oi-target"></span> Workforce</h6>
        </template>

        <b-row>
          <table class="table table-bordered table-sm" style="margin-top: 10px; width: 100%">
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Category</th>
                <th class="text-no-wrap">Grade</th>
                <th class="text-no-wrap">Description</th>
                <th class="text-no-wrap">Type</th>
                <th class="text-no-wrap">Position</th>
                <th class="text-no-wrap">Hire Date</th>
                <th class="text-no-wrap">FY25</th>
                <th class="text-no-wrap">FY26</th>
                <th class="text-no-wrap">FY27</th>
                <th class="text-no-wrap">FY28</th>
                <th class="text-no-wrap">FY29</th>
                <th class="text-no-wrap">5 Year total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in collWF" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.category }}</td>
                <td>{{ item.grade }}</td>
                <td>{{ item.wf_description }}</td>
                <td>{{ item.eType }}</td>
                <td>{{ item.position_category }}</td>
                <td>{{ item.wf_hire }}</td>
                <td>{{ item.cntFY2025 }}</td>
                <td>{{ item.cntFY2026 }}</td>
                <td>{{ item.cntFY2027 }}</td>
                <td>{{ item.cntFY2028 }}</td>
                <td>{{ item.cntFY2029 }}</td>
                <td>{{ total_wf(item) }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card> -->

            <h4 class="border-bottom bg-light p-2" v-if="canSeeBudgetSections" style="margin-top:10px">Budget
                Requirements:
            </h4>

            <b-card no-body v-if="canSeeBudgetSections" class="mb-3 shadow-sm">
                <b-card-header class="bg-info text-black d-flex align-items-center">
                    <i class="fas fa-sack-dollar mr-2"></i>
                    <span class="mb-0">Budget Requirements <span v-if="isModifiedField('budgetRequirements')"
                            class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span></span>

                </b-card-header>

                <b-card-body>
                    <b-table :items="budgetList" :fields="budgetFields" small hover responsive="sm" head-variant="dark"
                        show-empty class="mb-0">
                        <template #cell(description)="{ item }">
                            <span :title="item.description">
                                {{ item.description }}
                            </span>
                        </template>

                        <template #cell(justification)="{ item }">
                            <span :title="item.justification">
                                {{ item.justification }}
                            </span>
                        </template>

                        <template #cell(amount)="{ item }">
                            <div class="text-right">{{ fmtAmount(item.amount) }}</div>
                        </template>

                        <template #empty>
                            <div class="text-muted py-3">
                                No budget items added yet. Click <em>Add Item</em> to create one.
                            </div>
                        </template>
                    </b-table>
                </b-card-body>
            </b-card>

            <b-card no-body v-if="canSeeBudgetSections" class="mb-3 shadow-sm">
                <b-card-header class="bg-info text-white d-flex align-items-center">
                    <i class="fas fa-table mr-2"></i><span>Budget Summary</span>
                </b-card-header>

                <b-card-body>

                    <div v-if="summaryYears.length && budgetList.length">
                        <div class="table-responsive">
                            <table class="table table-sm table-bordered mb-0">
                                <thead class="thead-dark">
                                    <tr>
                                        <th class="align-middle">Type \\ Year</th>
                                        <th v-for="y in summaryYears" :key="'h-' + y" class="text-right">{{ y }}</th>
                                        <th class="text-right">Row Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- CAPEX -->


                                    <!-- Non-Staff OPEX -->
                                    <tr>
                                        <th class="align-middle">Non-Staff OPEX</th>
                                        <td v-for="y in summaryYears" :key="'opex-' + y" class="text-right">
                                            {{ fmtAmount(summaryMatrix['Non-Staff OPEX'][y] || 0) }}
                                        </td>
                                        <td class="text-right font-weight-bold">
                                            {{ fmtAmount(rowTotals['Non-Staff OPEX'] || 0) }}
                                        </td>
                                    </tr>

                                    <tr>
                                        <th class="align-middle">CAPEX</th>
                                        <td v-for="y in summaryYears" :key="'capex-' + y" class="text-right">
                                            {{ fmtAmount(summaryMatrix['CAPEX'][y] || 0) }}
                                        </td>
                                        <td class="text-right font-weight-bold">
                                            {{ fmtAmount(rowTotals['CAPEX'] || 0) }}
                                        </td>
                                    </tr>


                                </tbody>

                                <tfoot>
                                    <!-- Column totals before revenue -->
                                    <tr class="font-weight-bold table-info">
                                        <td>Total Budget</td>
                                        <td v-for="y in summaryYears" :key="'f-bud-' + y" class="text-right">
                                            {{ fmtAmount(colTotals[y] || 0) }}
                                        </td>
                                        <td class="text-right">{{ fmtAmount(grandTotal) }}</td>
                                    </tr>

                                </tfoot>
                            </table>
                        </div>
                    </div>
                    <div v-else class="text-muted">No budget data to summarize.</div>
                </b-card-body>
            </b-card>


            <!--

      <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
        style="margin-top: 10px">
        <template #header>
          <h6 class="mb-0"><span class="oi oi-target"></span> Budget</h6>
        </template>

        <table class="table table-bordered" style="width: 75%">
          <thead class="thead-light">
            <tr>
              <th style="width: 14.28%">QAR</th>
              <th style="width: 14.28%">FY25</th>
              <th style="width: 14.28%">FY26</th>
              <th style="width: 14.28%">FY27</th>
              <th style="width: 14.28%">FY28</th>
              <th style="width: 14.28%">FY29</th>
              <th style="width: 14.32%">5 Year total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in collBudget" :key="index">
              <td style="font-weight: bold">{{ item.type }}</td>
              <td>
                <input v-model.number="item.fy25" class="form-control" type="number" min="0" />
              </td>
              <td>
                <input v-model.number="item.fy26" class="form-control" type="number" />
              </td>
              <td>
                <input v-model.number="item.fy27" class="form-control" type="number" />
              </td>
              <td>
                <input v-model.number="item.fy28" class="form-control" type="number" />
              </td>
              <td>
                <input v-model.number="item.fy29" class="form-control" type="number" />
              </td>
              <td>{{ total_rowbudget(item) }}</td>
            </tr>
          </tbody>
          <tfoot role="rowgroup" class>
            <tr role="row" class>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                Net Funding
              </td>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                {{ total_colbudget(25) }}
              </td>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                {{ total_colbudget(26) }}
              </td>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                {{ total_colbudget(27) }}
              </td>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                {{ total_colbudget(28) }}
              </td>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                {{ total_colbudget(29) }}
              </td>
              <td role="columnheader" scope="colspan" class="text-left table-secondary" style="font-weight: bold">
                {{ total_budget() }}
              </td>
            </tr>
          </tfoot>
        </table>
      </b-card>

      <br />

      <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Capital Cost Breakdown
          </h6>
        </template>

        <b-row>
          <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Item Description</th>
                <th class="text-no-wrap">Amount</th>
                <th class="text-no-wrap">Year of Expenditure</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in colCC" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.cc_item_description }}</td>
                <td>{{ item.cc_amt }}</td>
                <td>{{ item.cc_year }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <br />

      <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Non-Staff Breakdown
          </h6>
        </template>

        <b-row>
          <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Item Description</th>
                <th class="text-no-wrap">Amount</th>
                <th class="text-no-wrap">Year of Expenditure</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in colNS" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.ns_item_description }}</td>
                <td>{{ item.ns_amt }}</td>
                <td>{{ item.ns_year }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <br />

      -->

            <!-- ===== Linked Grants ===== -->
            <b-card v-if="canSeeBudgetSections" no-body class="mb-3 shadow-sm">
                <b-card-header class="bg-primary text-white d-flex align-items-center">
                    <i class="fas fa-award mr-2"></i><span>Grants <span v-if="isModifiedField('grantsAwarded')"
                            class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span></span>
                </b-card-header>
                <b-card-body>


                    <b-table :items="grantsAwarded" :fields="grantMergedFields" small hover head-variant="dark"
                        show-empty class="mb-0 table-fixed">
                        <!-- Fixed column widths (20/15/10/10/10/10/10/10/5) -->
                        <template #table-colgroup>
                            <col :style="grantColW.name" />
                            <col :style="grantColW.code" />
                            <col :style="grantColW.other" /> <!-- Period -->
                            <col :style="grantColW.other" /> <!-- Total Grant -->
                            <col :style="grantColW.other" /> <!-- 2026 -->
                            <col :style="grantColW.other" /> <!-- 2027 -->
                            <col :style="grantColW.other" /> <!-- 2028 -->
                            <col :style="grantColW.other" /> <!-- 2029 -->
                            <col :style="grantColW.action" />
                        </template>

                        <!-- Cells -->
                        <template #cell(projectName)="{ item }">
                            <span class="d-inline-block text-truncate" style="max-width:100%">{{ item.project_name
                                }}</span>
                        </template>

                        <template #cell(projectCode)="{ item }">
                            <span class="d-inline-block text-truncate" style="max-width:100%">{{ item.project_code
                                }}</span>
                        </template>

                        <template #cell(period)="{ item }">
                            {{ fmtDate(item.startdate) }} – {{ fmtDate(item.enddate) }}
                        </template>

                        <template #cell(totalGrant)="{ item }">
                            <div class="text-right">{{ fmtAmount(item.totalgrant || 0) }}</div>
                        </template>

                        <template #cell(y2026)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearSumFor(item, '2026')) }}</div>
                        </template>
                        <template #cell(y2027)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearSumFor(item, '2027')) }}</div>
                        </template>
                        <template #cell(y2028)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearSumFor(item, '2028')) }}</div>
                        </template>
                        <template #cell(y2029)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearSumFor(item, '2029')) }}</div>
                        </template>

                        <!-- Actions (optional View link) -->
                        <template #cell(actions)="ctx">
                            <b-link class="btn btn-outline-secondary btn-sm" style="margin-left: 5px" title="View"
                                target="_blank"
                                :href="'https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppGrant/index.aspx#/grant/view/' + ctx.item.id">
                                <span class="oi oi-eye"></span>View</b-link>
                        </template>

                        <!-- Column totals footer -->
                        <template #custom-foot>
                            <tr class="font-weight-bold table-info">
                                <td></td> <!-- Grant Name -->
                                <td></td> <!-- Grant Code -->
                                <td class="text-right">Total</td> <!-- under Period -->
                                <td class="text-right">{{ fmtAmount(grantTotals.totalGrant) }}</td>
                                <td class="text-right">{{ fmtAmount(grantTotals.y2026) }}</td>
                                <td class="text-right">{{ fmtAmount(grantTotals.y2027) }}</td>
                                <td class="text-right">{{ fmtAmount(grantTotals.y2028) }}</td>
                                <td class="text-right">{{ fmtAmount(grantTotals.y2029) }}</td>
                                <td></td> <!-- Action -->
                            </tr>
                        </template>

                        <template #empty>
                            <div class="text-muted py-3">No grants available.</div>
                        </template>
                    </b-table>
                </b-card-body>
            </b-card>

            <!-- ===== Lab Project Revenue (View) ===== -->
            <b-card v-if="canSeeBudgetSections" no-body class="mb-3 shadow-sm">
                <b-card-header class="bg-primary text-white d-flex align-items-center">
                    <i class="fas fa-flask mr-2"></i><span>Lab Project Revenue <span
                            v-if="isModifiedField('lab_project')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span></span>
                </b-card-header>

                <b-card-body>
                    <b-table :items="lab_project" :fields="labViewFields" small hover head-variant="dark" show-empty
                        class="mb-0 table-fixed">
                        <!-- Fixed column widths -->
                        <template #table-colgroup>
                            <col :style="labViewColW.name" /> <!-- Lab Name (10%) -->
                            <col :style="labViewColW.title" /> <!-- Project Title (15%) -->
                            <col :style="labViewColW.work" /> <!-- Work Type (10%) -->
                            <col :style="labViewColW.other" /> <!-- Period (10%) -->
                            <col :style="labViewColW.other" /> <!-- Total Revenue (10%) -->
                            <col :style="labViewColW.other" /> <!-- 2026 (10%) -->
                            <col :style="labViewColW.other" /> <!-- 2027 (10%) -->
                            <col :style="labViewColW.other" /> <!-- 2028 (10%) -->
                            <col :style="labViewColW.other" /> <!-- 2029 (10%) -->
                        </template>

                        <!-- Cells -->
                        <template #cell(labName)="{ item }">
                            {{ item.main_lab }} - {{ item.lab }}
                        </template>

                        <template #cell(project_title)="{ item }">
                            <span class="d-inline-block text-truncate" style="max-width:100%">{{ item.project_title
                                }}</span>
                        </template>

                        <template #cell(work_type)="{ item }">
                            {{ item.work_type }}
                        </template>

                        <template #cell(period)="{ item }">
                            {{ fmtDate(item.wt_start_dt) }} – {{ fmtDate(item.wt_end_dt) }}
                        </template>

                        <template #cell(totalRevenue)="{ item }">
                            <div class="text-right">{{ fmtAmount(totalRevenueFor(item)) }}</div>
                        </template>

                        <template #cell(y2026)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2026')) }}</div>
                        </template>
                        <template #cell(y2027)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2027')) }}</div>
                        </template>
                        <template #cell(y2028)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2028')) }}</div>
                        </template>
                        <template #cell(y2029)="{ item }">
                            <div class="text-right">{{ fmtAmount(yearRevenueFor(item, '2029')) }}</div>
                        </template>

                        <!-- Column totals footer -->
                        <template #custom-foot>
                            <tr class="font-weight-bold table-info">
                                <td></td> <!-- Lab Name -->
                                <td></td> <!-- Project Title -->
                                <td></td> <!-- Period -->
                                <td class="text-right">Total</td> <!-- label under Work Type/Period -->
                                <td class="text-right">{{ fmtAmount(labViewTotals.totalRevenue) }}</td>
                                <td class="text-right">{{ fmtAmount(labViewTotals.y2026) }}</td>
                                <td class="text-right">{{ fmtAmount(labViewTotals.y2027) }}</td>
                                <td class="text-right">{{ fmtAmount(labViewTotals.y2028) }}</td>
                                <td class="text-right">{{ fmtAmount(labViewTotals.y2029) }}</td>
                                <td></td> <!-- Action -->
                            </tr>
                        </template>

                        <template #cell(actions)="ctx">
                            <b-link class="btn btn-outline-secondary btn-sm" style="margin-left: 5px" title="View"
                                target="_blank"
                                :href="'https://hbkuedu.sharepoint.com/sites/Qeeri/projects/AppLP/index.aspx#/lab/view/' + ctx.item.ID">
                                <span class="oi oi-eye"></span>View</b-link>
                        </template>

                        <template #empty>
                            <div class="text-muted py-3">No lab projects linked.</div>
                        </template>
                    </b-table>
                </b-card-body>
            </b-card>





            <!-- <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white">
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Non Research Grant Revenue
          </h6>
        </template>

        <b-row>
          <table class="table table-bordered table-sm" style="margin-top: 10px; width: 85%">
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Item Description</th>
                <th class="text-no-wrap">Amount</th>
                <th class="text-no-wrap">Year of Receipt</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in colREV" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.rev_item_description }}</td>
                <td>{{ item.rev_amt }}</td>
                <td>{{ item.rev_year }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card> -->

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Lab and Equipment use <span
                            v-if="isModifiedField('lab_equipment')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <div class="row">
                    <div class="text-keep-line-break">
                        {{ lab_equipment }}
                    </div>
                </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Risk Management <span v-if="isModifiedField('collRisk')"
                            class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <b-row>
                    <table v-if="collRisk.length > 0" class="table table-bordered table-sm"
                        style="margin-top: 10px; width: 75%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">Risks</th>
                                <th class="text-no-wrap">Likelihood</th>
                                <th class="text-no-wrap">Impact</th>
                                <th class="text-no-wrap">Mitigation Plan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in collRisk" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.project_risk }}</td>
                                <td>{{ item.risk_frequency }}</td>
                                <td>{{ item.risk_impact }}</td>
                                <td>{{ item.risk_mitigation }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>
            </b-card>

            <br />
            <h4 class="border-bottom bg-light p-2">
                Outcomes (Specify target numbers for each expected outcome): <span v-if="isModifiedField('outcome')"
                    class="diff-pill">
                    <i class="diff-pill-dot"></i> Modified
                </span>
            </h4>

            <div class="row">
                <div class="col-9">
                    <b-table-simple>
                        <b-tbody>
                            <b-tr>
                                <b-td style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  ">
                                    <span>Number of high impact peer-reviewed publications
                                    </span></b-td>
                                <b-td style="width: 25%">
                                    <div class="input-group">
                                        <b-form-input v-model="outcome.publication" type="number"
                                            min="0"></b-form-input>
                                    </div>
                                </b-td>
                            </b-tr>
                            <b-tr>
                                <b-td style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  ">
                                    <span>Number of inventions/patents submitted </span></b-td>
                                <b-td style="width: 25%">
                                    <div class="input-group">
                                        <b-form-input v-model="outcome.patents" type="number" min="0"></b-form-input>
                                    </div>
                                </b-td>
                            </b-tr>
                            <b-tr>
                                <b-td style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  ">
                                    <span>Number of Master's and PhD Students
                                        supervised/co-supervised
                                    </span></b-td>
                                <b-td style="width: 25%">
                                    <div class="input-group">
                                        <b-form-input v-model="outcome.supervised" type="number" min="0"></b-form-input>
                                    </div>
                                </b-td>
                            </b-tr>
                            <b-tr>
                                <b-td style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  ">
                                    <span>Number of external research grants secured </span></b-td>
                                <b-td style="width: 25%">
                                    <div class="input-group">
                                        <b-form-input v-model="outcome.grants" type="number" min="0"></b-form-input>
                                    </div>
                                </b-td>
                            </b-tr>
                            <b-tr>
                                <b-td style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  ">
                                    <span>Total amount of external research grants secured
                                    </span></b-td>
                                <b-td style="width: 25%">
                                    <div class="input-group">
                                        <b-form-input v-model="outcome.grants_amt" type="number" min="0"></b-form-input>
                                    </div>
                                </b-td>
                            </b-tr>
                        </b-tbody>
                    </b-table-simple>
                </div>
            </div>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Success Metrics - Identify the
                        criteria for measuring the scuccess of the project <span v-if="isModifiedField('collKPI')"
                            class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <b-row>
                    <table class="table table-bordered table-sm" style="margin-top: 10px; width: 75%">
                        <thead class="thead-dark">
                            <tr>
                                <th class="">S#</th>
                                <th class="text-no-wrap">KPI</th>
                                <th class="text-no-wrap">Target</th>
                                <th class="text-no-wrap">Target Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in collKPI" :key="index">
                                <td class="text-muted">{{ index + 1 }}</td>
                                <td>{{ item.kpi }}</td>
                                <td>{{ item.kpi_target }}</td>
                                <td>{{ item.target_dt }}</td>
                            </tr>
                        </tbody>
                    </table>
                </b-row>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Timeline & Milestones
                    </h6>
                </template>
                <div class="container">
                    <div ref="ganttContainer" class="left-container"></div>
                </div>
            </b-card>

            <b-card bg-variant="light" border-variant="info" header-bg-variant="info" header-text-variant="white"
                style="margin-top: 10px">
                <template #header>
                    <h6 class="mb-0">
                        <span class="oi oi-target"></span> Link to Other
                        Initiatives/Projects <span v-if="isModifiedField('link_other_initiative')" class="diff-pill">
                            <i class="diff-pill-dot"></i> Modified
                        </span>
                    </h6>
                </template>

                <div class="row">
                    <div class="text-keep-line-break">
                        {{ link_other_initiative }}
                    </div>
                </div>
            </b-card>

            <hr />

            <!-- Scroll to Top Button -->
            <button v-show="showScrollTop" @click="scrollToTop" class="scroll-to-top" aria-label="Scroll to top">
                <i class="fas fa-arrow-up"></i>
            </button>
        </b-overlay>
    </div>
</template>
<style>
@import "~dhtmlx-gantt/codebase/dhtmlxgantt.css";

@media (min-width: 1200px) {
    .modal-xl {
        max-width: 1300px !important;
    }
}

.container {
    height: 30vh;
    width: 100%;
}

.left-container {
    overflow: hidden;
    position: relative;
    height: 100%;
    width: 1550px;
}

.gantt_grid_scale,
.gantt_task_scale,
.gantt_task_vscroll {
    background-color: #eee;
    font-weight: bold;
}

.gantt_row.odd {
    background-color: #f4f4fb;
}

.container,
.container-fluid,
.container-lg,
.container-md,
.container-sm,
.container-xl,
.container-xxl {
    --bs-gutter-x: 1.5rem;
    --bs-gutter-y: 0;
    width: 100%;
    padding-right: calc(var(--bs-gutter-x) * 0.5);
    padding-left: calc(var(--bs-gutter-x) * 0.5);
    margin-right: auto;
    margin-left: 0px !important;
}


.scroll-to-top {
    position: fixed;
    bottom: 20px;
    right: 95px;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    color: white;
    border: none;
    width: 65px;
    height: 65px;
    border-radius: 50%;
    font-size: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
    transition: transform 0.2s ease, background 0.3s ease;
}

.scroll-to-top:hover {
    transform: scale(1.1);
    background: linear-gradient(135deg, #00f2fe, #4facfe);
}

.diff-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: 8px;
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    color: #ffffff;
    background: linear-gradient(90deg, #dc3545 0%, #ff6b6b 100%);
    border: 1px solid #b02a37;
    border-radius: 999px;
    vertical-align: middle;
    box-shadow: 0 2px 6px rgba(220, 53, 69, 0.35);
    text-transform: uppercase;
    letter-spacing: 0.4px;
}

.diff-pill-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ffffff;
    display: inline-block;
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.25);
}

/* Optional hover pulse for more attention */
.diff-pill:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(220, 53, 69, 0.45);
    transition: all 0.15s ease-in-out;
}
</style>
<script>
import dataAccess from "@/data_access/PIBLL";

import { gantt } from "dhtmlx-gantt";

import moment from "moment";

gantt.plugins({
    tooltip: true,
});

export default {
    data() {
        return {

            baseVersionRow: null,     // v1 row currently shown in this page
            compareVersionRow: null,  // v2 row (if exists)


            requestLPI: null,
            requestor: null,
            currentUserEmail: '',
            srd_list: [],
            //  extraListA: ['talansari@hbku.edu.qa', 'cchee@hbku.edu.qa', 'malazba@hbku.edu.qa', 'SBhandari@hbku.edu.qa', 'healmulla@hbku.edu.qa'],

            extraListA: [],                 // ← will be filled from SP list
            extraListALoading: false,
            extraListAError: null,
            extraListB: [],
            showScrollTop: false,
            task_data: [],
            tasks: {
                data: [],
            },
            show: true,
            requestId: 0,
            project_title: "",
            project_start: "",
            project_end: "",
            project_duration: null,
            project_status: "",
            ongoing_status: "",
            project_description: "",
            current_knowledge: "",
            new_knowledge: "",
            ref_nds: "",
            nds_description: "",
            initiative_options: [],
            initiative: null,

            colldeliverables: [],

            deliverable_name: "",
            deliverable_type: "",
            deliverable_type_oth: "",
            deliverable_description: "",
            deliverable_rp: "",
            deliverable_dt: "",

            isDeliverableDel: false,
            deliverableData: null,
            deliverableIndex: null,

            isdeliverableError: false,

            team_member: [],
            member: "",
            role: "",
            time_allocation: "",
            isMemberDel: false,
            memberData: null,
            memberIndex: null,

            project_risk: "",
            risk_frequency: "",
            risk_impact: "",
            risk_mitigation: "",

            collRisk: [],
            isRiskError: false,

            isRiskDel: false,
            riskData: null,
            riskIndex: null,

            lab_equipment: "",

            outcome: {
                publication: null,
                patents: null,
                supervised: null,
                grants: null,
                grants_amt: null,
            },

            link_other_initiative: "",

            kpi: "",
            kpi_target: null,
            target_dt: "",

            collKPI: [],

            isKPIDel: false,
            kpiData: null,
            kpiIndex: null,

            isKPIError: false,

            pack_no: null,

            wp_title: "",
            wp_desc: "",
            wp_leader: "",

            wp_start_dt: "",

            wp_end_dt: "",

            wp_dependencies: "",

            collObjective: [],
            objective_wp: "",

            isobjWPDel: false,
            objWPData: null,
            objWPIndex: null,

            wp_team_member: [],
            wp_member: "",
            wp_role: "",
            wp_time_allocation: "",
            wp_isMemberDel: false,
            wp_memberData: null,
            wp_memberIndex: null,

            wp_task_name: "",
            wp_task_leader: "",
            wp_del_desc: "",
            wp_expected_dt: "",

            wp_task_breakdown: [],
            wp_isTaskDel: false,
            wp_taskData: null,
            wp_taskIndex: null,

            wp_del_name: "",
            wp_del_type: "",
            wp_del_type_oth: "",
            wp_del_description: "",
            wp_del_ed: "",
            wp_del_rp: "",

            wp_del_breakdown: [],
            wp_isSDDel: false,
            wp_delData: null,
            wp_delIndex: null,

            wp_kpi: "",
            wp_target: "",
            wp_target_dt: "",

            wp_collKPI: [],

            wp_isKPIDel: false,
            wp_kpiData: null,
            wp_kpiIndex: null,

            collWP: [],

            wpmode: "",

            wpEditIndex: null,

            category: "",
            grade: "",
            wf_description: "",
            position_category: "",
            wf_hire: "",
            eType: "",
            cntFY2025: null,
            cntFY2026: null,
            cntFY2027: null,
            cntFY2028: null,
            cntFY2029: null,

            collWF: [],

            isWFDel: false,
            wfData: null,
            wfIndex: null,

            isWFError: false,

            collBudget: [],

            cc_item_description: "",
            cc_amt: null,
            cc_year: "",

            colCC: [],

            isCCDel: false,
            ccData: null,
            ccIndex: null,

            ns_item_description: "",
            ns_amt: null,
            ns_year: "",

            colNS: [],

            isNSDel: false,
            nsData: null,
            nsIndex: null,

            rev_item_description: "",
            rev_amt: null,
            rev_year: "",

            colREV: [],

            isREVDel: false,
            revData: null,
            revIndex: null,

            wp_no: 0,
            edit_wp_no: 0,

            isCCError: false,
            isNSError: false,
            isREVError: false,

            isMWPDel: false,
            mwpData: null,
            mwpIndex: null,

            lpi: "",

            keywords: [],

            revenueByYear: {},
            budgetList: ([]),

            budgetFields: [
                {
                    key: 'financialYear', label: 'Year',
                    thClass: 'align-middle', tdClass: 'align-middle',
                    thStyle: { width: '90px' }
                },

                {
                    key: 'budgetType', label: 'Type',
                    thClass: 'align-middle', tdClass: 'align-middle',
                    thStyle: { width: '160px' }
                },

                // include if you added Work Package
                {
                    key: 'workPackage', label: 'Work Package',
                    thClass: 'align-middle', tdClass: 'align-middle',
                    thStyle: { width: '180px' }
                },

                {
                    key: 'description', label: 'Description',
                    thClass: 'align-middle', tdClass: 'align-middle',
                    thStyle: { width: '30%' }
                },

                {
                    key: 'amount', label: 'Amount (QAR)',
                    thClass: 'text-right align-middle', tdClass: 'text-right align-middle',
                    thStyle: { width: '140px' }
                },

                {
                    key: 'justification', label: 'Justification',
                    thClass: 'align-middle', tdClass: 'align-middle',
                    thStyle: { width: '30%' }
                },

            ],

            yearOptions: [
                { text: 'Select...', value: null },
                { text: '2026', value: '2026' },
                { text: '2027', value: '2027' },
                { text: '2028', value: '2028' },
                { text: '2029', value: '2029' },
            ],
            typeOptions: [
                { text: 'Select...', value: null },
                { text: 'CAPEX', value: 'CAPEX' },
                { text: 'Non-Staff OPEX', value: 'Non-Staff OPEX' },
            ],
            grantsAwarded: [],
            lab_project: [],
            grantViewFields: [
                { key: 'project', label: 'Project' },
                { key: 'period', label: 'Period' },
                { key: 'totalgrant', label: 'Total Grant', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'actions', label: 'Actions', thClass: 'text-center', tdClass: 'text-center', thStyle: { width: '120px' } },
            ],
            rowHeaderWidth: '220px',
            yearColWidth: '140px',
            totalColWidth: '140px',

            grantMergedFields: [
                { key: 'projectName', label: 'Grant Name' },
                { key: 'projectCode', label: 'Grant Code' },
                { key: 'period', label: 'Period' },
                { key: 'totalGrant', label: 'Total Grant', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2026', label: '2026', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2027', label: '2027', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2028', label: '2028', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2029', label: '2029', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'actions', label: 'Action', thClass: 'text-center', tdClass: 'text-center' },
            ],

            labViewFields: [
                { key: 'labName', label: 'Lab Name' },                 // (main_lab - lab)
                { key: 'project_title', label: 'Project Title' },            // project_title
                { key: 'work_type', label: 'Work Type' },                // work_type
                { key: 'period', label: 'Period' },                   // wt_start_dt - wt_end_dt
                { key: 'totalRevenue', label: 'Total Revenue', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2026', label: '2026', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2027', label: '2027', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2028', label: '2028', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'y2029', label: '2029', thClass: 'text-right', tdClass: 'text-right' },
                { key: 'actions', label: 'Action', thClass: 'text-center', tdClass: 'text-center' },
            ],
        };
    },
    watch: {
        collWP: function (after, before) {
            // alert("change");
            gantt.clearAll();
            // this.wp_no = this.wp_no + 7;

            this.collWP.map(function (o) {
                var taskId = gantt.addTask({
                    id: o.wp_no,
                    text: "Work Package No - " + o.wp_no,
                    start_date: o.wp_start_dt,
                    end_date: o.wp_end_dt,
                    project_title: o.wp_title,
                });
            });

            gantt.refreshData();

            gantt.render();
        },
    },
    computed: {
        allowedEmailsSet() {
            const set = new Set();

            // 1) Author + lpi from this.form (SharePoint people pickers)
            // this.normalizeEmails(this.requestLPI);
            //  this.normalizeEmails(this.requestor);

            if (this.requestLPI) set.add(String(this.requestLPI.EMail).toLowerCase());
            if (this.requestor) set.add(String(this.requestor.EMail).toLowerCase());


            //   console.log(this.requestor.EMail)

            // 2) initiative.center -> lookup srd in srd_list -> add its people emails
            this.srdEmailsForCenter().forEach(e => set.add(e));

            // 3) extra lists (plain email arrays or strings)
            this.normalizeEmails(this.extraListA).forEach(e => set.add(e));
            this.normalizeEmails(this.extraListB).forEach(e => set.add(e));

            return set;
        },

        // final flag the template uses
        canSeeBudgetSections() {

            const me = (this.currentUserEmail || '').trim().toLowerCase();
            if (!me) return false;

            // console.log(this.allowedEmailsSet)
            return this.allowedEmailsSet.has(me);
        },
        labViewColW() {
            return {
                name: { width: '10%' }, // Lab Name
                title: { width: '15%' }, // Project Title
                work: { width: '10%' }, // Work Type
                other: { width: '10%' }, // Period, Total Revenue, 2026..2029
            };
        },

        // Column totals for the footer
        labViewTotals() {
            const sum = { totalRevenue: 0, y2026: 0, y2027: 0, y2028: 0, y2029: 0 };
            (this.lab_project || []).forEach(row => {
                sum.totalRevenue += Number(this.totalRevenueFor(row)) || 0;
                sum.y2026 += Number(this.yearRevenueFor(row, '2026')) || 0;
                sum.y2027 += Number(this.yearRevenueFor(row, '2027')) || 0;
                sum.y2028 += Number(this.yearRevenueFor(row, '2028')) || 0;
                sum.y2029 += Number(this.yearRevenueFor(row, '2029')) || 0;
            });
            return sum;
        },
        grantColW() {
            return {
                name: { width: '20%' },
                code: { width: '15%' },
                other: { width: '10%' }, // Period, Total, 2026–2029
                action: { width: '5%' },
            };
        },

        // Column totals
        grantTotals() {
            const sum = { totalGrant: 0, y2026: 0, y2027: 0, y2028: 0, y2029: 0 };
            (this.grantsAwarded || []).forEach(g => {
                sum.totalGrant += Number(g.totalgrant) || 0;
                sum.y2026 += this.yearSumFor(g, '2026') || 0;
                sum.y2027 += this.yearSumFor(g, '2027') || 0;
                sum.y2028 += this.yearSumFor(g, '2028') || 0;
                sum.y2029 += this.yearSumFor(g, '2029') || 0;
            });
            return sum;
        },
        colStyleRowHeader() { return { width: this.rowHeaderWidth }; },
        colStyleYear() { return { width: this.yearColWidth }; },
        colStyleTotal() { return { width: this.totalColWidth }; },

        // rows for the Grant Total matrix
        grantCategories() {
            return ['personnel', 'consumables', 'equipment', 'travel'];
        },

        // years strictly from the saved grant data
        grantYears() {
            const yrs = new Set();
            (this.grantsAwarded || []).forEach(g => {
                (g.budgetByYearNormalized || []).forEach(r => {
                    const y = String(r.year || '').trim();
                    if (y) yrs.add(y);
                });
            });
            return Array.from(yrs).sort((a, b) => {
                const an = parseInt(a, 10), bn = parseInt(b, 10);
                if (!isNaN(an) && !isNaN(bn) && an !== bn) return an - bn;
                return a.localeCompare(b);
            });
        },

        // matrix[category][year] summed across all linked grants
        grantMatrix() {
            const m = {};
            this.grantCategories.forEach(cat => {
                m[cat] = {};
                this.grantYears.forEach(y => { m[cat][y] = 0; });
            });

            (this.grantsAwarded || []).forEach(g => {
                (g.budgetByYearNormalized || []).forEach(r => {
                    const y = String(r.year);
                    if (!this.grantYears.includes(y)) return;
                    this.grantCategories.forEach(cat => {
                        m[cat][y] += Number(r[cat]) || 0;
                    });
                });
            });

            return m;
        },

        // totals
        grantRowTotals() {
            const out = {};
            this.grantCategories.forEach(cat => {
                out[cat] = this.grantYears.reduce((sum, y) => sum + (Number(this.grantMatrix[cat]?.[y]) || 0), 0);
            });
            return out;
        },
        grantColTotals() {
            const out = {};
            this.grantYears.forEach(y => {
                out[y] = this.grantCategories.reduce((sum, cat) => sum + (Number(this.grantMatrix[cat]?.[y]) || 0), 0);
            });
            return out;
        },
        grantGrandTotal() {
            return Object.values(this.grantColTotals).reduce((a, b) => a + (Number(b) || 0), 0);
        },
        summaryTypes() {
            return ['CAPEX', 'Non-Staff OPEX'];
        },

        // Columns (prefer your fixed yearOptions if present; otherwise derive from data)
        summaryYears() {
            const fixed = (this.yearOptions || [])
                .map(o => o && o.value)
                .filter(Boolean);
            if (fixed.length) return fixed;

            const yrs = Array.from(
                new Set((this.budgetList || [])
                    .map(b => String(b.financialYear || '').trim())
                    .filter(Boolean))
            );
            // simple ascending sort (keeps 2026, 2027, 2028 in order)
            return yrs.sort((a, b) => a.localeCompare(b));
        },

        // Matrix totals per Type x Year
        summaryMatrix() {
            const normalize = (t) => {
                if (!t) return '';
                const s = String(t).toLowerCase().replace(/[\s_-]+/g, '');
                if (s === 'capex') return 'CAPEX';
                if (s.includes('nonstaffopex') || s.includes('opex')) return 'Non-Staff OPEX';
                return t;
            };

            const m = {};
            const types = this.summaryTypes;    // ['CAPEX','Non-Staff OPEX']
            const years = this.summaryYears;    // e.g. ['2026','2027','2028']

            types.forEach(t => {
                m[t] = {};
                years.forEach(y => (m[t][y] = 0));
            });

            (this.budgetList || []).forEach(item => {
                const y = String(item.financialYear || '').trim();
                const t = normalize(item.budgetType);
                const amt = Number(item.amount) || 0;
                if (!y || !years.includes(y)) return;
                if (!types.includes(t)) return;
                m[t][y] += amt;
            });

            return m;
        },

        // Row totals per Type
        rowTotals() {
            const totals = {};
            Object.keys(this.summaryMatrix).forEach(t => {
                totals[t] = Object.values(this.summaryMatrix[t])
                    .reduce((a, b) => a + (Number(b) || 0), 0);
            });
            return totals;
        },

        // Column totals per Year
        colTotals() {
            const totals = {};
            this.summaryYears.forEach(y => {
                totals[y] = this.summaryTypes
                    .reduce((sum, t) => sum + (Number(this.summaryMatrix[t]?.[y]) || 0), 0);
            });
            return totals;
        },

        // Grand total
        grandTotal() {
            return Object.values(this.colTotals)
                .reduce((a, b) => a + (Number(b) || 0), 0);
        },

        revenueGrandTotal() {
            return (this.summaryYears || []).reduce((sum, y) => {
                return sum + (Number(this.revenueByYear[y]) || 0);
            }, 0);
        },

        colNetTotals() {
            const out = {};
            (this.summaryYears || []).forEach(y => {
                const budget = Number(this.colTotals[y]) || 0;
                const rev = Number(this.revenueByYear[y]) || 0;
                out[y] = budget - rev;
            });
            return out;
        },

        // Grand NET total across all years
        netGrandTotal() {
            return (Number(this.grandTotal) || 0) - (Number(this.revenueGrandTotal) || 0);
        },
    },
    methods: {

        // ADD inside methods: { ... }

        parseMaybeJson(val) {
            if (val == null) return "";
            if (typeof val !== "string") return val;

            const s = val.trim();
            if (!s) return "";

            if (
                (s.startsWith("{") && s.endsWith("}")) ||
                (s.startsWith("[") && s.endsWith("]"))
            ) {
                try {
                    return JSON.parse(s);
                } catch (e) {
                    return s;
                }
            }

            return s;
        },

        normalizeCompare(val) {
            const v = this.parseMaybeJson(val);

            if (v == null) return "";

            if (Array.isArray(v)) {
                return v.map(x => this.normalizeCompare(x));
            }

            if (v && typeof v === "object") {
                const out = {};
                Object.keys(v).sort().forEach(k => {
                    out[k] = this.normalizeCompare(v[k]);
                });
                return out;
            }

            if (typeof v === "string") {
                return v
                    .replace(/<[^>]*>/g, " ")      // remove html tags if any
                    .replace(/&nbsp;/gi, " ")
                    .replace(/&amp;/gi, "&")
                    .replace(/&quot;/gi, '"')
                    .replace(/&#39;/gi, "'")
                    .replace(/\u00A0/g, " ")       // non-breaking space
                    .replace(/\r\n/g, "\n")
                    .replace(/\r/g, "\n")
                    .replace(/\s+/g, " ")
                    .trim();
            }

            return v;
        },

        deepEqualCompare(a, b) {
            const na = this.normalizeCompare(a);
            const nb = this.normalizeCompare(b);

            // direct compare for simple text/number/boolean
            if (
                typeof na !== "object" &&
                typeof nb !== "object"
            ) {
                return String(na) === String(nb);
            }

            return JSON.stringify(na) === JSON.stringify(nb);
        },

        getByPath(obj, path) {
            if (!obj || !path) return undefined;
            return String(path).split(".").reduce((cur, key) => {
                return cur && cur[key] !== undefined ? cur[key] : undefined;
            }, obj);
        },

        isModifiedField(path) {

            debugger;
            if (!this.compareVersionRow) return false;
            const v1 = this.getByPath(this.baseVersionRow, path);
            const v2 = this.getByPath(this.compareVersionRow, path);

            if (path === "project_description") {
                console.log("V1:", this.normalizeCompare(v1));
                console.log("V2:", this.normalizeCompare(v2));
            }
            return !this.deepEqualCompare(v1, v2);
        },

        getListFromRow(rowObj, listPath) {
            const raw = this.getByPath(rowObj, listPath);
            const parsed = this.parseMaybeJson(raw);
            return Array.isArray(parsed) ? parsed : [];
        },

        rowKeyFor(listPath, row) {
            if (!row) return "";

            if (listPath === "team_member") {
                return [
                    row?.member?.Id || row?.member?.ID || "",
                    row?.member?.Title || "",
                    row?.role || ""
                ].join("|");
            }

            if (listPath === "collWP") {
                return String(row?.wp_no || "").trim();
            }

            if (listPath === "colldeliverables") {
                return [
                    row?.deliverable_name || "",
                    row?.deliverable_rp || "",
                    row?.deliverable_dt || ""
                ].join("|");
            }

            if (listPath === "collRisk") {
                return [
                    row?.project_risk || "",
                    row?.risk_frequency || "",
                    row?.risk_impact || ""
                ].join("|");
            }

            if (listPath === "collKPI") {
                return [
                    row?.kpi || "",
                    row?.kpi_target || "",
                    row?.target_dt || ""
                ].join("|");
            }

            if (listPath === "budgetRequirements") {
                return [
                    row?.financialYear || "",
                    row?.budgetType || "",
                    row?.workPackage || "",
                    row?.description || ""
                ].join("|");
            }

            if (listPath === "grantsAwarded") {
                return [
                    row?.id || row?.ID || "",
                    row?.project_code || ""
                ].join("|");
            }

            if (listPath === "lab_project") {
                return [
                    row?.ID || "",
                    row?.project_title || "",
                    row?.work_type || ""
                ].join("|");
            }

            return JSON.stringify(this.normalizeCompare(row));
        },

        isModifiedRow(listPath, row) {
            if (!this.compareVersionRow) return false;

            const compareList = this.getListFromRow(this.compareVersionRow, listPath);

            // ----- Special handling only for Work Package -----
            if (listPath === "collWP") {
                const rowTitle = (row?.wp_title || "").toString().trim().toLowerCase();

                const match = compareList.find(x =>
                    (x?.wp_title || "").toString().trim().toLowerCase() === rowTitle
                );

                if (!match) return true;

                const normalizeWp = (wp) => {
                    const clone = JSON.parse(JSON.stringify(wp || {}));

                    // sort nested arrays so order difference does not trigger false compare
                    if (Array.isArray(clone.collObjective)) {
                        clone.collObjective = clone.collObjective
                            .map(x => ({
                                objective_wp: (x?.objective_wp || "").toString().trim()
                            }))
                            .sort((a, b) => a.objective_wp.localeCompare(b.objective_wp));
                    }

                    if (Array.isArray(clone.wp_team_member)) {
                        clone.wp_team_member = clone.wp_team_member
                            .map(x => ({
                                name: (x?.wp_member?.Title || "").toString().trim(),
                                role: (x?.wp_role || "").toString().trim(),
                                time: Number(x?.wp_time_allocation || 0)
                            }))
                            .sort((a, b) => (a.name + a.role).localeCompare(b.name + b.role));
                    }

                    if (Array.isArray(clone.wp_task_breakdown)) {
                        clone.wp_task_breakdown = clone.wp_task_breakdown
                            .map(x => ({
                                wp_task_name: (x?.wp_task_name || "").toString().trim(),
                                wp_task_leader: (x?.wp_task_leader || "").toString().trim(),
                                wp_del_desc: (x?.wp_del_desc || "").toString().trim(),
                                wp_expected_dt: x?.wp_expected_dt || ""
                            }))
                            .sort((a, b) => a.wp_task_name.localeCompare(b.wp_task_name));
                    }

                    if (Array.isArray(clone.wp_del_breakdown)) {
                        clone.wp_del_breakdown = clone.wp_del_breakdown
                            .map(x => ({
                                wp_del_name: (x?.wp_del_name || "").toString().trim(),
                                wp_del_type: (x?.wp_del_type || "").toString().trim(),
                                wp_del_description: (x?.wp_del_description || "").toString().trim(),
                                wp_del_ed: x?.wp_del_ed || "",
                                wp_del_rp: (x?.wp_del_rp || "").toString().trim()
                            }))
                            .sort((a, b) => a.wp_del_name.localeCompare(b.wp_del_name));
                    }

                    if (Array.isArray(clone.wp_collKPI)) {
                        clone.wp_collKPI = clone.wp_collKPI
                            .map(x => ({
                                wp_kpi: (x?.wp_kpi || "").toString().trim(),
                                wp_target: Number(x?.wp_target || 0),
                                wp_target_dt: x?.wp_target_dt || ""
                            }))
                            .sort((a, b) => a.wp_kpi.localeCompare(b.wp_kpi));
                    }

                    return this.normalizeCompare(clone);
                };

                return !this.deepEqualCompare(normalizeWp(row), normalizeWp(match));
            }

            // ----- Existing logic for all other tables -----
            const rowKey = this.rowKeyFor(listPath, row);

            const match = compareList.find(x => this.rowKeyFor(listPath, x) === rowKey);

            if (!match) return true;

            return !this.deepEqualCompare(row, match);
        },

        getWorkPackageDiffStatus(row) {
            if (!this.baseVersionRow || !this.compareVersionRow) return "";

            const v1List = this.getListFromRow(this.baseVersionRow, "collWP");
            const v2List = this.getListFromRow(this.compareVersionRow, "collWP");

            const wpNo = String(row?.wp_no || "").trim();
            if (!wpNo) return "";

            const v1Row = v1List.find(x => String(x?.wp_no || "").trim() === wpNo);
            const v2Row = v2List.find(x => String(x?.wp_no || "").trim() === wpNo);

            // if current row is from v2 and not found in v1
            if (!v1Row && v2Row) return "new";

            // if current row is from v1 and not found in v2
            if (v1Row && !v2Row) return "removed";

            if (!v1Row || !v2Row) return "";

            const normalizeWp = (wp) => {
                const clone = JSON.parse(JSON.stringify(wp || {}));

                if (Array.isArray(clone.collObjective)) {
                    clone.collObjective = clone.collObjective
                        .map(x => ({
                            objective_wp: (x?.objective_wp || "").toString().trim()
                        }))
                        .sort((a, b) => a.objective_wp.localeCompare(b.objective_wp));
                }

                if (Array.isArray(clone.wp_team_member)) {
                    clone.wp_team_member = clone.wp_team_member
                        .map(x => ({
                            name: (x?.wp_member?.Title || "").toString().trim(),
                            role: (x?.wp_role || "").toString().trim(),
                            time: Number(x?.wp_time_allocation || 0)
                        }))
                        .sort((a, b) => (a.name + a.role).localeCompare(b.name + b.role));
                }

                if (Array.isArray(clone.wp_task_breakdown)) {
                    clone.wp_task_breakdown = clone.wp_task_breakdown
                        .map(x => ({
                            wp_task_name: (x?.wp_task_name || "").toString().trim(),
                            wp_task_leader: (x?.wp_task_leader || "").toString().trim(),
                            wp_del_desc: (x?.wp_del_desc || "").toString().trim(),
                            wp_expected_dt: x?.wp_expected_dt || ""
                        }))
                        .sort((a, b) => a.wp_task_name.localeCompare(b.wp_task_name));
                }

                if (Array.isArray(clone.wp_del_breakdown)) {
                    clone.wp_del_breakdown = clone.wp_del_breakdown
                        .map(x => ({
                            wp_del_name: (x?.wp_del_name || "").toString().trim(),
                            wp_del_type: (x?.wp_del_type || "").toString().trim(),
                            wp_del_description: (x?.wp_del_description || "").toString().trim(),
                            wp_del_ed: x?.wp_del_ed || "",
                            wp_del_rp: (x?.wp_del_rp || "").toString().trim()
                        }))
                        .sort((a, b) => a.wp_del_name.localeCompare(b.wp_del_name));
                }

                if (Array.isArray(clone.wp_collKPI)) {
                    clone.wp_collKPI = clone.wp_collKPI
                        .map(x => ({
                            wp_kpi: (x?.wp_kpi || "").toString().trim(),
                            wp_target: Number(x?.wp_target || 0),
                            wp_target_dt: x?.wp_target_dt || ""
                        }))
                        .sort((a, b) => a.wp_kpi.localeCompare(b.wp_kpi));
                }

                return this.normalizeCompare(clone);
            };

            return this.deepEqualCompare(normalizeWp(v1Row), normalizeWp(v2Row))
                ? ""
                : "updated";
        },

        normalizeEmails(input) {
            // Accept:
            // - single person object (SharePoint) e.g. { Email, EMail, UserPrincipalName, Title, ... }
            // - array of such objects
            // - semicolon/comma-separated string "a@x; b@y"
            // - plain array of strings
            const out = [];

            const pushIfValid = (v) => {
                if (!v) return;
                const s = String(v).trim().toLowerCase();
                if (s && s.includes('@')) out.push(s);
            };

            const extractFromPerson = (p) => {
                if (!p || typeof p !== 'object') return;
                // common SP fields
                pushIfValid(p.Email);
                pushIfValid(p.EMail);
                pushIfValid(p.UserPrincipalName);
                pushIfValid(p.UserPrincipalName?.Email); // some shapes nest
                // sometimes SP REST returns in p['E-mail']
                pushIfValid(p['E-mail']);
                // fallback: if there’s a LoginName like i:0#.f|membership|user@domain
                if (p.LoginName && typeof p.LoginName === 'string' && p.LoginName.includes('|')) {
                    const parts = p.LoginName.split('|');
                    pushIfValid(parts[parts.length - 1]);
                }
            };

            if (Array.isArray(input)) {
                input.forEach(x => {
                    if (typeof x === 'string') {
                        x.split(/[;,]/).forEach(s => pushIfValid(s));
                    } else {
                        extractFromPerson(x);
                    }
                });
            } else if (typeof input === 'object' && input !== null) {
                // may be single person, or an object like { results: [...] }
                if (Array.isArray(input.results)) {
                    input.results.forEach(extractFromPerson);
                } else {
                    extractFromPerson(input);
                }
            } else if (typeof input === 'string') {
                input.split(/[;,]/).forEach(s => pushIfValid(s));
            }

            // de-dup
            return Array.from(new Set(out));
        },

        // --- Find SRD people for initiative.center ---
        srdEmailsForCenter() {
            debugger;
            const center = this.safeGetCenter(this.initiative);
            if (!center) return [];
            const record = this.srd_list?.find?.(x => (x?.center || '').trim() === center) || null;
            if (!record) return [];
            return this.normalizeEmails(record.srd);
        },

        // initiative can be object or JSON string; we only need .center
        safeGetCenter(val) {
            if (!val) return '';
            let obj = val;
            if (typeof val === 'string') {
                try { obj = JSON.parse(val); } catch { obj = null; }
            }
            const c = obj && (obj.center || obj.Center || obj.Centre);
            return (c && String(c).trim()) || '';
        },
        // ----- Revenue rules -----
        // Parse collBudget (array or JSON string) and return row where type === 'Revenue'
        getRevenueRow(item) {
            let arr = item && item.collBudget;
            if (!arr) return null;
            if (typeof arr === 'string') {
                try { arr = JSON.parse(arr); } catch { arr = []; }
            }
            if (!Array.isArray(arr)) return null;
            return arr.find(x => String(x?.type).toLowerCase() === 'revenue') || null;
        },

        // Sum fy25..fy29 of "Revenue" type (null/"" treated as 0)
        sumRevenueTotal(item) {
            const r = this.getRevenueRow(item);
            if (!r) return 0;
            const keys = ['fy25', 'fy26', 'fy27', 'fy28', 'fy29'];
            return keys.reduce((s, k) => s + (Number(r[k]) || 0), 0);
        },

        // Map year -> collBudget key
        revenueForYear(item, yearStr) {
            const r = this.getRevenueRow(item);
            if (!r) return 0;
            const map = { '2025': 'fy25', '2026': 'fy26', '2027': 'fy27', '2028': 'fy28', '2029': 'fy29' };
            const key = map[String(yearStr)];
            return key ? (Number(r[key]) || 0) : 0;
        },

        // Total Revenue column rule
        totalRevenueFor(item) {
            const isService = String(item.work_type).toLowerCase() === 'service';
            if (isService) return Number(item.revenue_amt) || 0;
            return this.sumRevenueTotal(item);
        },

        // Year columns (2026..2029) rule
        yearRevenueFor(item, yearStr) {
            const isService = String(item.work_type).toLowerCase() === 'service';
            if (yearStr === '2026') return isService ? (Number(item.revenue_amt) || 0) : this.revenueForYear(item, '2026');
            if (isService) return 0; // 2027–2029 for Service
            return this.revenueForYear(item, yearStr);
        },

        yearSumFor(item, yearStr) {
            const arr = Array.isArray(item.budgetByYearNormalized)
                ? item.budgetByYearNormalized
                : (typeof item.budgetByYearNormalized === 'string'
                    ? (JSON.parse(item.budgetByYearNormalized || '[]') || [])
                    : []);
            const y = String(yearStr);
            let sum = 0;
            arr.forEach(r => {
                if (String(r.year) === y) {
                    const t = Number(r.total);
                    sum += !isNaN(t) ? t :
                        (Number(r.personnel || 0) + Number(r.consumables || 0) + Number(r.equipment || 0) + Number(r.travel || 0));
                }
            });
            return sum || 0;
        },

        // Optional view URL (SharePoint DispForm)
        grantViewUrl(item) {
            const id = item?.id;
            return (id != null && this.grantViewBaseUrl) ? `${this.grantViewBaseUrl}${id}` : '';
        },
        fmtDate(v) {
            if (!v) return '—';
            const d = new Date(v);
            return isNaN(d) ? '—' : d.toISOString().slice(0, 10);
        },
        fmtAmount(val) {
            const num = Number(val || 0);
            return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        },
        truncate(text, n) {
            if (!text) return '';
            return text.length > n ? text.slice(0, n - 1) + '…' : text;
        },
        handleScroll() {
            this.showScrollTop = window.scrollY > 300; // Show after 300px
        },
        scrollToTop() {
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        addDeliverable() {
            this.isdeliverableError = false;

            if (
                this.deliverable_name &&
                this.deliverable_dt &&
                this.deliverable_rp &&
                this.deliverable_type
            ) {
                var deliverable = {
                    deliverable_name: this.deliverable_name,
                    deliverable_type: this.deliverable_type,
                    deliverable_type_oth: this.deliverable_type_oth,
                    deliverable_description: this.deliverable_description,
                    deliverable_rp: this.deliverable_rp,
                    deliverable_dt: this.deliverable_dt,
                };

                this.colldeliverables.push(deliverable);

                this.deliverable_name = "";
                this.deliverable_type = "";
                this.deliverable_type_oth = "";
                this.deliverable_description = "";
                this.deliverable_rp = "";
                this.deliverable_dt = "";
            } else {
                this.isdeliverableError = true;
            }
        },
        deleteDeliverable(index, data) {
            this.isDeliverableDel = true;
            this.deliverableData = data;
            this.deliverableIndex = index;
        },
        getDeliverableConfirmation() {
            this.colldeliverables.splice([this.deliverableIndex], 1);
            this.isDeliverableDel = false;
            this.deliverableData = null;
            this.deliverableIndex = null;
        },
        addMember() {
            if (this.member && this.role.length > 0) {
                var member = {
                    member: this.member,
                    role: this.role,
                    time_allocation: this.time_allocation,
                };

                this.team_member.push(member);

                this.member = "";
                this.role = "";
                this.time_allocation = "";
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
        addRisk() {
            this.isRiskError = false;

            if (this.project_risk) {
                var risk = {
                    project_risk: this.project_risk,
                    risk_frequency: this.risk_frequency,
                    risk_impact: this.risk_impact,
                    risk_mitigation: this.risk_mitigation,
                };

                this.collRisk.push(risk);

                this.project_risk = "";
                this.risk_frequency = "";
                this.risk_impact = "";
                this.risk_mitigation = "";
            } else {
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
        addKPI() {
            this.isKPIError = false;

            if (this.kpi) {
                var kpi = {
                    kpi: this.kpi,
                    kpi_target: this.kpi_target,
                    target_dt: this.target_dt,
                };

                this.collKPI.push(kpi);

                this.kpi = "";
                this.kpi_target = null;
                this.target_dt = "";
            } else {
                this.isKPIError = true;
            }
        },
        deleteKPI(index, data) {
            this.isKPIDel = true;
            this.kpiData = data;
            this.kpiIndex = index;
        },
        getKPIConfirmation() {
            this.collKPI.splice([this.kpiIndex], 1);
            this.isKPIDel = false;
            this.kpiData = null;
            this.kpiIndex = null;
        },
        addObjectiveWP() {
            if (this.objective_wp) {
                var objective = {
                    objective_wp: this.objective_wp,
                };

                this.collObjective.push(objective);

                this.objective_wp = "";
            }
        },
        deleteObjectiveWP(index, data) {
            this.isobjWPDel = true;
            this.objWPData = data;
            this.objWPIndex = index;
        },
        getObjectiveWPConfirmation() {
            this.collObjective.splice([this.objWPIndex], 1);
            this.isobjWPDel = false;
            this.objWPData = null;
            this.objWPIndex = null;
        },
        addMemberWP() {
            if (this.wp_member && this.wp_role.length > 0) {
                var member = {
                    wp_member: this.wp_member,
                    wp_role: this.wp_role,
                    wp_time_allocation: this.wp_time_allocation,
                };

                this.wp_team_member.push(member);

                this.wp_member = "";
                this.wp_role = "";
                this.wp_time_allocation = "";
            }
        },
        deleteMemberWP(index, data) {
            this.wp_isMemberDel = true;
            this.wp_memberData = data;
            this.wp_memberIndex = index;
        },
        getMemberConfirmationWP() {
            this.wp_team_member.splice([this.wp_memberIndex], 1);
            this.wp_isMemberDel = false;
            this.wp_memberData = null;
            this.wp_memberIndex = null;
        },
        addTBWP() {
            if (this.wp_task_name) {
                var task_bd = {
                    wp_task_name: this.wp_task_name,
                    wp_task_leader: this.wp_task_leader,
                    wp_del_desc: this.wp_del_desc,
                    wp_expected_dt: this.wp_expected_dt,
                };

                this.wp_task_breakdown.push(task_bd);

                this.wp_task_name = "";
                this.wp_task_leader = "";
                this.wp_del_desc = "";
                this.wp_expected_dt = "";
            }
        },
        deleteTBWP(index, data) {
            this.wp_isTaskDel = true;
            this.wp_taskData = data;
            this.wp_taskIndex = index;
        },
        getTBConfirmationWP() {
            this.wp_task_breakdown.splice([this.wp_taskIndex], 1);
            this.wp_isTaskDel = false;
            this.wp_taskData = null;
            this.wp_taskIndex = null;
        },
        addDelWP() {
            if (this.wp_del_name) {
                var wp_del = {
                    wp_del_name: this.wp_del_name,
                    wp_del_type: this.wp_del_type,
                    wp_del_description: this.wp_del_description,
                    wp_del_ed: this.wp_del_ed,
                    wp_del_rp: this.wp_del_rp,
                };

                this.wp_del_breakdown.push(wp_del);

                this.wp_del_name = "";
                this.wp_del_type = "";
                this.wp_del_description = "";
                this.wp_del_ed = "";
                this.wp_del_rp = "";
            }
        },
        deleteDelWP(index, data) {
            this.wp_isSDDel = true;
            this.wp_delData = data;
            this.wp_delIndex = index;
        },
        getDelConfirmationWP() {
            this.wp_del_breakdown.splice([this.wp_delIndex], 1);
            this.wp_isSDDel = false;
            this.wp_delData = null;
            this.wp_delIndex = null;
        },
        addWPKPI() {
            if (this.wp_kpi) {
                var kpi = {
                    wp_kpi: this.wp_kpi,
                    wp_target: this.wp_target,
                    wp_target_dt: this.wp_target_dt,
                };

                this.wp_collKPI.push(kpi);

                this.wp_kpi = "";
                this.wp_target = null;
                this.wp_target_dt = "";
            }
        },
        deleteWPKPI(index, data) {
            this.wp_isKPIDel = true;
            this.wp_kpiData = data;
            this.wp_kpiIndex = index;
        },
        getWPKPIConfirmation() {
            this.wp_collKPI.splice([this.wp_kpiIndex], 1);
            this.wp_isKPIDel = false;
            this.wp_kpiData = null;
            this.wp_kpiIndex = null;
        },
        newWP() {
            this.wp_title = "";

            this.wp_desc = "";

            this.wp_leader = "";

            this.wp_start_dt = "";

            this.wp_end_dt = "";

            this.wp_dependencies = "";

            this.collObjective = [];

            this.wp_team_member = [];

            this.wp_task_breakdown = [];

            this.wp_del_breakdown = [];

            this.wp_collKPI = [];

            this.wpmode = "New";

            this.wp_no = this.wp_no + 1;

            this.formParams.showForm = true;
            // window.scrollTo(0, 0);
        },
        saveWP() {
            var new_wp_no = 0;

            if (this.wpmode == "New") {
                new_wp_no = this.wp_no;
            } else {
                new_wp_no = this.edit_wp_no;
            }

            var wp = {
                wp_title: this.wp_title,

                wp_desc: this.wp_desc,

                wp_leader: this.wp_leader,

                wp_start_dt: this.wp_start_dt,

                wp_end_dt: this.wp_end_dt,

                collObjective: this.collObjective,

                wp_team_member: this.wp_team_member,

                wp_task_breakdown: this.wp_task_breakdown,

                wp_dependencies: this.wp_dependencies,

                wp_del_breakdown: this.wp_del_breakdown,

                wp_collKPI: this.wp_collKPI,

                wp_no: new_wp_no,
            };

            if (this.wpmode == "New") {
                this.collWP.push(wp);

                console.log("hello");
            } else {
                this.$set(this.collWP, this.wpEditIndex, wp);
            }

            this.wp_title = "";

            this.wp_desc = "";

            this.wp_leader = "";

            this.wp_start_dt = "";

            this.wp_end_dt = "";

            this.wp_dependencies = "";

            this.collObjective = [];

            this.wp_team_member = [];

            this.wp_task_breakdown = [];

            this.wp_del_breakdown = [];

            this.wp_collKPI = [];

            this.wpEditIndex = null;

            this.wpmode = "";

            this.formParams.showForm = false;
        },
        editWP(itemIndex) {
            var modelItem = _.merge({}, this.collWP[itemIndex]);

            this.wp_title = modelItem.wp_title;

            this.wp_desc = modelItem.wp_desc;

            this.wp_leader = modelItem.wp_leader;

            this.wp_start_dt = modelItem.wp_start_dt;

            this.wp_end_dt = modelItem.wp_end_dt;

            this.wp_dependencies = modelItem.wp_dependencies;

            this.collObjective = modelItem.collObjective;

            this.wp_team_member = modelItem.wp_team_member;

            this.wp_task_breakdown = modelItem.wp_task_breakdown;

            this.wp_del_breakdown = modelItem.wp_del_breakdown;

            this.wp_collKPI = modelItem.wp_collKPI;

            this.wpEditIndex = itemIndex;

            this.wpmode = "Edit";

            this.edit_wp_no = modelItem.wp_no;

            this.formParams.showForm = true;
            window.scrollTo(0, 0);
        },
        addWF() {
            this.isWFError = false;

            if (this.category && this.wf_description && this.position_category) {
                var wf = {
                    category: this.category,
                    grade: this.category,
                    wf_description: this.wf_description,
                    position_category: this.position_category,
                    wf_hire: this.wf_hire,
                    eType: this.eType,
                    cntFY2025: this.cntFY2025,
                    cntFY2026: this.cntFY2026,
                    cntFY2027: this.cntFY2027,
                    cntFY2028: this.cntFY2028,
                    cntFY2029: this.cntFY2029,
                };

                this.collWF.push(wf);

                this.category = "";
                this.grade = "";
                this.wf_description = "";
                this.position_category = "";
                this.wf_hire = "";
                this.eType = "";
                this.cntFY2025 = null;
                this.cntFY2026 = null;
                this.cntFY2027 = null;
                this.cntFY2028 = null;
                this.cntFY2029 = null;
            } else {
                this.isWFError = true;
            }
        },
        deleteMWP(index, data) {
            this.isMWPDel = true;
            this.mwpData = data;
            this.mwpIndex = index;
        },
        getMWPConfirmation() {
            this.collWP.splice([this.mwpIndex], 1);
            this.isMWPDel = false;
            this.mwpData = null;
            this.mwpIndex = null;
        },
        deleteWF(index, data) {
            this.isWFDel = true;
            this.wfData = data;
            this.wfIndex = index;
        },
        getWFConfirmation() {
            this.collWF.splice([this.wfIndex], 1);
            this.isWFDel = false;
            this.wfData = null;
            this.wfIndex = null;
        },
        total_wf(row_item) {
            return (
                Number(row_item.cntFY2025) +
                Number(row_item.cntFY2026) +
                Number(row_item.cntFY2027) +
                Number(row_item.cntFY2028) +
                Number(row_item.cntFY2029)
            );
        },
        total_rowbudget(row_item) {
            return (
                row_item.fy25 +
                row_item.fy26 +
                row_item.fy27 +
                row_item.fy28 +
                row_item.fy29
            );
        },
        total_colbudget(yr) {
            var total = 0;

            if (yr == 25) {
                _.forEach(this.collBudget, (item) => {
                    if (item.type == "Revenue") {
                        total -= _.toNumber(item.fy25);
                    } else {
                        total += _.toNumber(item.fy25);
                    }
                });
            }

            if (yr == 26) {
                _.forEach(this.collBudget, (item) => {
                    if (item.type == "Revenue") {
                        total -= _.toNumber(item.fy26);
                    } else {
                        total += _.toNumber(item.fy26);
                    }
                });
            }

            if (yr == 27) {
                _.forEach(this.collBudget, (item) => {
                    if (item.type == "Revenue") {
                        total -= _.toNumber(item.fy27);
                    } else {
                        total += _.toNumber(item.fy27);
                    }
                });
            }

            if (yr == 28) {
                _.forEach(this.collBudget, (item) => {
                    if (item.type == "Revenue") {
                        total -= _.toNumber(item.fy28);
                    } else {
                        total += _.toNumber(item.fy28);
                    }
                });
            }

            if (yr == 29) {
                _.forEach(this.collBudget, (item) => {
                    if (item.type == "Revenue") {
                        total -= _.toNumber(item.fy29);
                    } else {
                        total += _.toNumber(item.fy29);
                    }
                });
            }

            return total;
        },
        total_budget() {
            var total = 0;

            _.forEach(this.collBudget, (item) => {
                if (item.type == "Revenue") {
                    total -= _.toNumber(item.fy25);
                    total -= _.toNumber(item.fy26);
                    total -= _.toNumber(item.fy27);
                    total -= _.toNumber(item.fy28);
                    total -= _.toNumber(item.fy29);
                } else {
                    total += _.toNumber(item.fy25);
                    total += _.toNumber(item.fy26);
                    total += _.toNumber(item.fy27);
                    total += _.toNumber(item.fy28);
                    total += _.toNumber(item.fy29);
                }
            });
            return total;
        },
        draft() {
            this.show = true;

            dataAccess
                .createUpdatePI(
                    this.requestId,
                    "No",
                    this.project_title,
                    this.project_duration,
                    this.project_status,
                    this.project_description,
                    JSON.stringify(this.initiative),
                    this.current_knowledge,
                    this.new_knowledge,
                    JSON.stringify(this.team_member),
                    JSON.stringify(this.collWP),
                    this.ref_nds,
                    this.nds_description,
                    JSON.stringify(this.colldeliverables),
                    JSON.stringify(this.collWF),
                    JSON.stringify(this.collBudget),
                    this.lab_equipment,
                    JSON.stringify(this.collRisk),
                    JSON.stringify(this.outcome),
                    JSON.stringify(this.collKPI),
                    this.link_other_initiative,
                    this.project_start,
                    this.project_end,
                    this.ongoing_status,
                    this.wp_no,
                    JSON.stringify(this.colCC),
                    JSON.stringify(this.colNS),
                    JSON.stringify(this.colREV)
                )
                .then((response) => {
                    if (response.status === 201) {
                        this.requestId = response.data.d.Id;

                        toastSavedSuccess(this, "Succcesfully saved form in draft mode");

                        this.show = false;
                    }
                    if (response.status === 204) {
                        toastSavedSuccess(this, "Succcesfully saved form in draft mode");

                        this.show = false;
                    }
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
                    .createUpdatePI(
                        this.requestId,
                        "Yes",
                        this.project_title,
                        this.project_duration,
                        this.project_status,
                        this.project_description,
                        JSON.stringify(this.initiative),
                        this.current_knowledge,
                        this.new_knowledge,
                        JSON.stringify(this.team_member),
                        JSON.stringify(this.collWP),
                        this.ref_nds,
                        this.nds_description,
                        JSON.stringify(this.colldeliverables),
                        JSON.stringify(this.collWF),
                        JSON.stringify(this.collBudget),
                        this.lab_equipment,
                        JSON.stringify(this.collRisk),
                        JSON.stringify(this.outcome),
                        JSON.stringify(this.collKPI),
                        this.link_other_initiative,
                        this.project_start,
                        this.project_end,
                        this.ongoing_status,
                        this.wp_no,
                        JSON.stringify(this.colCC),
                        JSON.stringify(this.colNS),
                        JSON.stringify(this.colREV)
                    )
                    .then((response) => {
                        if (response.status === 201 || response.status === 204) {
                            this.is_submitted = true;
                        }

                        this.show = false;

                        this.$router.push({
                            name: "Project Manage",
                            params: {
                                msgkey: "Success",
                            },
                        });
                    });
            }
        },
        addCC() {
            this.isCCError = false;

            if (this.cc_item_description && this.cc_amt && this.cc_year) {
                var cc = {
                    cc_item_description: this.cc_item_description,
                    cc_amt: this.cc_amt,
                    cc_year: this.cc_year,
                };

                this.colCC.push(cc);

                this.cc_item_description = "";
                this.cc_amt = "";
                this.cc_year = "";
            } else {
                this.isCCError = true;
            }
        },
        deleteCC(index, data) {
            this.isCCDel = true;
            this.ccData = data;
            this.ccIndex = index;
        },
        getCCConfirmation() {
            this.colCC.splice([this.ccIndex], 1);
            this.isCCDel = false;
            this.ccData = null;
            this.ccIndex = null;
        },
        addNS() {
            this.isNSError = false;

            if (this.ns_item_description && this.ns_amt && this.ns_year) {
                var ns = {
                    ns_item_description: this.ns_item_description,
                    ns_amt: this.ns_amt,
                    ns_year: this.ns_year,
                };

                this.colNS.push(ns);

                this.ns_item_description = "";
                this.ns_amt = "";
                this.ns_year = "";
            } else {
                this.isNSError = true;
            }
        },
        deletNS(index, data) {
            this.isNSDel = true;
            this.nsData = data;
            this.nsIndex = index;
        },
        getNSConfirmation() {
            this.colNS.splice([this.nsIndex], 1);
            this.isNSDel = false;
            this.nsData = null;
            this.nsIndex = null;
        },
        addREV() {
            this.isREVError = false;

            if (this.rev_item_description && this.rev_amt && this.rev_year) {
                var rev = {
                    rev_item_description: this.rev_item_description,
                    rev_amt: this.rev_amt,
                    rev_year: this.rev_year,
                };

                this.colREV.push(rev);

                this.rev_item_description = "";
                this.rev_amt = "";
                this.rev_year = "";
            } else {
                this.isREVError = true;
            }
        },
        deletREV(index, data) {
            this.isREVDel = true;
            this.revData = data;
            this.revIndex = index;
        },
        getREVConfirmation() {
            this.colREV.splice([this.revIndex], 1);
            this.isREVDel = false;
            this.revData = null;
            this.revIndex = null;
        },
    },
    async mounted() {

        this.currentUserEmail = this.$store.state.currentUser.email;

        this.srd_list = await dataAccess.getSRDList();

        try {
            const rows = await dataAccess.getBVList();



            const peopleField = 'Exppl';

            const set = new Set();
            rows.forEach(r => {
                const p = r[peopleField];



                if (!p) return;
                const ppl = Array.isArray(p) ? p : [p];
                ppl.forEach(u => {
                    const em = (u.EMail || '').trim().toLowerCase();


                    if (em && em.includes('@')) set.add(em);
                });
            });

            this.extraListA = Array.from(set);


        } catch (e) {
            this.extraListAError = String(e);
            this.extraListA = [];
        } finally {
            this.extraListALoading = false;
        }


        for (var i = 1; i < 5; i++) {
            var typelist;

            if (i == 1) {
                typelist = "Revenue";
            } else if (i == 2) {
                typelist = "Staff Cost";
            } else if (i == 3) {
                typelist = "Non-staff cost";
            } else if (i == 4) {
                typelist = "Capital Cost";
            }

            var cc = {
                type: typelist,
                fy25: null,
                fy26: null,
                fy27: null,
                fy28: null,
                fy29: null,
            };

            this.collBudget.push(cc);
        }

        dataAccess.getInitiative().then((items) => {
            this.initiative_options = items.map((item) =>
                _.pick(item, ["initiative_name", "ID"])
            );

            LoadForm(this);
        });

        gantt.config.date_format = "%Y-%m-%d";

        // gantt.config.scales = [
        //   { unit: "month", step: 1, format: "%F, %Y" },
        // ];

        gantt.config.columns = [
            { name: "text", label: "Work Package", width: "*", tree: true },
            { name: "start_date", label: "Start time", align: "center" },
            { name: "end_date", label: "End Date", align: "center", width: 100 },
        ];
        gantt.config.drag_resize = false;
        gantt.config.drag_links = false;
        gantt.config.drag_move = false;
        gantt.config.drag_progress = false;
        gantt.config.min_column_width = 100;
        gantt.config.scale_unit = "year";
        gantt.config.scale_height = 60;
        gantt.config.date_scale = "%Y";
        gantt.config.subscales = [{ unit: "month", step: 1, date: "%M" }];
        gantt.skin = "skyblue";

        gantt.templates.tooltip_text = function (start, end, task) {
            return (
                "<b>No:</b> " +
                task.text +
                "<br/><b>Title:</b> " +
                task.project_title +
                "<br/><b>Start Date:</b> " +
                moment(task.start_date).format("DD/MM/YYYY") +
                "<br/><b>End Date:</b> " +
                moment(task.end_date).format("DD/MM/YYYY")
            );
        };

        gantt.attachEvent("onGanttReady", function () {
            var tooltips = gantt.ext.tooltips;
            tooltips.tooltip.setViewport(gantt.$task_data);
        });

        gantt.init(this.$refs.ganttContainer);
        gantt.parse(this.tasks);

        window.addEventListener("scroll", this.handleScroll);

        //
    },
    beforeDestroy() {
        window.removeEventListener("scroll", this.handleScroll);
    },
};

function LoadForm(v) {
    v.show = true;

    if (v.$route.params.id) {
        v.requestId = parseInt(v.$route.params.id);

        dataAccess.getPIByID(v.requestId).then((v2response) => {

            const source = v2response[0].source_pi_id;

            dataAccess.getPIV1ByID(source).then((response) => {

                v.baseVersionRow = response && response[0] ? response[0] : null;
                v.compareVersionRow = (Array.isArray(v2response) && v2response.length) ? v2response[0] : v.baseVersionRow;
                

                console.log(v.baseVersionRow);
                console.log(v.compareVersionRow);

                v.project_title = v2response[0].project_title;

                if (v2response[0].lpi) {
                    v.lpi = v2response[0].lpi.Title;
                }

                if (v2response[0].lpi) {
                    v.requestLPI = v2response[0].lpi;
                }

                if (v2response[0].Author) {
                    v.requestor = v2response[0].Author;
                }

                v.project_duration = v2response[0].project_duration;

                v.project_status = v2response[0].project_status;

                v.project_description = v2response[0].project_description;

                if (v2response[0].initiative) {
                    v.initiative = JSON.parse(v2response[0].initiative);
                }

                if (v2response[0].keywords) {
                    v.keywords = JSON.parse(v2response[0].keywords);
                }

                v.current_knowledge = v2response[0].current_knowledge;

                v.new_knowledge = v2response[0].new_knowledge;

                if (v2response[0].team_member) {
                    v.team_member = JSON.parse(v2response[0].team_member);
                }

                if (v2response[0].collWP) {
                    v.collWP = JSON.parse(v2response[0].collWP);
                }

                v.ref_nds = v2response[0].ref_nds;

                v.nds_description = v2response[0].nds_description;

                if (v2response[0].colldeliverables) {
                    v.colldeliverables = JSON.parse(v2response[0].colldeliverables);
                }

                if (v2response[0].collWF) {
                    v.collWF = JSON.parse(v2response[0].collWF);
                }

                if (v2response[0].budgetRequirements) {
                    v.budgetList = JSON.parse(v2response[0].budgetRequirements);
                }

                if (v2response[0].revenueRequirements) {
                    v.revenueByYear = JSON.parse(v2response[0].revenueRequirements);
                }



                if (v2response[0].collBudget) {
                    v.collBudget = JSON.parse(v2response[0].collBudget);
                }

                v.lab_equipment = v2response[0].lab_equipment;

                if (v2response[0].collRisk) {
                    v.collRisk = JSON.parse(v2response[0].collRisk);
                }

                if (v2response[0].outcome) {
                    v.outcome = JSON.parse(v2response[0].outcome);
                }

                if (v2response[0].collKPI) {
                    v.collKPI = JSON.parse(v2response[0].collKPI);
                }

                v.link_other_initiative = v2response[0].link_other_initiative;

                v.project_start = v2response[0].project_start;
                v.project_end = v2response[0].project_end;
                v.ongoing_status = v2response[0].ongoing_status;
                v.wp_no = v2response[0].wp_no;

                if (v2response[0].colCC) {
                    v.colCC = JSON.parse(v2response[0].colCC);
                }

                if (v2response[0].colNS) {
                    v.colNS = JSON.parse(v2response[0].colNS);
                }

                if (v2response[0].colREV) {
                    v.colREV = JSON.parse(v2response[0].colREV);
                }

                if (v2response[0].isSubmit == "Yes") {
                    v.is_submitted = true;
                }

                if (v2response[0].grantsAwarded) {

                    v.grantsAwarded = JSON.parse(v2response[0].grantsAwarded);
                }

                if (v2response[0].lab_project) {
                    v.lab_project = JSON.parse(v2response[0].lab_project);
                }

                v.show = false;
            });

        });
    } else {
        v.show = false;
    }
}
</script>