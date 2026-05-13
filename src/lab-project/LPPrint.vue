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
          <h2 style="margin-top: 25px">LAB PROJECT PLANNING</h2>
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

      <LabFormDetails :RequestId="requestId" />
    </b-overlay>
  </div>
</template>
<script>
import LabFormDetails from "./LabFormDetails";

export default {
  components: {
    LabFormDetails,
  },
  data() {
    return {
      show: false,
      requestId: 0,
    };
  },
  mounted() {
    this.requestId = parseInt(this.$route.params.id);
  },
};
</script>