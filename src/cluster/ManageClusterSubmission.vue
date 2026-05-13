<template>
  <b-container fluid>
    <b-row class="flex-nowrap">
      <b-col md="12">
        <div class="row">
          <div class="col-md-9 text-left">
            <h3 style="margin-top: 0px; margin-left: 0px">
              <i class="fa-solid fa-layer-group"></i> QEERI-CSE CLUSTER LIST
            </h3>
          </div>
          <div class="col-md-3 text-left"></div>
        </div>
        <hr />

        <b-row>
          <b-col md="8" class="my-1"> </b-col>
          <b-col md="4">
            <button
              class="btn btn-secondary ml-2"
              @click="loadData"
              title="Back"
            >
              <i class="fa-solid fa-arrows-spin"></i> Refresh
            </button>

            <a
              href="#/form/viewall"
              class="btn btn-primary"
              style="margin-left: 5px"
            >
              <i class="fa-solid fa-square-poll-vertical"></i> QEERI-CSE Cluster
              Report
            </a>
          </b-col>
        </b-row>

        <b-row style="margin-top: 5px">
          <b-col>
            <ag-grid-vue
              style="width: 100%; height: 700px"
              class="ag-theme-balham"
              :columnDefs="columnDefs"
              :rowData="rowData"
              :sideBar="sideBar"
              :defaultColDef="defaultColDef"
            ></ag-grid-vue>
          </b-col>
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>
  
  <style>
.ag-theme-balham {
  --ag-font-size: 14px;

  --ag-grid-size: 6px;

  --ag-header-background-color: #327a81;

  --ag-header-foreground-color: white;

  --ag-odd-row-background-color: rgb(0, 0, 0, 0.05);

  --ag-background-color: #daeff1;
}
</style>
  <script>
import "ag-grid-enterprise/styles/ag-grid.css";
import "ag-grid-enterprise/styles/ag-theme-balham.css";

import { AgGridVue } from "ag-grid-vue";
import "ag-grid-enterprise";
// set license key as follows
import { LicenseManager } from "ag-grid-enterprise";
LicenseManager.setLicenseKey(
  "CompanyName=HBKU RDC,LicensedGroup=Multi,LicenseType=MultipleApplications,LicensedConcurrentDeveloperCount=2,LicensedProductionInstancesCount=0,AssetReference=AG-029906,SupportServicesEnd=10_November_2025_[v2]_MTc2MjczMjgwMDAwMA==255ad7dfcdc686df52e89e51c6273693"
);

import GridViewAction from "./ViewAction";

import dataAccess from "@/data_access/ClusterBLL";

import moment from "moment";

export default {
  components: {
    AgGridVue,
    GridViewAction,
  },
  data() {
    return {
      columnDefs: null,
      rowData: null,
      piedata: null,
      isLoad: false,
    };
  },
  computed: {
    statsData() {},
  },
  methods: {
    loadData() {
      dataAccess.getAllOngoingClusterList().then((data) => {
        var newArr = _.map(data, function (element) {
          return _.extend({}, element, {
            objectives: JSON.parse(element.objectives),
            team_member: JSON.parse(element.team_member),
            assets: JSON.parse(element.assets),
            collaboration_type: JSON.parse(element.collaboration_type),
          });
        });

        this.rowData = newArr;
        this.isLoad = true;
      });

      this.defaultColDef = {
        floatingFilter: true,
        resizable: true,
        autoHeight: true,
      };

      this.columnDefs = [
        {
          headerName: "Actions",
          width: 250,
          cellRendererFramework: "GridViewAction",
        },
        {
          headerName: "#ID",
          width: 200,
          field: "ID",
          sortable: true,
          filter: true,
        },
        {
          headerName: "Activity Type",
          field: "collaboration_type",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "collaboration_type",
          cellStyle: { "white-space": "normal" },
          width: 350,
        },
        {
          headerName: "Center",
          field: "center",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "center",
          cellStyle: { "white-space": "normal" },
          width: 350,
        },
        {
          headerName: "Submission By",
          width: 200,
          field: "sub_by.Title",
          sortable: true,
          filter: true,
        },
        {
          headerName: "Submission Status",
          width: 200,
          field: "isSubmit",
          sortable: true,
          filter: true,
        },
      ];

      this.sideBar = {
        toolPanels: [
          {
            id: "columns",
            labelDefault: "Columns",
            labelKey: "columns",
            iconKey: "columns",
            toolPanel: "agColumnsToolPanel",
            toolPanelParams: {
              suppressRowGroups: true,
              suppressValues: true,
              suppressPivots: true,
              suppressPivotMode: true,
            },
          },
          {
            id: "filters",
            labelDefault: "Filters",
            labelKey: "filters",
            iconKey: "filter",
            toolPanel: "agFiltersToolPanel",
          },
        ],
        position: "right",
        defaultToolPanel: "",
      };
    },
    mainHandler(msg) {
      toastSavedSuccess(this, "Succesfully returned project for correction");
      this.loadData();
    },
  },
  beforeMount() {
    this.loadData();
  },
};

function toastSavedSuccess(vm, msg) {
  vm.$bvToast.toast(msg, {
    autoHideDelay: 6000,
    title: `Success`,
    variant: "success",
    toaster: "b-toaster-top-center",
    solid: true,
  });
}

window.dateFormatter = function dateFormatter(params) {
  if (params.value) {
    return moment(params.value).format("DD/MM/YYYY");
  }
};
</script>