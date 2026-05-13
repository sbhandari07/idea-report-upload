<template>
  <div class="container-fluid">
    <p class="print-hidden text-center">
      <button
        class="btn btn-primary"
        onclick="window.print({ saveAsPDF: true })"
      >
        <span class="oi oi-print" aria-hidden="true"></span>
        Click here to print
      </button>

      <b-button @click="generateReport" variant="info" style="margin-left: 5px"
        ><span class="oi oi-data-transfer-download"></span> Export to
        PDF</b-button
      >

      <button class="btn btn-secondary ml-2" @click="$router.go(-1)">
        <span class="oi oi-arrow-circle-left"></span>
        Go Back
      </button>
    </p>

    <VueHtml2pdf
      :show-layout="true"
      :float-layout="false"
      :enable-download="true"
      :preview-modal="false"
      :paginate-elements-by-height="5000"
      filename="Submission-Summary"
      :pdf-quality="2"
      :manual-pagination="false"
      pdf-format="a4"
      pdf-orientation="portrait"
      pdf-content-width="99%"
      ref="html2Pdf"
      hasDownloaded="attemptPrint($event)"
    >
      <section slot="pdf-content">
        <!-- print header -->
        <div class="row border-bottom mb-5">
          <div class="col-sm text-left">
            <img
              class="align-middle"
              src="https://hbkuedu.sharepoint.com/sites/Qeeri/projects/SiteAssets/QNA_HBKU_SCIENCES_30_6_2021.jpg"
              style="width: 15%"
              alt="QEERI Logo"
            />
          </div>
          <div class="col-sm">
            <h2 style="margin-top: 25px">QEERI-CSE CLUSTER 2023-2024 REPORT</h2>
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

        <h4 class="border-bottom bg-light p-2">Total Summary</h4>

        <b-row>
          <b-col align-self="center">
            <table
              class="table table-bordered table-sm"
              style="margin-top: 10px; width: 50%"
            >
              <tbody>
                <tr>
                  <td>Number of joint projects</td>
                  <td>{{ statsData.countProject }}</td>
                </tr>
                <tr>
                  <td>Number of joint faculty and courses taught</td>
                  <td>{{ statsData.countTS }}</td>
                </tr>
                <tr>
                  <td>Number of Supervised Students</td>
                  <td>{{ statsData.countSS }}</td>
                </tr>
                <tr>
                  <td>Number of Coordinated Assets & Resources</td>
                  <td>{{ statsData.countAsset }}</td>
                </tr>
                <tr>
                  <td>Number of joint publications</td>
                  <td>{{ statsData.countPublication }}</td>
                </tr>
              </tbody>
            </table>
          </b-col>
        </b-row>

        <div v-for="(item, index) in centerList" :key="index">
          <h5 class="border-bottom bg-light p-2">{{ item }} Summary</h5>
          <b-row>
            <b-col align-self="center">
              <table
                class="table table-bordered table-sm"
                style="margin-top: 10px; width: 50%"
              >
                <tbody>
                  <tr>
                    <td>Number of joint projects</td>
                    <td>{{ projectsTotal(item) }}</td>
                  </tr>
                  <tr>
                    <td>Number of joint faculty and courses taught</td>
                    <td>{{ courseTaughtTotal(item) }}</td>
                  </tr>
                  <tr>
                    <td>Number of Supervised Students</td>
                    <td>{{ ssTotal(item) }}</td>
                  </tr>
                  <tr>
                    <td>Number of Coordinated Assets & Resources</td>
                    <td>{{ assetTotal(item) }}</td>
                  </tr>
                  <tr>
                    <td>Number of joint publications</td>
                    <td>{{ publicationTotal(item) }}</td>
                  </tr>
                </tbody>
              </table>
            </b-col>
          </b-row>
        </div>

        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />

        <b-row class="text-center">
          <b-col></b-col>
          <b-col cols="5"><h2>Appendix</h2></b-col>
          <b-col></b-col>
        </b-row>

        <div v-for="(item, index) in centerList" :key="index">
          <span v-if="item == 'Environment and Sustainability'">
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
          </span>

          <span v-if="item == 'Water'">
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
          </span>
          <h3
            class="border-bottom p-2"
            style="margin-top: 10px; background-color: darkgray"
          >
            Theme - {{ item }}
          </h3>

          <ClusterProjectView :collData="rowData" :center="item" />

          <ClusterTSView :collData="rowData" :center="item" />

          <ClusterSSView :collData="rowData" :center="item" />

          <ClusterAssetView :collData="rowData" :center="item" />

          <br />
        </div>
      </section>
    </VueHtml2pdf>
  </div>
</template>
<style scoped>
.mb-5,
.my-5 {
  margin-bottom: 1rem !important;
}
</style>
<script>
import dataAccess from "@/data_access/ClusterBLL";

import ClusterProjectView from "./ClusterProjectView";

import ClusterTSView from "./ClusterTSView";

import ClusterSSView from "./ClusterSSView";

import ClusterAssetView from "./ClusterAssetView";

import VueHtml2pdf from "vue-html2pdf";

export default {
  components: {
    ClusterProjectView,
    ClusterTSView,
    ClusterSSView,
    ClusterAssetView,
    VueHtml2pdf,
  },
  data() {
    return {
      columnDefs: null,
      rowData: null,
      centerList: [],
      isLoad: false,
    };
  },
  computed: {
    statsData() {
      let countProject = _.chain(this.rowData)
        .filter((item) => item.collaboration_type.includes("Project"))
        .size();

      let countTS = 0;

      var resultTS = _.filter(this.rowData, function (i) {
        return (
          i.collaboration_type.includes("Taught Classes") &&
          i.class_conducted !== ""
        );
      });

      _.forEach(resultTS, (ts) => {
        countTS += _.toNumber(ts.class_conducted.length);
      });

      let countSS = 0;

      var resultSS = _.filter(this.rowData, function (i) {
        return (
          i.collaboration_type.includes("Supervised Students") &&
          i.student_supervised !== ""
        );
      });

      _.forEach(resultSS, (ss) => {
        countSS += _.toNumber(ss.student_supervised.length);
      });

      let countAsset = 0;

      var resultAsset = _.filter(this.rowData, function (i) {
        return (
          i.collaboration_type.includes("Asset or Resource Coordination") &&
          i.assets !== ""
        );
      });

      _.forEach(resultAsset, (ss) => {
        countAsset += _.toNumber(ss.assets.length);
      });

      let countPublication = 0;

      var resultPublication = _.filter(this.rowData, function (i) {
        return (
          i.collaboration_type.includes("Project") && i.paper_published !== ""
        );
      });

      _.forEach(resultPublication, (publication) => {
        countPublication += _.toNumber(publication.papers_published.length);
      });

      return {
        countProject,
        countTS,
        countSS,
        countAsset,
        countPublication,
      };
    },
  },
  methods: {
    loadData() {
      dataAccess.getAllOngoingClusterList().then((data) => {
        var newArr = _.map(data, function (element) {
          return _.extend({}, element, {
            objectives: JSON.parse(element.objectives),
            team_member: JSON.parse(element.team_member),
            assets: JSON.parse(element.assets),
            papers_published: JSON.parse(element.papers_published),
            class_conducted: JSON.parse(element.class_conducted),
            student_supervised: JSON.parse(element.student_supervised),
            assets: JSON.parse(element.assets),
            collaboration_type: JSON.parse(element.collaboration_type),
            center:
              element.center == "Corrosion"
                ? "Environment and Sustainability"
                : element.center,
          });
        });

        this.rowData = newArr;

        const allAges = newArr.map((a) => a.center);

        const uniqueSet = new Set(allAges);
        this.centerList = [...uniqueSet];
      });
    },
    projectsTotal(center) {
      let countProject = _.chain(this.rowData)
        .filter(
          (item) =>
            item.center == center && item.collaboration_type.includes("Project")
        )
        .size();

      return countProject;
    },
    courseTaughtTotal(center) {
      let countTS = 0;

      var resultTS = _.filter(this.rowData, function (i) {
        return (
          i.center == center &&
          i.collaboration_type.includes("Taught Classes") &&
          i.class_conducted !== ""
        );
      });

      _.forEach(resultTS, (ts) => {
        countTS += _.toNumber(ts.class_conducted.length);
      });

      return countTS;
    },
    ssTotal(center) {
      let countSS = 0;

      var resultSS = _.filter(this.rowData, function (i) {
        return (
          i.center == center &&
          i.collaboration_type.includes("Supervised Students") &&
          i.student_supervised !== ""
        );
      });

      _.forEach(resultSS, (ss) => {
        countSS += _.toNumber(ss.student_supervised.length);
      });
      return countSS;
    },
    assetTotal(center) {
      let countAsset = 0;

      var resultAsset = _.filter(this.rowData, function (i) {
        return (
          i.center == center &&
          i.collaboration_type.includes("Asset or Resource Coordination") &&
          i.assets !== ""
        );
      });

      _.forEach(resultAsset, (ss) => {
        countAsset += _.toNumber(ss.assets.length);
      });

      return countAsset;
    },
    publicationTotal(center) {
      let countPublication = 0;

      var resultPublication = _.filter(this.rowData, function (i) {
        return (
          i.center == center &&
          i.collaboration_type.includes("Project") &&
          i.paper_published !== ""
        );
      });

      _.forEach(resultPublication, (publication) => {
        countPublication += _.toNumber(publication.papers_published.length);
      });

      return countPublication;
    },
    generateReport() {
      this.$refs.html2Pdf.generatePdf();
    },
    attemptPrint(blob) {
      let url = URL.createObjectURL(blob);
      window.open(url); //opens the pdf in a new tab
      consol;
    },
  },
  beforeMount() {
    this.loadData();
  },
};
</script>