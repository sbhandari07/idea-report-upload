<template>
  <b-container fluid class="page-wrap">
    <!-- <b-row class="flex-nowrap">
      <b-col md="12">
        <div class="row">
          <div class="col-md-9 text-left">
            <h3 style="margin-top: 0px; margin-left: 0px">
              <i class="fa-solid fa-layer-group"></i> Project Template List
            </h3>
          </div>
          <div class="col-md-3 text-left"></div>
        </div>
        <hr />

        <b-row>
          <b-col md="8" class="my-1">
            <div class="d-flex align-items-center mb-2">
              <input v-model.trim="searchText" type="search" class="form-control" placeholder="Search…"
                @input="onSearchChange" style="max-width: 40%;" />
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
              :rowData="rowData" :sideBar="sideBar" :defaultColDef="defaultColDef" :context="agContext"
              :gridOptions="gridOptions" @grid-ready="onGridReady"></ag-grid-vue>
          </b-col>
        </b-row>
      </b-col>
    </b-row> -->

    <div>
      <div class="row">
        <div class="col-md-9 text-left">
          <h3 class="mb-2">
            <i class="fa-solid fa-layer-group"></i> Project Template List
          </h3>
        </div>
        <div class="col-md-3 text-left"></div>
      </div>
      <hr class="mt-0" />

      <b-row>
        <b-col md="8" class="my-1">
          <div class="d-flex align-items-center mb-2">
            <input v-model.trim="searchText" type="search" class="form-control" placeholder="Search…"
              @input="onSearchChange" style="max-width: 40%;" />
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

import GridViewAction from "./PIViewAction";



import dataAccess from "@/data_access/PIBLL";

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

      agContext: { vm: null },

      searchText: '',
      searchDebounceTimer: null,

      searchableGridFields: [
        'initiative.initiative_name',
        'project_title',
        'lpi.Title',
        'project_status',
        'project_start',
        'project_end',
        'approval_status',
        'current_stage',
        'isSubmit',
      ],
      //  B) Additional SharePoint-only fields NOT shown as grid columns
      extraSearchFields: [
        "project_status",
        "project_description",
        "current_knowledge",
        "new_knowledge",
        "ongoing_status",
        "lab_equipment",
        "ref_nds",
        "nds_description",
        "collWP",
        "outcome",
        "collRisk",
        "collKPI",
        "keywords",
        "team_member",
        "link_other_initiative"
      ],

      // your existing grid options / defs
      gridOptions: {
        // we will attach external filter hooks in onGridReady
        suppressHorizontalScroll: false,
      },

      gridApi: null,
      gridColumnApi: null,

      // fill this from SharePoint / props / store (array of emails or people objects)
      // approvedUsers: ['talansari@hbku.edu.qa', 'cchee@hbku.edu.qa', 'malazba@hbku.edu.qa', 'SBhandari@hbku.edu.qa'],

      approvedUsers: [],
      extraListALoading: false,
      extraListAError: null,

      // current user (fallbacks for SharePoint pages)
      currentUserEmail: '',
    };
  },
  watch: {
    approvedUsers: { deep: true, handler() { this.applyProtectedColsVisibility(); } },
    currentUserEmail() { this.applyProtectedColsVisibility(); },
  },
  computed: {
    statsData() { },
  },
  methods: {
    normalizeEmails(list) {
      const out = new Set();
      const push = v => { if (!v) return; const s = String(v).trim().toLowerCase(); if (s.includes('@')) out.add(s); };
      (Array.isArray(list) ? list : [list]).forEach(x => {
        if (!x) return;
        if (typeof x === 'string') x.split(/[;,]/).forEach(push);
        else if (Array.isArray(x.results)) x.results.forEach(p => push(p?.Email || p?.EMail || p?.UserPrincipalName || p?.['E-mail']));
        else push(x.Email || x.EMail || x.UserPrincipalName || x['E-mail'] || x.LoginName?.split('|').pop());
      });
      return out;
    },
    isApproved() {
      const me = (this.currentUserEmail || '').toLowerCase().trim();
      const set = this.normalizeEmails(this.approvedUsers);
      return me && set.has(me);
    },

    applyProtectedColsVisibility() {
      if (!this.gridColumnApi) return;
      const show = this.isApproved();

      console.log(show)
      // toggle the 2 protected columns by colId (set below in columnDefs)
      this.gridColumnApi.setColumnVisible('protectedCol1', show);
      this.gridColumnApi.setColumnVisible('protectedCol2', show);
    },


    onGridReady(params) {
      // also set here just in case grid mounted before our mounted() ran
      this.agContext.vm = this;

      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;

      // attach external filter hooks to gridOptions
      // IMPORTANT: bind to Vue instance so `this.searchText` works
      this.gridOptions.isExternalFilterPresent = this.externalFilterPresent.bind(this);
      this.gridOptions.doesExternalFilterPass = this.externalFilterPass.bind(this);

      // Optional: force a first pass (e.g., if searchText has initial content)
      this.gridApi.onFilterChanged();

      this.applyProtectedColsVisibility();
    },
    stripHtml(s) {
      try {
        return String(s)
          .replace(/<[^>]*>/g, ' ')     // remove tags
          .replace(/&nbsp;/gi, ' ')      // common entities
          .replace(/&amp;/gi, '&')
          .replace(/&quot;/gi, '"')
          .replace(/&#39;/gi, "'")
          .replace(/\s+/g, ' ')          // collapse whitespace/newlines
          .trim();
      } catch { return String(s || ''); }
    },
    // ----- input debounce so we don't re-filter on every keystroke
    onSearchChange() {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = setTimeout(() => {
        if (!this.gridApi) return;
        //   this.gridApi.setQuickFilter(this.searchText || ''); // grid columns
        this.gridApi.onFilterChanged();                     // extra fields via external
      }, 180);
    },

    // ===== External filter API that ag-Grid calls =====
    externalFilterPresent() {
      const on = !!(this.searchText && this.searchText.trim());
      // dev-only: confirm this runs while typing
      console.log('ext present?', on, 'q=', this.searchText);
      return on;
    },

    externalFilterPass(node) {
      const hay = this.buildSearchHaystack(node.data);
      console.log('row id', node.data?.ID, 'hay len', hay.length, 'match?', hay.includes((this.searchText || '').toLowerCase()));
      const ok = this.rowMatchesSearch(node.data, this.searchText);
      return ok;
    },

    // ===== Actual row match logic (grid + extra fields) =====
    rowMatchesSearch(row, termRaw) {
      if (!row) return false;
      const q = (termRaw || '').trim().toLowerCase();
      if (!q) return true;

      const tokens = q.split(/\s+/).filter(Boolean);
      if (!tokens.length) return true;

      const hay = this.buildSearchHaystack(row);
      // AND logic: every token must be found; switch to some() for OR
      return tokens.every(t => hay.includes(t));
    },

    // Build a single lowercase search text from chosen grid fields + extra SP fields
    buildSearchHaystack(row) {
      const parts = [];

      // A) explicit grid fields
      this.searchableGridFields.forEach(path => {
        const v = this.getByPath(row, path);
        const s = this.stringifyForSearch(v);
        if (s) parts.push(s);
      });

      // B) extra SharePoint fields (multi-line, JSON, etc.)
      this.extraSearchFields.forEach(path => {
        debugger;
        const v = this.getByPath(row, path);
        const s = this.stringifyForSearch(v);
        if (s) parts.push(s);

        // Special-case: initiative.center if initiative is JSON string/object
        if (path === 'initiative' || path === 'initiative.center') {
          const c = this.extractCenter(row.initiative);
          if (c) parts.push(c);
        }
      });

      // C) computed values you also want searchable (optional)
      try {
        const total = this.totalAllYears_BudgetReq(row.budgetRequirements);
        const y26 = this.totalForYear_BudgetReq(row.budgetRequirements, '2026');
        parts.push(String(total), String(y26));
      } catch { }

      let hay = parts.join(' ').toLowerCase().trim();

      // D) Fall back: if empty, flatten shallow row so we never return empty
      if (!hay) {
        hay = this.stringifyForSearch(this.flattenRow(row, 2)).toLowerCase();
      }
      return hay;
    },

    getByPath(obj, path) {
      if (!obj || !path) return undefined;
      const segs = String(path).split('.');
      let cur = obj;
      for (let i = 0; i < segs.length; i++) {
        if (cur == null) return undefined;
        cur = cur[segs[i]];
      }
      return cur;
    },

    // Convert any value shape to plain search text
    stringifyForSearch(v) {
      console.log(v);
      if (v == null) return '';

      if (Array.isArray(v)) {
        return v.map(x => this.stringifyForSearch(x)).join(' ');
      }

      if (typeof v === 'object') {
        const out = [];
        const push = x => { if (x != null && x !== '') out.push(String(x)); };

        // SP people shapes
        push(v.Email); push(v.EMail); push(v['E-mail']); push(v.UserPrincipalName);
        push(v.Title); push(v.Name); push(v.DisplayName);
        if (v.LoginName && typeof v.LoginName === 'string') {
          const parts = v.LoginName.split('|'); push(parts[parts.length - 1]);
        }
        if (Array.isArray(v.results)) {
          v.results.forEach(p => {
            if (!p) return;
            push(p.Email); push(p.EMail); push(p['E-mail']); push(p.UserPrincipalName);
            push(p.Title); push(p.Name); push(p.DisplayName);
          });
        }
        // include shallow primitives
        Object.keys(v).forEach(k => {
          const val = v[k];
          if (typeof val === 'string' || typeof val === 'number') push(val);
        });

        return this.stripHtml(out.join(' '));
      }

      if (typeof v === 'string') {
        const s = v.trim();
        // JSON string? parse then stringify
        if (s.startsWith('{') || s.startsWith('[')) {
          try { return this.stringifyForSearch(JSON.parse(s)); } catch { /* fall through */ }
        }
        return this.stripHtml(s); // ← cleans multi-line rich text
      }

      return String(v);
    },

    // parse initiative JSON and extract center
    extractCenter(initiativeVal) {
      try {
        const o = typeof initiativeVal === 'string' ? JSON.parse(initiativeVal) : initiativeVal;
        const c = o && (o.center || o.Center || o.Centre);
        return c ? String(c) : '';
      } catch { return ''; }
    },

    // ------- (you already have these budget helpers; included for completeness)
    parseBudgetReq(val) {
      if (!val) return [];
      if (Array.isArray(val)) return val;
      try { const a = JSON.parse(val); return Array.isArray(a) ? a : []; } catch { return []; }
    },
    totalAllYears_BudgetReq(jsonOrArray) {
      const arr = this.parseBudgetReq(jsonOrArray);
      return arr.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    },
    totalForYear_BudgetReq(jsonOrArray, year = '2026') {
      const y = String(year);
      const arr = this.parseBudgetReq(jsonOrArray);
      return arr.filter(r => String(r.financialYear) === y)
        .reduce((s, r) => s + (Number(r.amount) || 0), 0);
    },
    loadData() {
      dataAccess.getAllPFV1List().then((data) => {



        var newArr = _.map(data, function (element) {
          return _.extend({}, element, {
            initiative: JSON.parse(element.initiative),
            totals: calculateNetTotals(JSON.parse(element.collBudget)),
            yr_total: getNetTotalForYear(JSON.parse(element.collBudget), "fy26")
          });
        });

        console.log(newArr)
        this.rowData = newArr;
        this.isLoad = true;
      });

      this.defaultColDef = {
        floatingFilter: true,
        resizable: true,
        // autoHeight: true,
      };


      this.columnDefs = [
        {
          headerName: "Actions",
          width: 125,
          cellRendererFramework: "GridViewAction",
        },
        {
          headerName: "Initiative Name",
          field: "initiative.initiative_name",
          sortable: true,
          sort: 'asc',
          sortIndex: 0,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "initiative.initiative_name",
          cellStyle: { "white-space": "normal" },
          width: 250,
        },
        {
          headerName: "Project Title",
          field: "project_title",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "project_title",
          cellStyle: { "white-space": "normal" },
          width: 350,
          // ⬇️ the two keys that make the row expand to fit this cell
          wrapText: true,
          autoHeight: true,

          // (optional) keep text readable
          cellClass: 'ag-cell-wrap-text', // AG’s built-in wrap class
        },
        {
          headerName: "LPI",
          field: "lpi.Title",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "project_title",
          cellStyle: { "white-space": "normal" },
          width: 250,
        },
        // {
        //   headerName: "Project Description",
        //   field: "project_description",
        //   sortable: true,
        //   suppressSizeToFit: true,
        //   filter: true,
        //   tooltipField: "project_description",
        //   cellStyle: { "white-space": "normal" },
        //   width: 350,
        // },
        {
          headerName: "Project Status",
          field: "project_status",
          width: 200,
          sortable: true,
          filter: true,
        },
        {
          headerName: "Project Start",
          field: "project_start",
          width: 140,
          sortable: true,
          filter: false,
        },
        {
          headerName: "Project End",
          field: "project_end",
          width: 130,
          sortable: true,
          filter: false,
        },
        {
          headerName: 'Total Budget',
          colId: 'totalBudgetAllYears',
          valueGetter: params => params.context.vm.totalAllYears_BudgetReq(params.data.budgetRequirements),
          valueFormatter: params => params.context.vm.agCurrencyFormatter(params),
          type: 'numericColumn',
          colId: 'protectedCol1',
          hide: true,
          width: 140,
          sortable: true,
        },

        // --- 2026 Budget ---
        {
          headerName: '2026 Budget',
          colId: 'budget2026',
          valueGetter: params => params.context.vm.totalForYear_BudgetReq(params.data.budgetRequirements, '2026'),
          valueFormatter: params => params.context.vm.agCurrencyFormatter(params),
          type: 'numericColumn',
          colId: 'protectedCol2',
          hide: true,
          width: 140,
          sortable: true,
        },
        // {
        //   headerName: "Total Budget",
        //   field: "totals.totals.net",
        //   width: 200,
        //   sortable: true,
        //   filter: true,
        // },
        // {
        //   headerName: "FY 26 Total",
        //   field: "yr_total",
        //   width: 200,
        //   sortable: true,
        //   filter: true,
        // },
        {
          headerName: "Approval Status",
          field: "approval_status",
          width: 200,
          sortable: true,
          filter: true,
        },
        // {
        //   headerName: "Current Stage",
        //   field: "current_stage",
        //   width: 200,
        //   sortable: true,
        //   filter: true,
        //   cellStyle: { "white-space": "normal" },
        //   suppressSizeToFit: true,
        // },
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
    parseBudgetReq(val) {
      if (!val) return [];
      if (Array.isArray(val)) return val;
      try { const a = JSON.parse(val); return Array.isArray(a) ? a : []; } catch { return []; }
    },

    // ---- sum across all years in the array (treat missing amount as 0)
    totalAllYears_BudgetReq(jsonOrArray) {
      const arr = this.parseBudgetReq(jsonOrArray);
      return arr.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    },

    // ---- sum for a specific year (e.g., 2026)
    totalForYear_BudgetReq(jsonOrArray, year = '2026') {
      const y = String(year);
      const arr = this.parseBudgetReq(jsonOrArray);
      return arr
        .filter(r => String(r.financialYear) === y)
        .reduce((s, r) => s + (Number(r.amount) || 0), 0);
    },

    // ---- currency formatter for ag-Grid
    agCurrencyFormatter(params) {
      const n = Number(params.value || 0);
      return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
  },
  async mounted() {

    this.currentUserEmail = this.$store.state.currentUser.email;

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

      this.approvedUsers = Array.from(set);


    } catch (e) {
      this.extraListAError = String(e);
      this.approvedUsers = [];
    } finally {
      this.extraListALoading = false;
    }

    // set vm ASAP so early renders have it
    this.agContext.vm = this;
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

function getNetTotalForYear(items, yearKey) {
  let revenueTotal = 0;
  let otherTotal = 0;

  items.forEach(item => {
    const value = Number(item[yearKey]) || 0;
    if (String(item.type).toLowerCase() === "revenue") {
      revenueTotal += value;
    } else {
      otherTotal += value;
    }
  });

  return otherTotal - revenueTotal;
}

function calculateNetTotals(items) {
  const years = [...new Set(items.flatMap(o => Object.keys(o).filter(k => k.startsWith('fy'))))];
  const init = Object.fromEntries(years.map(y => [y, 0]));

  const revenueFY = { ...init };
  const otherFY = { ...init };

  items.forEach(item => {
    const isRevenue = String(item.type).toLowerCase() === 'revenue';
    years.forEach(y => {
      const v = Number(item[y]) || 0;
      if (isRevenue) revenueFY[y] += v;
      else otherFY[y] += v;
    });
  });

  const netFY = Object.fromEntries(years.map(y => [y, otherFY[y] - revenueFY[y]]));

  const sum = obj => Object.values(obj).reduce((a, b) => a + b, 0);
  const totals = {
    revenue: sum(revenueFY),
    other: sum(otherFY),
    net: sum(netFY),
  };

  return { perYear: netFY, revenueFY, otherFY, totals };
}
</script>