<template>
  <b-container fluid class="page-wrap">
    <!-- <b-row class="flex-nowrap">
      <b-col md="12">
        <div class="row">
          <div class="col-md-9 text-left">
            <h3 style="margin-top: 0px; margin-left: 0px">
              <i class="fa-solid fa-layer-group"></i> LAB Project Template List
            </h3>
          </div>
          <div class="col-md-3 text-left"></div>
        </div>
        <hr />

        <b-row>
          <b-col md="8" class="my-1">
            <div class="d-flex align-items-center mb-2">
              <input v-model.trim="searchText" type="search" class="form-control" placeholder="Search lab projects…"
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
            <ag-grid-vue style="width: 100%; height: 700px" class="ag-theme-balham" :columnDefs="columnDefs"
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
            <i class="fa-solid fa-layer-group"></i> QEERI Lab Projects
          </h3>
        </div>
        <div class="col-md-3 text-left"></div>
      </div>
      <hr class="mt-0" />

      <b-row>
        <b-col md="8" class="my-1">
          <div class="d-flex align-items-center mb-2">
            <input v-model.trim="searchText" type="search" class="form-control" placeholder="Search lab projects…"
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

    <b-modal v-model="isReturnModal" title="Return Request" ok-title="Submit" ok-variant="primary" cancel-title="Cancel"
      @ok="onReturnOk">
      <div class="form-group">
        <label class="font-weight-bold">Comments</label>
        <b-form-textarea v-model="returnComments" rows="4"
          placeholder="Enter reason / comments to return to requestor..."></b-form-textarea>
      </div>
    </b-modal>
  </b-container>
</template>

<style>
.ag-theme-balham {
  --ag-font-size: 14px;

  --ag-grid-size: 6px;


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

}

/* Keep the filter/floating top rows (if any) under the header */
.ag-theme-balham .ag-floating-top {
  position: sticky;
  top: calc(var(--grid-sticky-top) + var(--ag-header-height, 32px));
  z-index: 2;
}

/* Nice to have: ensure header text stays readable */




.ag-theme-balham .ag-header {
  background-color: rgb(49, 150, 238) !important;
  border-bottom: 1px solid rgb(49, 150, 238) !important;
}

.ag-theme-balham .ag-header-cell,
.ag-theme-balham .ag-header-group-cell {
  background-color: rgb(49, 150, 238) !important;
  color: #ffffff !important;
  font-weight: 600;
}

/* Header text */
.ag-theme-balham .ag-header-cell-label {
  color: #ffffff !important;
}



.ag-theme-balham .ag-row-even {
  background-color: #eaf4ff !important;
}

.ag-theme-balham .ag-row-odd {
  background-color: #ffffff !important;
}

.ag-theme-balham .ag-row:hover {
  background-color: #d6ebff !important;
}


/* ================================
   AG THEME BALHAM - Remove Green
   ================================ */

/* Tool panel background (Columns / Filters area) */
.ag-theme-balham .ag-tool-panel-wrapper,
.ag-theme-balham .ag-tool-panel,
.ag-theme-balham .ag-side-bar,
.ag-theme-balham .ag-column-panel,
.ag-theme-balham .ag-filters-tool-panel {
  background-color: #eaf4ff !important;
  /* Light Blue */
}

/* Vertical side buttons (Columns / Filters tabs) */
.ag-theme-balham .ag-side-buttons,
.ag-theme-balham .ag-side-button {
  background-color: #eaf4ff !important;
}

/* Selected side button */
.ag-theme-balham .ag-side-button.ag-selected {
  background-color: rgb(49, 150, 238) !important;
}

/* Selected side button text */
.ag-theme-balham .ag-side-button.ag-selected .ag-side-button-label,
.ag-theme-balham .ag-side-button.ag-selected .ag-side-button-button {
  color: #ffffff !important;
}

/* Side button text (normal state) */
.ag-theme-balham .ag-side-button-label {
  color: #000 !important;
}

/* Search box background */
.ag-theme-balham .ag-tool-panel-wrapper input,
.ag-theme-balham .ag-mini-filter,
.ag-theme-balham .ag-text-field-input {
  background-color: #ffffff !important;
}

/* Optional: soften borders */
.ag-theme-balham .ag-tool-panel-wrapper {
  border-left: 1px solid #cfe3ff !important;
}

.ag-theme-balham .ag-side-bar-right,
.ag-theme-balham .ag-side-bar {
  background-color: #eaf4ff !important;
}

/* Wrapper area behind tool panel */
.ag-theme-balham .ag-root-wrapper,
.ag-theme-balham .ag-root-wrapper-body,
.ag-theme-balham .ag-layout-normal,
.ag-theme-balham .ag-body-viewport,
.ag-theme-balham .ag-body-horizontal-scroll-viewport {
  background-color: #ffffff !important;
  /* keep grid area white */
}

/* Tool panel + its inner content */
.ag-theme-balham .ag-tool-panel-wrapper,
.ag-theme-balham .ag-tool-panel-wrapper * {
  background-color: #eaf4ff !important;
  /* force light blue everywhere inside */
}

/* BUT keep inputs white (override the * rule above) */
.ag-theme-balham .ag-tool-panel-wrapper input,
.ag-theme-balham .ag-tool-panel-wrapper .ag-input-wrapper,
.ag-theme-balham .ag-tool-panel-wrapper .ag-mini-filter,
.ag-theme-balham .ag-tool-panel-wrapper .ag-text-field-input {
  background-color: #ffffff !important;
}

.ag-theme-balham .ag-tool-panel-wrapper,
.ag-theme-balham .ag-tool-panel-wrapper * {
  background-color: #eaf4ff !important;
  color: black !important;
}

.ag-theme-balham .ag-side-button.ag-selected .ag-side-button-label,
.ag-theme-balham .ag-side-button.ag-selected .ag-side-button-button {
  color: black !important;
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

import GridViewAction from "./LPViewAction";



import dataAccess from "@/data_access/LPBLL";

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

      // ag-Grid refs
      gridApi: null,
      gridColumnApi: null,

      // must be a stable object; we attach hooks to this
      gridOptions: {},

      // Fields already on row objects / shown in grid
      searchableGridFields: [
        'project_title',
        'wt_description',
        'main_lab',
        'lab',
        'work_type',
        'isSubmit',
        'approval_status',
      ],

      // Extra SharePoint fields to search (not necessarily in grid)
      extraSearchFields: [
        'work_type',
        'priority_level',
        'wt_start_dt',
        'wt_end_dt',
        'client_company',
        'client_contact',
        'client_email',
        'revenue_amt',
        'test_equipment',    // multiline
        'test_area',         // multiline
        'resources_needed',  // multiline
        'collWP',            // multiline
        'colldeliverables',  // multiline
        'eng_requirements',  // multiline
        'est_total_budget',
        'pi_name',
        'data_reporting',    // multiline
        'lab_equipment',     // multiline
      ],

      // NEW: AG context to call parent from action renderer
      agContext: null,

      // NEW: Return modal state
      isReturnModal: false,
      returnComments: "",
      returnRow: null,
    };
  },
  computed: {
    statsData() { },
  },
  created() {
    // Bind external filter callbacks once (bind is essential so `this.searchText` is available)
    this.gridOptions.isExternalFilterPresent = this.externalFilterPresent.bind(this);
    this.gridOptions.doesExternalFilterPass = this.externalFilterPass.bind(this);

    this.agContext = { componentParent: this };
  },
  methods: {
    // NEW: Open return modal from action column
    openReturnModal(row) {
      this.returnRow = row;
      this.returnComments = "";
      this.isReturnModal = true;
    },

    async onReturnOk(bvModalEvt) {
      // stop auto close by default (we will close manually on success)
      bvModalEvt.preventDefault();

      const comments = (this.returnComments || "").trim();
      if (!comments) {
        this.$bvToast && this.$bvToast.toast("Please enter comments before submitting.", {
          title: "Validation",
          variant: "warning",
          solid: true,
        });
        return; // modal stays open
      }

      // Call your existing submit logic
      const ok = await this.submitReturn();

      // If submitReturn succeeded, close modal manually
      if (ok !== false) {
        this.isReturnModal = false;
      }
    },

    // NEW: Submit return -> update SP + add MailQueue + refresh grid + toast
    async submitReturn() {
      if (!this.returnRow) return;

    

      try {
        const itemId = this.returnRow.ID; // <-- ensure your row has ID (SharePoint item ID)

        // 1) Update Lab Project item status as Returned (adjust column names to your list)
        await dataAccess.updateLPReturn(itemId, {
          approval_status: "Returned",     // <-- use your actual status column
          return_comments: comments,       // <-- create a new column or reuse existing
          // current_approver: this.returnRow.Author?.Email or requestor etc (optional)
        });

        // 2) Add MailQueue item
        await dataAccess.createMailQueue({
          Title: "Lab Project Returned",
          To: this.returnRow.Author.EMail,
          Subject: `Lab Project Returned: ${this.returnRow.project_title}`,
          BodyHtml: `
        <p>Dear ${this.returnRow.requestor_name || "Requestor"},</p>
        <p>Your lab project <b>${this.returnRow.project_title}</b> has been returned with the following comments:</p>
        <p><i>${comments}</i></p>
        <p>Please login to the system to update and resubmit.</p>
        <p>Thank you.</p>
      `,
          Category: "Lab Project Update",
          RelatedList: "LabProject",
          RelatedId: itemId,

        });

        // 3) Refresh grid
        await this.loadData();

        // Success message
        this.$bvToast && this.$bvToast.toast("Request returned to requestor successfully.", {
          title: "Success",
          variant: "success",
          solid: true,
        });

        // reset
        this.returnRow = null;
        this.returnComments = "";
        this.isReturnModal = false;
      } catch (err) {
        console.error(err);
        this.$bvToast && this.$bvToast.toast("Failed to return request. Please try again.", {
          title: "Error",
          variant: "danger",
          solid: true,
        });
        // keep modal open to allow retry
        throw err;
      }
    },
    loadData() {
      dataAccess.getAllLPList().then((data) => {
        var newArr = _.map(data, function (element) {
          return _.extend({}, element, {
            thematic_area: JSON.parse(element.thematic_area),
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
          width: 140,
          cellRendererFramework: "GridViewAction",
        },
        {
          headerName: "Project Title",
          field: "project_title",
          sortable: true,
          suppressSizeToFit: true,
          filter: true,
          tooltipField: "project_title",
          cellStyle: { "white-space": "normal" },
          width: 550,
        },
        // {
        //   headerName: "Description",
        //   field: "wt_description",
        //   sortable: true,
        //   suppressSizeToFit: true,
        //   filter: true,
        //   tooltipField: "wt_description",
        //   cellStyle: { "white-space": "normal" },
        //   width: 350,
        // },
        {
          headerName: "QEERI MAIN LAB",
          field: "main_lab",
          width: 200,
          sortable: true,
          filter: true,
        },
        {
          headerName: "QEERI LAB",
          field: "lab",
          width: 200,
          sortable: true,
          filter: true,
        },
        {
          headerName: "Client Name",
          field: "client_company",
          width: 200,
          sortable: true,
          filter: true,
        },
        // {
        //   headerName: "Thematic Area",
        //   field: "thematic",
        //   width: 200,
        //   sortable: true,
        //   filter: true,
        // },
        {
          headerName: "Project Work Type",
          field: "work_type",
          width: 200,
          sortable: true,
          filter: true,
        },
        // {
        //   headerName: "Submission Status",
        //   field: "isSubmit",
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
        //   headerName: "Updated Timestamp",
        //   field: "Modified",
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
    onGridReady(params) {
      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;

      // Defensive re-bind (in case gridOptions was replaced upstream)
      this.gridOptions.isExternalFilterPresent = this.externalFilterPresent.bind(this);
      this.gridOptions.doesExternalFilterPass = this.externalFilterPass.bind(this);

      // First evaluation
      this.gridApi.onFilterChanged();
    },

    // Debounce keystrokes and trigger external filter evaluation
    onSearchChange() {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = setTimeout(() => {
        if (!this.gridApi) return;

        // IMPORTANT: do NOT set quick filter here. If you do, and the term
        // is only in extra fields, quick filter may hide all rows before
        // external filter runs.
        // this.gridApi.setQuickFilter('');  // leave disabled
        this.gridApi.onFilterChanged();     // calls our external filter
      }, 160);
    },

    /* ========= External filter required by ag-Grid ========= */

    externalFilterPresent() {
      return !!(this.searchText && this.searchText.trim());
    },

    externalFilterPass(node) {
      return this.rowMatchesSearch(node.data, this.searchText);
    },

    /* ========= Matching logic ========= */

    rowMatchesSearch(row, termRaw) {
      if (!row) return false;
      const q = (termRaw || '').trim().toLowerCase();
      if (!q) return true;

      const tokens = q.split(/\s+/).filter(Boolean);
      if (!tokens.length) return true;

      const hay = this.buildSearchHaystack(row);
      // AND logic (every token must be present). Switch to .some for OR.
      return tokens.every(t => hay.includes(t));
    },

    buildSearchHaystack(row) {
      const parts = [];

      // A) grid fields
      this.searchableGridFields.forEach(path => {
        const v = this.getByPath(row, path);
        const s = this.stringifyForSearch(v);
        if (s) parts.push(s);
      });

      // B) extra SP fields (strings, numbers, rich text, JSON)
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

    /* ========= Helpers ========= */

    // Safe nested getter: getByPath(obj, 'a.b') -> obj?.a?.b
    getByPath(obj, path) {
      if (!obj || !path) return undefined;
      return String(path).split('.').reduce((acc, k) => (acc ? acc[k] : undefined), obj);
    },

    // Strip HTML/newlines/entities from SharePoint rich text
    stripHtml(s) {
      try {
        return String(s)
          .replace(/<[^>]*>/g, ' ')
          .replace(/&nbsp;/gi, ' ')
          .replace(/&amp;/gi, '&')
          .replace(/&quot;/gi, '"')
          .replace(/&#39;/gi, "'")
          .replace(/\s+/g, ' ')
          .trim();
      } catch {
        return String(s || '');
      }
    },

    unescapeEntities(s) {
      return String(s || '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/&#34;/gi, '"')
        .replace(/&#38;/gi, '&');
    },

    // 2) Try very hard to parse JSON, including double-encoded and loosely formatted
    parseMaybeJSON(s) {
      if (s == null) return null;
      let t = this.unescapeEntities(String(s)).trim();

      // quick heuristic: looks like JSON even without leading {/[ ?
      const looksJsonish = /[{[\]}]/.test(t) || /"\s*:/.test(t);
      const tryParse = txt => { try { return JSON.parse(txt); } catch { return null; } };

      // attempt 1: direct
      let v = tryParse(t);

      // attempt 2: strip wrapping quotes if present
      if (v == null && ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")))) {
        v = tryParse(t.slice(1, -1));
      }

      // attempt 3: if still null but looks JSON-ish, try anyway
      if (v == null && looksJsonish) {
        v = tryParse(t);
      }

      // attempt 4: double-encoded (parsed value is a JSON string)
      if (typeof v === 'string') {
        const v2 = tryParse(v);
        if (v2 != null) v = v2;
      }

      return v;
    },

    // 3) Strip HTML tags/newlines (kept from earlier)
    stripHtml(s) {
      try {
        return String(s)
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      } catch { return String(s || ''); }
    },


    // Convert value of any shape into a searchable string
    stringifyForSearch(v) {
      if (v == null) return '';

      // arrays
      if (Array.isArray(v)) return v.map(x => this.stringifyForSearch(x)).join(' ');

      // objects (people pickers + shallow primitives)
      if (typeof v === 'object') {
        const out = [];
        const push = x => { if (x != null && x !== '') out.push(String(x)); };

        // SharePoint people picker shapes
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
        // shallow primitives in the object
        Object.keys(v).forEach(k => {
          const val = v[k];
          if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') push(val);
        });

        return this.stripHtml(this.unescapeEntities(out.join(' ')));
      }

      // strings — try JSON parse first, then treat as rich text
      if (typeof v === 'string') {
        const raw = v.trim();

        // parse JSON if possible (even if not starting with {/[)
        const parsed = this.parseMaybeJSON(raw);
        if (parsed != null && typeof parsed !== 'string') {
          return this.stringifyForSearch(parsed); // recurse into object/array
        }

        // not JSON → plain/rich text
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
</script>