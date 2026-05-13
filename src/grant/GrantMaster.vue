<template>
  <b-container fluid class="page-wrap">
    <!-- <b-row class="flex-nowrap">
      <b-col md="12">
        <div class="row">
          <div class="col-md-9 text-left">
            <h3 style="margin-top: 0px; margin-left: 0px">
              <i class="fa-solid fa-layer-group"></i> Awarded Grant List
            </h3>
          </div>
          <div class="col-md-3 text-left"></div>
        </div>
        <hr />

        <b-row>
          <b-col md="8" class="my-1">
            <div class="d-flex align-items-center mb-2">
              <input v-model.trim="searchText" type="search" class="form-control" placeholder="Search grants…"
                @input="onSearchChange" style="max-width: 60%;" />
            </div>
          </b-col>
          <b-col md="4">
            <button class="btn btn-secondary ml-2" @click="loadData" title="Back">
              <i class="fa-solid fa-arrows-spin"></i> Refresh
            </button>
          </b-col>
        </b-row>

        <b-row style="margin-top: 5px">
          <b-col>
            <ag-grid-vue style="width: 100%; height: 750px" class="ag-theme-balham" :columnDefs="columnDefs"
              :rowData="rowData" :sideBar="sideBar" :defaultColDef="defaultColDef" :gridOptions="gridOptions"
              @grid-ready="onGridReady"></ag-grid-vue>
          </b-col>
        </b-row>
      </b-col>
    </b-row> -->

    <div>
      <div class="row">
        <div class="col-md-9 text-left">
          <h3 class="mb-2">
            <i class="fa-solid fa-layer-group"></i> Awarded Grant List
          </h3>
        </div>
        <div class="col-md-3 text-left"></div>
      </div>
      <hr class="mt-0" />

      <b-row>
        <b-col md="8" class="my-1">
          <div class="d-flex align-items-center mb-2">
            <input v-model.trim="searchText" type="search" class="form-control" placeholder="Search grants…"
              @input="onSearchChange" style="max-width: 60%;" />
          </div>
        </b-col>
        <b-col md="4" class="text-md-right">
          <button class="btn btn-secondary ml-2" @click="loadData" title="Back">
            <i class="fa-solid fa-arrows-spin"></i> Refresh
          </button>
        </b-col>
      </b-row>
    </div>

    <!-- GRID AREA (flexes to fill remaining height) -->
    <div>
      <ag-grid-vue class="ag-theme-balham w-100" :columnDefs="columnDefs" :rowData="rowData" :sideBar="sideBar"
        :defaultColDef="defaultColDef" :context="agContext" :gridOptions="gridOptions" @grid-ready="onGridReady"
        :domLayout="'autoHeight'" />
    </div>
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

html,
body,
#app {
  height: 100%;
}

/* ok to keep */
body {
  overflow: auto;
}

:root {
  --grid-sticky-top: 0px;
}

/* Sticky AG Grid header */
.ag-theme-balham .ag-header {
  position: sticky;
  top: var(--grid-sticky-top);
  z-index: 5;
  /* above rows/filters */
  background: var(--ag-header-background-color, #327a81);
}

/* Keep the filter/floating top rows (if any) under the header */
.ag-theme-balham .ag-floating-top {
  position: sticky;
  top: calc(var(--grid-sticky-top) + var(--ag-header-height, 32px));
  z-index: 2;
}

/* Nice to have: ensure header text stays readable */
.ag-theme-balham .ag-header-cell,
.ag-theme-balham .ag-header-group-cell {
  color: var(--ag-header-foreground-color, #fff);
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

import GridViewAction from "./GrantViewAction";

import dataAccess from "@/data_access/GABLL";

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

      searchText: '',
      searchDebounceTimer: null,

      // ag-Grid handles
      gridApi: null,
      gridColumnApi: null,
      gridOptions: {},  // stable object; we attach hooks below

      // Grid fields to search (use dot path for nested)
      searchableGridFields: [
        'ProjectName',
        'ProjectCode',
        'LPI.Title',        // people picker subfield
        'FundingAgency',
        'CallName',
        'StartDate',
        'EndDate',
        'TotalGrant',
        'isSubmit',
      ],

      // Extra SharePoint fields to search (not necessarily visible in grid)
      extraSearchFields: [
        'Abstract',         // multiline
        'LPI',              // full people picker object
        'LPIInstitution',
        'PIsJson',          // JSON string
        'MembersJson',      // JSON string
        'InKindJson',       // JSON string
      ],
    };
  },
  computed: {
    statsData() { },
  },
  created() {
    // Bind external filter callbacks once (bind is essential so `this.searchText` is available)
    this.gridOptions.isExternalFilterPresent = this.externalFilterPresent.bind(this);
    this.gridOptions.doesExternalFilterPass = this.externalFilterPass.bind(this);
  },
  methods: {
    /* ------------ Grid lifecycle ------------ */
    onGridReady(params) {
      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;

      // (defensive) re-bind in case gridOptions was replaced upstream
      this.gridOptions.isExternalFilterPresent = this.externalFilterPresent.bind(this);
      this.gridOptions.doesExternalFilterPass = this.externalFilterPass.bind(this);

      // Initial evaluation
      this.gridApi.onFilterChanged();
    },

    onSearchChange() {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = setTimeout(() => {
        if (!this.gridApi) return;
        // Do NOT set quick filter here; it only searches grid columns
        // and may hide all rows before external filter runs.
        // this.gridApi.setQuickFilter('');
        this.gridApi.onFilterChanged();  // triggers external filter
      }, 160);
    },

    /* ------------ External filter required by ag-Grid ------------ */
    externalFilterPresent() {
      return !!(this.searchText && this.searchText.trim());
    },

    externalFilterPass(node) {
      return this.rowMatchesSearch(node.data, this.searchText);
    },

    /* ------------ Matching logic ------------ */
    rowMatchesSearch(row, termRaw) {
      if (!row) return false;
      const q = (termRaw || '').trim().toLowerCase();
      if (!q) return true;

      const tokens = q.split(/\s+/).filter(Boolean);
      if (!tokens.length) return true;

      const hay = this.buildSearchHaystack(row);
      // AND logic; change to tokens.some(...) for OR
      return tokens.every(t => hay.includes(t));
    },

    buildSearchHaystack(row) {
      const parts = [];

      // A) grid fields (includes nested like LPI.Title)
      this.searchableGridFields.forEach(path => {
        const v = this.getByPath(row, path);
        const s = this.stringifyForSearch(v);
        if (s) parts.push(s);
      });

      // B) extra SP fields
      this.extraSearchFields.forEach(path => {
        const v = this.getByPath(row, path);
        const s = this.stringifyForSearch(v);
        if (s) parts.push(s);
      });

      // Join + lower
      let hay = parts.join(' ').toLowerCase().trim();

      // C) Fallback: if nothing collected (field mismatch), shallow-flatten the row
      if (!hay) {
        hay = this.stringifyForSearch(this.flattenRow(row, 2)).toLowerCase();
      }
      return hay;
    },

    /* ------------ Helpers (robust for SP rich text + JSON + people) ------------ */

    // safe nested getter: getByPath(obj, 'a.b.c') -> obj?.a?.b?.c
    getByPath(obj, path) {
      if (!obj || !path) return undefined;
      return String(path).split('.').reduce((acc, k) => (acc ? acc[k] : undefined), obj);
    },

    // Unescape common HTML entities
    unescapeEntities(s) {
      return String(s || '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/&#34;/gi, '"')
        .replace(/&#38;/gi, '&');
    },

    // Strip HTML tags/newlines (SharePoint rich text)
    stripHtml(s) {
      try {
        return String(s)
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      } catch { return String(s || ''); }
    },

    // Try hard to parse JSON, including double-encoded/quoted
    parseMaybeJSON(s) {
      if (s == null) return null;
      let t = this.unescapeEntities(String(s)).trim();
      const tryParse = x => { try { return JSON.parse(x); } catch { return null; } };

      // attempt 1: direct
      let v = tryParse(t);

      // attempt 2: strip outer quotes
      if (v == null && ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")))) {
        v = tryParse(t.slice(1, -1));
      }

      // attempt 3: double-encoded
      if (typeof v === 'string') {
        const v2 = tryParse(v);
        if (v2 != null) v = v2;
      }
      return v;
    },

    // Convert any value into searchable text (recurses into JSON/objects/arrays)
    stringifyForSearch(v) {
      if (v == null) return '';

      // arrays
      if (Array.isArray(v)) return v.map(x => this.stringifyForSearch(x)).join(' ');

      // objects (people picker + shallow primitives)
      if (typeof v === 'object') {
        const out = [];
        const push = x => { if (x != null && x !== '') out.push(String(x)); };

        // SharePoint people picker common props (works for LPI etc.)
        push(v.Email); push(v.EMail); push(v['E-mail']); push(v.UserPrincipalName);
        push(v.Title); push(v.Name); push(v.DisplayName);
        if (typeof v.LoginName === 'string') {
          const parts = v.LoginName.split('|'); push(parts[parts.length - 1]);
        }
        if (Array.isArray(v.results)) {
          v.results.forEach(p => {
            if (!p) return;
            push(p.Email); push(p.EMail); push(p['E-mail']); push(p.UserPrincipalName);
            push(p.Title); push(p.Name); push(p.DisplayName);
          });
        }
        // shallow primitives
        Object.keys(v).forEach(k => {
          const val = v[k];
          if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') push(val);
        });

        return this.stripHtml(this.unescapeEntities(out.join(' ')));
      }

      // strings — try JSON first, then treat as rich text
      if (typeof v === 'string') {
        const raw = v.trim();

        // If looks like JSON or contains JSON inside, parse & recurse
        const parsed = this.parseMaybeJSON(raw);
        if (parsed != null && typeof parsed !== 'string') {
          return this.stringifyForSearch(parsed);
        }
        // Not JSON → plain/rich text
        return this.stripHtml(this.unescapeEntities(raw));
      }

      // numbers/booleans
      return String(v);
    },

    // Shallow flatten an object up to `depth` to create a last-resort haystack
    flattenRow(obj, depth = 2) {
      if (!obj || depth < 0) return {};
      const out = {};
      const walk = (o, d, prefix = '') => {
        if (d < 0 || o == null) return;
        Object.keys(o).forEach(k => {
          const v = o[k];
          const key = prefix ? `${prefix}.${k}` : k;
          if (v && typeof v === 'object' && !Array.isArray(v)) {
            walk(v, d - 1, key);
          } else {
            out[key] = v;
          }
        });
      };
      walk(obj, depth);
      return out;
    },
    loadData() {
      dataAccess.getAllGrantList().then((data) => {



        var newArr = _.map(data, function (element) {
          return _.extend({}, element, {

          });
        });

        console.log(newArr)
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
          width: 125,
          cellRendererFramework: "GridViewAction",
        },
        {
          headerName: "Project Name",
          field: "ProjectName",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "ProjectName",
          cellStyle: { "white-space": "normal" },
          width: 350,
        },
        {
          headerName: "Project Code",
          field: "ProjectCode",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "ProjectCode",
          cellStyle: { "white-space": "normal" },
          width: 250,
        },
        {
          headerName: "LPI",
          field: "LPI.Title",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "LPI.Title",
          cellStyle: { "white-space": "normal" },
          width: 250,
        },
        {
          headerName: "Funding Agency",
          field: "FundingAgency",
          width: 200,
          sortable: true,
          filter: true,
          suppressSizeToFit: true,
          cellStyle: { "white-space": "normal" },
        },
        {
          headerName: "Call Name",
          field: "CallName",
          width: 200,
          sortable: true,
          filter: true,
          suppressSizeToFit: true,
          cellStyle: { "white-space": "normal" },
        },
        {
          headerName: "Start Date",
          field: "StartDate",
          width: 140,
          sortable: true,
          filter: true,
        },
        {
          headerName: "End Date",
          field: "EndDate",
          width: 140,
          sortable: true,
          filter: true,
        },
        {
          headerName: "Total Grant",
          field: "TotalGrant",
          width: 180,
          sortable: true,
          filter: true,
          type: 'numericColumn',
          valueFormatter: currencyFormatter('QAR', 'en-QA'),
          cellClass: 'ag-right-aligned-cell', // right align
          filter: 'agNumberColumnFilter',
          aggFunc: 'sum'
        },
        // {
        //   headerName: "Submission Status",
        //   field: "isSubmit",
        //   width: 200,
        //   sortable: true,
        //   filter: true,
        // },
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
  },
  beforeMount() {
    this.loadData();
  },
};

window.dateFormatter = function dateFormatter(params) {
  if (params.value) {
    return moment(params.value).format("DD/MM/YYYY");
  }
};

export const currencyFormatter = (currency = 'QAR', locale = 'en-QA') => {
  const fmt = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
  return params => {
    const v = params.value
    return (v === null || v === undefined || v === '') ? '' : fmt.format(Number(v))
  }
}

</script>