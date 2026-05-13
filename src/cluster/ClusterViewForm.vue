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
          <h2 style="margin-top: 25px">QEERI-CSE CLUSTER FORM 2024</h2>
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

      <b-form-group id="input-group-2" label="Center:" label-for="input-2">
        <b-form-input
          class="form-control"
          v-if="center"
          v-model="center"
          :disabled="true"
        ></b-form-input>
      </b-form-group>

      <b-form-group
        id="input-group-ct"
        label="Activity Type:"
        label-for="input-2"
      >
        <h3>
          <span v-for="(list, index) in collaboration_type" :key="index">
            <span>{{ list }}</span
            ><span v-if="index + 1 < collaboration_type.length">, </span>
          </span>
        </h3>
      </b-form-group>

      <div v-if="collaboration_type.includes('Project')">
        <b-form-group id="input-group-5" label="Project:" label-for="input-3">
          <b-form-input
            class="form-control"
            v-if="project"
            v-model="project"
            :disabled="true"
          ></b-form-input>
        </b-form-group>

        <b-row>
          <b-col>
            <label style="font-weight: bolder; color: darkred">
              Source of Funding
            </label>
            <b-form-input
              class="form-control"
              v-model="source"
              :disabled="true"
            ></b-form-input>
          </b-col>
        </b-row>
        <br />

        <b-row v-if="source == 'External' || source == 'Both'">
          <b-col>
            <label style="font-weight: bolder; color: darkred">
              Source Details
            </label>
            <div class="text-keep-line-break">
              {{ source_details }}
            </div>
          </b-col>
        </b-row>
        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> List of Objectives
            </h6>
          </template>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 60%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Objective</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in objectiveModel" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.objective }}</td>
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
              <span class="oi oi-target"></span> List of Team Members
            </h6>
          </template>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Name</th>
                  <th class="text-no-wrap">Entity</th>
                  <th class="text-no-wrap">Role</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in team_member" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.member }}</td>
                  <td>{{ item.entity }}</td>
                  <td>
                    <span v-if="item.role == 'Other'">{{
                      item.other_role
                    }}</span>
                    <span v-if="item.role !== 'Other'">{{ item.role }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </b-row>
        </b-card>

        <b-row style="margin-top: 10px">
          <b-col>
            <label style="font-weight: bolder; color: darkred">
              Activity Status
            </label>
            <div class="input-group">
              <div class="text-keep-line-break">
                {{ activity_status }}
              </div>
            </div>
          </b-col>
        </b-row>

        <b-row style="margin-top: 10px">
          <b-col>
            <label style="font-weight: bolder; color: darkred"> Outcome </label>
            <div class="input-group">
              <div class="text-keep-line-break">
                {{ outcome }}
              </div>
            </div>
          </b-col>
        </b-row>

        <br />

        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> List of Published Papers in
              2023-2024
            </h6>
          </template>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Publication Title</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in papers_published" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.pulication_title }}</td>
                </tr>
              </tbody>
            </table>
          </b-row>
        </b-card>
      </div>
      <br />

      <div v-if="collaboration_type.includes('Taught Classes')">
        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> List of Taught Classes in CSE
            </h6>
          </template>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Course Name</th>
                  <!-- <th class="text-no-wrap">No. Of Classes</th> -->
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in class_conducted" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.course_name }}</td>
                  <!-- <td>{{ item.no_of_class }}</td> -->
                </tr>
              </tbody>
            </table>
          </b-row>
        </b-card>

        <br />
      </div>

      <div v-if="collaboration_type.includes('Supervised Students')">
        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> List of Joint Supervised
              Students
            </h6>
          </template>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Student Name</th>
                  <th class="text-no-wrap">Program</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in student_supervised" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.student_name }}</td>
                  <td>{{ item.student_course }}</td>
                </tr>
              </tbody>
            </table>
          </b-row>
        </b-card>
      </div>
      <!-- <b-row>
        <b-col
          ><label class="mr-sm-2" for="inline-form-custom-select-pref"
            >Number of classes conducted in CSE :</label
          >
          <b-form-input
            id="input-6"
            v-model="class_conducted"
            type="text"
            class="form-control"
            :disabled="true"
          ></b-form-input>
        </b-col>
        <b-col
          ><label class="mr-sm-2" for="inline-form-custom-select-pref"
            >Number of students jointly supervised :</label
          >
          <b-form-input
            id="input-10"
            v-model="student_supervised"
            type="text"
            class="form-control"
            :disabled="true"
          ></b-form-input>
        </b-col>
      </b-row>
      <br />

      <b-row>
        <b-col
          ><label class="mr-sm-2" for="inline-form-custom-select-pref"
            >Number of papers published in 2023-2024 :</label
          >
          <b-form-input
            id="input-6"
            v-model="papers_published"
            type="text"
            class="form-control"
            :disabled="true"
          ></b-form-input>
        </b-col>
        <b-col> </b-col>
      </b-row> -->
      <br />

      <div v-if="collaboration_type.includes('Asset or Resource Coordination')">
        <b-card
          bg-variant="light"
          border-variant="info"
          header-bg-variant="info"
          header-text-variant="white"
        >
          <template #header>
            <h6 class="mb-0">
              <span class="oi oi-target"></span> List of Asset or Resource
              Coordination
            </h6>
          </template>

          <b-row>
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <thead class="thead-dark">
                <tr>
                  <th class="">S#</th>
                  <th class="text-no-wrap">Asset</th>
                  <th class="text-no-wrap">Owned By</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in assetModel" :key="index">
                  <td class="text-muted">{{ index + 1 }}</td>
                  <td>{{ item.asset_name }}</td>
                  <td>{{ item.asset_owner }}</td>
                </tr>
              </tbody>
            </table>
          </b-row>
        </b-card>
      </div>

      <hr />

      <br />

      <!-- signature section -->
      <table
        class="table table-bordered mt-5"
        style="margin-top: 5px !important; border: 1px solid black"
      >
        <thead>
          <tr class="thead-light">
            <th colspan="3">Signature Section</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="height: 175px"></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td class="text-center text-muted">(Preparer Signature)</td>
            <td class="text-center text-muted">(Reviewer Signature)</td>
            <td class="text-center text-muted">(SRD/ED Signature)</td>
          </tr>
        </tbody>
      </table>
    </b-overlay>
  </div>
</template>
<script>
import dataAccess from "@/data_access/ClusterBLL";

export default {
  data() {
    return {
      is_submitted: false,
      show: false,
      requestId: 0,
      collaboration_type: [],
      center: "",
      project: "",
      activity_status: "",
      outcome: "",
      source: "",
      source_details: "",

      class_conducted: null,
      student_supervised: null,
      papers_published: null,

      objectiveModel: [],
      objective: "",
      isobjectiveDel: false,
      objectiveData: null,
      objectiveIndex: null,

      team_member: [],
      member: "",
      role: "",
      entity: "",
      isMemberDel: false,
      memberData: null,
      memberIndex: null,

      assetModel: [],
      asset_name: "",
      asset_owner: "",
      isAssetDel: false,
      assetData: null,
      assetIndex: null,

      isFileError: false,
      files: [],
      existFile: [],
      confirmDeleteAttach: false,
      deleteItem: {},
    };
  },
  mounted() {
    this.show = true;

    this.requestId = this.$route.params.pid;

    dataAccess
      .getClusterCSEByID(this.requestId)
      .then((response) => {
        if (response.length > 0) {
          this.collaboration_type = JSON.parse(response[0].collaboration_type);

          this.center = response[0].center;

          this.project = response[0].project;

          this.activity_status = response[0].activity_status;

          this.outcome = response[0].outcome;

          this.source = response[0].source;

          this.source_details = response[0].source_details;

          this.class_conducted = JSON.parse(response[0].class_conducted);

          this.student_supervised = JSON.parse(response[0].student_supervised);

          this.papers_published = JSON.parse(response[0].papers_published);

          this.objectiveModel = JSON.parse(response[0].objectives);

          this.team_member = JSON.parse(response[0].team_member);

          this.assetModel = JSON.parse(response[0].assets);

          return dataAccess.getRequestFiles(this.requestId);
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