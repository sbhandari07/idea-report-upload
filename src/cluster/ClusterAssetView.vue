<template>
  <div>
    <b-card
      bg-variant="light"
      border-variant="primary"
      header-bg-variant="primary"
      header-text-variant="white"
      style="margin-top: 10px"
      v-if="compEqRef"
    >
      <template #header>
        <h6 class="mb-0" style="color: white">
          <span class="oi oi-target"></span> List of Asset or Resource
          Coordination
        </h6>
      </template>

      <b-row>
        <table
          class="table table-bordered table-sm"
          style="margin-top: 10px; width: 100%"
        >
          <thead class="thead-dark">
            <tr>
              <th class="">S#</th>
              <th class="text-no-wrap">Asset</th>
              <th class="text-no-wrap">Owned By</th>
            </tr>
          </thead>
          <tbody v-for="(item, index) in collModel" :key="index">
            <tr v-for="(item, index) in item.assets" :key="index">
              <td class="text-muted">{{ index + 1 }}</td>
              <td>{{ item.asset_name }}</td>
              <td>{{ item.asset_owner }}</td>
            </tr>
          </tbody>
        </table>
      </b-row>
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
  computed: {
    compEqRef() {
      var aa = this.selectCenter;
      var result = _.filter(this.source, function (i) {
        return (
          i.center == aa &&
          i.collaboration_type.includes("Asset or Resource Coordination") &&
          i.assets !== ""
        );
      });

      if (result.length > 0) {
        return true;
      } else {
        return false;
      }
    },
  },
  beforeMount() {
    var aa = this.selectCenter;
    this.collModel = _.filter(this.source, function (i) {
      return (
        i.center == aa &&
        i.collaboration_type.includes("Asset or Resource Coordination")
      );
    });
  },
};
</script>