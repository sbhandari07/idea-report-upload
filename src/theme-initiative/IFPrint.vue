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
          <h2 style="margin-top: 25px">INITIATIVE PLANNING</h2>
        </div>
        <div class="col-sm text-right">
          <img
            class="align-middle"
            src="https://hbkuedu.sharepoint.com/sites/Qeeri/projects/SiteAssets/QEERI-RGB.png"
            style="width: 25%"
            alt="QEERI Logo"
          />
        </div>
      </div>
      <!-- /print header -->

      <!-- print content (full appraisal detail)-->

      <b-form-group
        id="input-group-2"
        label="Initiative Name :"
        label-for="input-2"
        style="margin-top: 10px"
      >
        <b-form-input
          class="form-control"
          v-model="initiative_name"
          placeholder="Initiative Name"
          :disabled="true"
        ></b-form-input>
      </b-form-group>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Initiative Description (in less
            than 250 words)
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ initiative_description }}
          </div>
        </div>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Key Research Focus Areas (List 5
            relevant keywords to identify the specific research areas the
            initiative will target)
          </h6>
        </template>

        <div
          class="invalid-feedback"
          style="display: block; font-size: 18px; font-weight: bold"
          v-if="isFAError"
        >
          Please enter Focus Area.
        </div>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 50%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Focus Area</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in collFA" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.focus_area }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-form-group
        id="input-group-2"
        label="Initiative Timeline :"
        label-for="input-2"
        style="margin-top: 10px"
      >
        <b-form-input
          class="form-control"
          v-model="timeline"
          :disabled="true"
        ></b-form-input>
      </b-form-group>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Strategic Alignment
          </h6>
        </template>

        <!-- <div class="row">
    <b-form-textarea
      id="textarea"
      rows="5"
      v-model="strategic_alignment"
      @input="$v.strategic_alignment.$touch()"
      @blur="$v.strategic_alignment.$touch()"
      :class="{
        'is-invalid': $v.strategic_alignment.$error,
        'is-valid':
          !$v.strategic_alignment.$error &&
          $v.strategic_alignment.$dirty,
      }"
    ></b-form-textarea>
    <div
      class="invalid-feedback"
      v-if="!$v.strategic_alignment.required"
    >
      Please Describe.
    </div>
  </div> -->

        <div class="row">
          <b-col style="padding-left: 0px">
            <b-form-group
              id="input-group-2"
              label="Refer National Development Strategy :"
              label-for="input-2"
            >
              <b-form-input
                class="form-control"
                v-model="ref_nds"
                placeholder="Provide the reference number"
                :disabled="true"
              ></b-form-input>
            </b-form-group>
          </b-col>
        </div>

        <div class="row">
          <b-form-group
            id="input-group-2"
            label="Decription :"
            label-for="input-2"
          ></b-form-group>
          <br />
          <div class="text-keep-line-break">
            {{ nds_description }}
          </div>
        </div>
      </b-card>

      <br />

      <h4 class="border-bottom bg-light p-2">
        Potential Impacts (100 words max each category):
      </h4>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Scientific Impact
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ scientific_impact }}
          </div>
        </div>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Economic Impact
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ economic_impact }}
          </div>
        </div>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Environmental/Social Impact
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ env_soc_impact }}
          </div>
        </div>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Policy Impact:
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ policy_impact }}
          </div>
        </div>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Key Deliverables/Milestones
            (Minimum 3)
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 85%"
          >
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

      <br />

      <h4 class="border-bottom bg-light p-2">Resource Requirements:</h4>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0"><span class="oi oi-target"></span> Workforce</h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 100%"
          >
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
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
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
                <input
                  v-model.number="item.fy25"
                  class="form-control"
                  type="number"
                  min="0"
                />
              </td>
              <td>
                <input
                  v-model.number="item.fy26"
                  class="form-control"
                  type="number"
                />
              </td>
              <td>
                <input
                  v-model.number="item.fy27"
                  class="form-control"
                  type="number"
                />
              </td>
              <td>
                <input
                  v-model.number="item.fy28"
                  class="form-control"
                  type="number"
                />
              </td>
              <td>
                <input
                  v-model.number="item.fy29"
                  class="form-control"
                  type="number"
                />
              </td>
              <td>{{ total_rowbudget(item) }}</td>
            </tr>
          </tbody>
          <tfoot role="rowgroup" class>
            <tr role="row" class>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                Net Funding
              </td>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                {{ total_colbudget(25) }}
              </td>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                {{ total_colbudget(26) }}
              </td>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                {{ total_colbudget(27) }}
              </td>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                {{ total_colbudget(28) }}
              </td>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                {{ total_colbudget(29) }}
              </td>
              <td
                role="columnheader"
                scope="colspan"
                class="text-left table-secondary"
                style="font-weight: bold"
              >
                {{ total_budget() }}
              </td>
            </tr>
          </tfoot>
        </table>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Capital Cost Breakdown
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 85%"
          >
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

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Non-Staff Breakdown
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 85%"
          >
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

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Revenue Breakdown
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 85%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Item Description</th>
                <th class="text-no-wrap">Amount</th>
                <th class="text-no-wrap">Year of Expenditure</th>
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
      </b-card>

      <br />

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Principle Relevance and
            Percentage Weighting for the Initiative (Determine the relevance of
            each principle to the initiative and assign appropriate weightings.)
          </h6>
          <h6 class="mb-0">Total Weighting percentage should be 100%</h6>
        </template>

        <div class="row">
          <div class="col-9">
            <b-table-simple style="width: 50%">
              <b-tbody>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Sustainability </span></b-td
                  >
                  <b-td style="width: 25%">
                    <!-- <div class="input-group">
                <b-form-input
                  v-model="principle.sustainability"
                  type="number"
                  min="0"
                  max="100"
                ></b-form-input>
              </div> -->
                    <vue-number
                      v-model="principle.sustainability"
                      v-bind="number"
                    ></vue-number>
                  </b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Nexus </span></b-td
                  >
                  <b-td style="width: 25%">
                    <!-- <div class="input-group">
                <b-form-input
                  v-model="principle.nexus"
                  type="number"
                  min="0"
                  max="100"
                >
                </b-form-input></div
            > -->

                    <vue-number
                      v-model="principle.nexus"
                      v-bind="number"
                    ></vue-number>
                  </b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Circularity </span></b-td
                  >
                  <b-td style="width: 25%">
                    <!-- <div class="input-group">
                <b-form-input
                  v-model="principle.circularity"
                  type="number"
                  min="0"
                  max="100"
                ></b-form-input></div
            > -->

                    <vue-number
                      v-model="principle.circularity"
                      v-bind="number"
                    ></vue-number>
                  </b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Resilience </span></b-td
                  >
                  <b-td style="width: 25%">
                    <!-- <div class="input-group">
                <b-form-input
                  v-model="principle.resilience"
                  type="number"
                  min="0"
                  max="100"
                ></b-form-input></div
            > -->

                    <vue-number
                      v-model="principle.resilience"
                      v-bind="number"
                    ></vue-number>
                  </b-td>
                </b-tr>
                <b-tr>
                  <b-td
                    style="
                      width: 75%;
                      font-weight: bolder;
                      color: white;
                      background-color: maroon;
                    "
                  >
                    <span>Local context </span></b-td
                  >
                  <b-td style="width: 25%">
                    <!--                       
              <div class="input-group">
                <b-form-input
                  v-model="principle.local_context"
                  type="number"
                  min="0"
                  max="100"
                ></b-form-input></div
            > -->

                    <vue-number
                      v-model="principle.local_context"
                      v-bind="number"
                    ></vue-number>
                  </b-td>
                </b-tr>
              </b-tbody>
            </b-table-simple>
          </div>
        </div>
      </b-card>

      <br />
      <h4 class="border-bottom bg-light p-2">
        Outcomes (Specify target numbers for each expected applicable outcome):
      </h4>

      <div class="row">
        <div class="col-9">
          <b-table-simple>
            <b-tbody>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Number of high impact peer-reviewed publications
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.publication"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span>Number of inventions/patents submitted </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.patents"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Number of Master's and PhD Students
                    supervised/co-supervised
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.supervised"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Total amount and number of external research grants secured
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.grants"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Number of startups from QEERI protected inventions
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.startups"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span>Number of systems or products piloted </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.piloted"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span>Number of systems or products established </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.established"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Number of consulting / volunteering services provided to
                    local stakeholders
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.consulting"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span> Number of practices influenced </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.practices"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span>Number of policies influenced </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.policies"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Active joint research projects (research, advisory) within
                    EES
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.ees"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Active joint research projects (research, advisory) with
                    Education City Partners
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.ec_partners"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Active joint research projects (research, advisory) with
                    collaborating Partner/s in Qatar
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.qatar_partners"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Active joint research projects (research, advisory) with
                    international stakeholders/industry
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.internation_partners"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span>QAR funding received (internal / external) </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.funding"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Number of technologies achieving TRL 6 or higher
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.trl6"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span
                    >Number of active partners involved in the initiative
                  </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.active_partners"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
              <b-tr>
                <b-td
                  style="
                    width: 75%;
                    font-weight: bolder;
                    color: white;
                    background-color: maroon;
                  "
                >
                  <span>Number of new partnerships established </span></b-td
                >
                <b-td style="width: 25%"
                  ><div class="input-group">
                    <b-form-input
                      v-model="outcome.partnership"
                      type="number"
                      min="0"
                    ></b-form-input></div
                ></b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
        </div>
      </div>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Link to Other Initiatives
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ link_other_initiative }}
          </div>
        </div>
      </b-card>

      <br />

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Potential future growth areas
            (250 words)
          </h6>
        </template>

        <div class="row">
          <div class="text-keep-line-break">
            {{ potential }}
          </div>
        </div>
      </b-card>

      <br />

      <h5>Attachments</h5>
      <hr />

      <b-list-group style="width: 50%; margin-top: 5px">
        <b-list-group-item class="list-group-item bg-dark text-white p-2"
          >Files</b-list-group-item
        >

        <b-list-group-item
          variant="light"
          v-for="(f, index) in existFile"
          :key="index"
        >
          <i class="fa-solid fa-link"></i>
          <a
            target="_blank"
            :href="'https://hbkuedu.sharepoint.com' + f.ServerRelativeUrl"
          >
            {{ f.FileName }}
          </a>
        </b-list-group-item>
      </b-list-group>

      <br />
    </b-overlay>
  </div>
</template>
<script>
import dataAccess from "@/data_access/IFBLL";

import { component as VueNumber } from "@coders-tm/vue-number-format";
export default {
  components: {
    VueNumber,
  },
  data() {
    return {
      number: {
        suffix: "%",
        masked: false,
      },
      show: false,
      requestId: 0,
      is_submitted: false,
      files: [],
      existFile: [],
      confirmDeleteAttach: false,
      deleteItem: {},
      isFileError: false,
      initiative_name: "",
      initiative_description: "",
      timeline: "",
      timeline_options: [
        { text: "Medium-Term (3-4 years)", value: "Medium-Term (3-4 years)" },
        { text: "Long-Term (5+ years)", value: "Long-Term (5+ years)" },
      ],
      strategic_alignment: "",
      ref_nds: "",
      nds_description: "",
      scientific_impact: "",
      economic_impact: "",
      env_soc_impact: "",
      policy_impact: "",

      link_other_initiative: "",
      potential: "",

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

      collFA: [],
      focus_area: "",

      isFADel: false,
      faData: null,
      faIndex: null,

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

      isFAError: false,
      isdeliverableError: false,
      isWFError: false,
      isCCError: false,
      isNSError: false,
      isREVError: false,

      outcome: {
        publication: null,
        patents: null,
        supervised: null,
        grants: null,
        startups: null,
        piloted: null,
        established: null,
        consulting: null,
        practices: null,
        policies: null,
        ees: null,
        ec_partners: null,
        qatar_partners: null,
        internation_partners: null,
        funding: null,
        trl6: null,
        active_partners: null,
        partnership: null,
      },

      principle: {
        sustainability: null,
        nexus: null,
        circularity: null,
        resilience: null,
        local_context: null,
      },

      collBudget: [],
    };
  },
  methods: {
    addFA() {
      this.isFAError = false;

      if (this.focus_area) {
        var fa = {
          focus_area: this.focus_area,
        };

        this.collFA.push(fa);

        this.focus_area = "";
      } else {
        this.isFAError = true;
      }
    },
    deleteFA(index, data) {
      this.isFADel = true;
      this.faData = data;
      this.faIndex = index;
    },
    getFAConfirmation() {
      this.collFA.splice([this.faIndex], 1);
      this.isFADel = false;
      this.faData = null;
      this.faIndex = null;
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
        .createUpdateIF(
          this.requestId,
          "No",
          this.initiative_name,
          this.initiative_description,
          JSON.stringify(this.collFA),
          this.timeline,
          this.strategic_alignment,
          this.ref_nds,
          this.nds_description,
          this.scientific_impact,
          this.economic_impact,
          this.env_soc_impact,
          this.policy_impact,
          JSON.stringify(this.colldeliverables),
          JSON.stringify(this.collWF),
          JSON.stringify(this.collBudget),
          JSON.stringify(this.colCC),
          JSON.stringify(this.colNS),
          JSON.stringify(this.colREV),
          JSON.stringify(this.principle),
          JSON.stringify(this.outcome),
          this.link_other_initiative,
          this.potential
        )
        .then((response) => {
          if (response.status === 201) {
            this.requestId = response.data.d.Id;
          }

          return this._savePending();
        })
        .then((success) => {
          return dataAccess.getOPRequestFiles(this.requestId);
        })
        .then((fileData) => {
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
          .createUpdateIF(
            this.requestId,
            "Yes",
            this.initiative_name,
            this.initiative_description,
            JSON.stringify(this.collFA),
            this.timeline,
            this.strategic_alignment,
            this.ref_nds,
            this.nds_description,
            this.scientific_impact,
            this.economic_impact,
            this.env_soc_impact,
            this.policy_impact,
            JSON.stringify(this.colldeliverables),
            JSON.stringify(this.collWF),
            JSON.stringify(this.collBudget),
            JSON.stringify(this.colCC),
            JSON.stringify(this.colNS),
            JSON.stringify(this.colREV),
            JSON.stringify(this.principle),
            JSON.stringify(this.outcome),
            this.link_other_initiative,
            this.potential
          )
          .then((response) => {
            if (response.status === 201 || response.status === 204) {
              this.is_submitted = true;
            }

            return this._savePending();
          })
          .then((success) => {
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
        await dataAccess.saveOPAttachment(this.requestId, item);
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
        .finally(() => {});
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
        .deleteOPAttachment(this.requestId, item.FileName)
        .then((sampleContent) => {
          return dataAccess.getOPRequestFiles(this.requestId);
        })
        .then((fileData) => {
          this.existFile = fileData.data.d.results;

          this.show = false;
        });
    },
  },
  mounted() {
    LoadForm(this);
  },
};

function LoadForm(v) {
  v.show = true;

  debugger;

  if (v.$route.params.id) {
    v.requestId = parseInt(v.$route.params.id);

    dataAccess
      .getIFByID(v.requestId)
      .then((response) => {
        debugger;
        v.initiative_name = response[0].initiative_name;

        v.initiative_description = response[0].initiative_description;

        if (response[0].collFA) {
          v.collFA = JSON.parse(response[0].collFA);
        }

        v.timeline = response[0].timeline;

        v.strategic_alignment = response[0].strategic_alignment;

        v.ref_nds = response[0].ref_nds;

        v.nds_description = response[0].nds_description;

        v.scientific_impact = response[0].scientific_impact;

        v.economic_impact = response[0].economic_impact;

        v.env_soc_impact = response[0].env_soc_impact;

        v.policy_impact = response[0].policy_impact;

        if (response[0].colldeliverables) {
          v.colldeliverables = JSON.parse(response[0].colldeliverables);
        }

        console.log(JSON.parse(response[0].principle));

        if (response[0].collWF) {
          v.collWF = JSON.parse(response[0].collWF);
        }

        if (response[0].collBudget) {
          v.collBudget = JSON.parse(response[0].collBudget);
        }

        if (response[0].colCC) {
          v.colCC = JSON.parse(response[0].colCC);
        }

        if (response[0].colNS) {
          v.colNS = JSON.parse(response[0].colNS);
        }

        if (response[0].colREV) {
          v.colREV = JSON.parse(response[0].colREV);
        }

        if (response[0].principle) {
          v.principle = JSON.parse(response[0].principle);
        }

        if (response[0].outcome) {
          v.outcome = JSON.parse(response[0].outcome);
        }

        v.link_other_initiative = response[0].link_other_initiative;

        v.potential = response[0].potential;

        if (response[0].isSubmit == "Yes") {
          v.is_submitted = true;
        }

        return dataAccess.getOPRequestFiles(v.requestId);
      })
      .then((fileData) => {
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