<template>
  <div>
    <div class="row" style="margin-top: 10px">
      <div class="col-md-9 text-left">
        <h3 style="margin-top: 0px; margin-left: 0px">
          <i class="fa-solid fa-layer-group"></i> Projects
        </h3>
      </div>
      <div class="col-md-3 text-left"></div>
    </div>

    <b-card
      bg-variant="light"
      border-variant="info"
      header-bg-variant="info"
      header-text-variant="white"
      v-for="(item, index) in collModel"
      :key="index"
      style="margin-top: 5px"
    >
      <template #header>
        <h6 class="mb-0">
          <span class="oi oi-target"></span> {{ item.project }}
        </h6>
      </template>

      <b-row>
        <b-col>
          <label style="font-weight: bolder; color: darkred">
            Source of Funding
          </label>
          <b-form-input
            class="form-control"
            v-model="item.source"
            :disabled="true"
          ></b-form-input>
        </b-col>
      </b-row>
      <br />

      <b-row v-if="item.source == 'External' || item.source == 'Both'">
        <b-col>
          <label style="font-weight: bolder; color: darkred">
            Source Details
          </label>
          <div class="text-keep-line-break">
            {{ item.source_details }}
          </div>
        </b-col>
      </b-row>
      <br />

      <div v-if="item.objectives.length > 0">
        <h4 class="border-bottom bg-light p-2">List of Objectives</h4>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 100%; margin-left: 20px"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Objective</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in item.objectives" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.objective }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </div>

      <div v-if="item.team_member.length > 0">
        <h4 class="border-bottom bg-light p-2">List of Team Members</h4>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 100%; margin-left: 20px"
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
              <tr v-for="(item, index) in item.team_member" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.member }}</td>
                <td>{{ item.entity }}</td>
                <td>
                  <span v-if="item.role == 'Other'">{{ item.other_role }}</span>
                  <span v-if="item.role !== 'Other'">{{ item.role }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </div>
      <b-row style="margin-top: 10px">
        <b-col>
          <label style="font-weight: bolder; color: darkred">
            Activity Status
          </label>
          <div class="input-group">
            <div class="text-keep-line-break">
              {{ item.activity_status }}
            </div>
          </div>
        </b-col>
      </b-row>

      <b-row style="margin-top: 10px">
        <b-col>
          <label style="font-weight: bolder; color: darkred"> Outcome </label>
          <div class="input-group">
            <div class="text-keep-line-break">
              {{ item.outcome }}
            </div>
          </div>
        </b-col>
      </b-row>

      <br />

      <div v-if="item.papers_published.length > 0">
        <h4 class="border-bottom bg-light p-2">
          List of Published Papers in 2023-2024
        </h4>

        <b-row>
          <table
            class="table table-bordered table-sm"
            style="margin-top: 10px; width: 100%; margin-left: 20px"
          >
            <thead class="thead-dark">
              <tr>
                <th class="">S#</th>
                <th class="text-no-wrap">Publication Title</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in item.papers_published" :key="index">
                <td class="text-muted">{{ index + 1 }}</td>
                <td>{{ item.pulication_title }}</td>
              </tr>
            </tbody>
          </table>
        </b-row>
      </div>
    </b-card>
  </div>
</template>
<script>
export default {
  props: ["collData", "center"],
  data() {
    return {
      collModel: [],
      isLoad: false,
      source: this.collData,
      selectCenter: this.center,
    };
  },

  beforeMount() {
    var aa = this.selectCenter;
    this.collModel = _.filter(this.source, function (i) {
      return i.center == aa && i.collaboration_type.includes("Project");
    });
  },
};
</script>