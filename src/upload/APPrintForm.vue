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
          <h2 style="margin-top: 25px">PROJECT REPORT FORM 2024</h2>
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

      <b-form-group id="input-group-5" label="Project:" label-for="input-3">
        <b-form-input
          class="form-control"
          v-if="project"
          v-model="project"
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
            <span class="oi oi-target"></span> Review of Project Performance
            Against Targets or Deliverables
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
              <td style="width: 10%">{{ item.deliverable1_dt }}</td>
              <td style="width: 10%">
                {{ item.status }}
              </td>
              <td style="width: 44%">
                {{ item.updates }}
              </td>
            </tr>
          </tbody>
        </table>
      </b-card>

      <b-row style="margin-top: 10px">
        <b-col>
          <label style="font-weight: bolder; color: darkred">
            Overall Project Progress Summary (*)
          </label>
          <div class="input-group">
            <div class="text-keep-line-break">
              {{ project_summary }}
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
            <div class="text-keep-line-break">
              {{ team_performance }}
            </div>
          </div>
        </b-col>
      </b-row>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Publication Details
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 100%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Author Names</th>
                <th class="text-no-wrap">Publication Title</th>
                <th class="text-no-wrap">Journal Name</th>
                <th class="text-no-wrap">Publication Date</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in collPublication" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.author_names }}</td>
                <td>{{ item.publication_title }}</td>
                <td>{{ item.journal_name }}</td>
                <td>{{ item.publication_date }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Invention Disclosures or Patents
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 100%"
          >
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
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Systems and Products
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 100%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Name of Systems/Products</th>
                <th class="text-no-wrap">Developed Year</th>
                <th class="text-no-wrap">Application Description</th>
                <th class="text-no-wrap">Beneficiary</th>
                <th class="text-no-wrap">Status</th>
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
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Service or Consulting Details
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 100%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Stakeholder/Customer Name</th>
                <th class="text-no-wrap">Service Description</th>
                <th class="text-no-wrap">Link to the Project?</th>
                <th class="text-no-wrap">Revenue Received (QAR)</th>
                <th class="text-no-wrap">Beneficiary Country</th>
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
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Startup Details
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 1px; width: 100%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Startup Name</th>
                <th class="text-no-wrap">Business Description</th>
                <th class="text-no-wrap">Date of Incorporation</th>
                <th class="text-no-wrap">Funding Amount</th>
                <th class="text-no-wrap">Number of Staff</th>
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
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0"><span class="oi oi-target"></span> Grant Details</h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 100%"
          >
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
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Review of Collaborators
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 60%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Name of Collaborator</th>
                <th class="text-no-wrap">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in collCollaborator" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.collaborators_name }}</td>
                <td>{{ item.collaborators_remark }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Review of Delayed Tasks
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 75%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Delayed Tasks</th>
                <th class="text-no-wrap">Causes</th>
                <th class="text-no-wrap">Impact on Budget and Timeline</th>
                <th class="text-no-wrap">Changed Plan</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in collDelay" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.delayed_task }}</td>
                <td>{{ item.delayed_causes }}</td>
                <td>{{ item.impact_task }}</td>
                <td>{{ item.mitigation_plan }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </b-card>

      <b-card
        bg-variant="light"
        border-variant="info"
        header-bg-variant="info"
        header-text-variant="white"
        style="margin-top: 10px"
      >
        <template #header>
          <h6 class="mb-0">
            <span class="oi oi-target"></span> Review of Project Risks
          </h6>
        </template>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 0px; width: 75%"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Risks</th>
                <th class="text-no-wrap">Frequency</th>
                <th class="text-no-wrap">Impact on Project</th>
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

      <b-row style="margin-top: 10px">
        <b-col>
          <label style="font-weight: bolder; color: darkred">
            Review of Lessons Learned
          </label>
          <div class="input-group">
            <div class="text-keep-line-break">
              {{ lesson_learned }}
            </div>
          </div>
        </b-col>
      </b-row>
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
            :href="
              'https://hbkuedu.sharepoint.com' + f.ServerRelativeUrl
            "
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
import dataAccess from "@/data_access/BLL";
export default {
  data() {
    return {
      projectId: 0,
      reviewId: 0,
      show: false,
      project_options: [],
      project: "",
      project_summary: "",
      team_performance: "",
      lesson_learned: "",
      collDeliverable: [],

      author_names: "",
      publication_title: "",
      journal_name: "",
      publication_date: "",
      collPublication: [],

      isPublicationDel: false,
      publicationData: null,
      publicationIndex: null,

      collInvention: [],

      system_name: "",
      system_year: "",
      system_description: "",
      system_beneficiary: "",
      system_status: "",
      collSystem: [],

      isSystemDel: false,
      systemData: null,
      systemIndex: null,

      service_name: "",
      service_description: "",
      link_project: "",
      revenue_received: null,
      beneficiary_country: "",
      collService: [],

      isServiceDel: false,
      serviceData: null,
      serviceIndex: null,

      startup_name: "",
      business_description: "",
      incorporation_date: "",
      funding_amount: null,
      staff_number: null,

      collStartup: [],

      isStartupeDel: false,
      startupData: null,
      startupIndex: null,

      proposal_title: "",
      nprp_no: "",
      amount_awarded: null,
      funding_body: "",
      lpi_name: "",
      collaborators: "",

      collGrant: [],

      isGrantDel: false,
      grantData: null,
      grantIndex: null,

      collaborators_name: "",
      collaborators_remark: "",

      collCollaborator: [],

      isCollaboratorDel: false,
      collaboratorData: null,
      collaboratorIndex: null,

      delayed_task: "",
      delayed_causes: "",
      mitigation_plan: "",

      collDelay: [],

      isDelayDel: false,
      delayData: null,
      delayIndex: null,

      project_risk: "",
      risk_frequency: "",
      risk_impact: "",
      risk_mitigation: "",

      collRisk: [],

      isRiskDel: false,
      riskData: null,
      riskIndex: null,

      isFileError: false,
      files: [],
      existFile: [],
      confirmDeleteAttach: false,
      deleteItem: {},

      is_submitted: false,
    };
  },
  mounted() {
    this.show = true;

    this.projectId = this.$route.params.pid;

    dataAccess
      .getAllOGProjectList()
      .then((items) => {
        // var newArr = _.map(items, function (element) {

        //     return _.extend({}, element, {

        //         deliverables_1: JSON.parse(element.deliverables_1),
        //     });
        // });

        // this.project_options = newArr.map((item) =>
        //     _.pick(item, ["applicable_project", "deliverables_1"])
        // );

        const projectD = _.filter(items, (item) => item.ID == this.projectId);

        this.project = projectD[0].applicable_project;

        this.collDeliverable = JSON.parse(projectD[0].deliverables_1);

        // this.project_options = newArr;
        return dataAccess.yerViewItemsByID(
          this.projectId,
          this.$store.state.currentUser.id
        );
      })
      .then((data) => {
        if (data.length > 0) {
          this.reviewId = data[0].ID;
          this.project = data[0].project;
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
      })
      .then((fileData) => {
        if (fileData) {
          if (fileData.data.d.results.length > 0) {
            this.existFile = fileData.data.d.results;
          }
        }
        // v.$refs["file-input"].reset();

        this.show = false;
      });
  },
};
</script>