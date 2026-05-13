<template>
    <div class="page-wrap">
        <!-- Header -->
        <b-row class="mb-3 align-items-center">
            <b-col>
                <h3 class="mb-0">Grant – View</h3>
            </b-col>
            <b-col cols="auto" class="ml-auto d-flex">
                <b-button variant="outline-secondary" class="mr-2" @click="$router && $router.back()">
                    <i class="fas fa-arrow-left mr-1"></i> Back
                </b-button>
                <b-button variant="outline-primary" @click="printPage">
                    <i class="fas fa-print mr-1"></i> Print
                </b-button>
            </b-col>
        </b-row>

        <b-alert show variant="danger" v-if="error" class="mb-3">{{ error }}</b-alert>
        <b-skeleton-wrapper :loading="loading">
            <template #loading>
                <b-skeleton width="45%" height="24px" class="mb-3"></b-skeleton>
                <b-skeleton-img card-img="top" aspect="32:9" class="mb-3"></b-skeleton-img>
                <b-skeleton width="100%" height="300px"></b-skeleton>
            </template>

            <!-- PROJECT INFORMATION -->
            <b-card no-body class="mb-4 shadow-sm rounded-2xl">
                <b-card-header class="section-header bg-secondary text-white">
                    <i class="fas fa-file-signature mr-2"></i> Project Information
                </b-card-header>
                <b-card-body>

                    <b-row>
                        <b-col md="6">
                            <kv label="Funding Agency" :val="item.FundingAgency" />
                        </b-col>
                        <b-col md="6">
                            <kv label="Call Name" :val="item.CallName" />
                        </b-col>
                    </b-row>
                    <b-row>
                        <b-col md="6">
                            <kv label="Project Name" :val="item.ProjectName" />
                        </b-col>
                        <b-col md="6">
                            <kv label="Project Code" :val="item.ProjectCode" />
                        </b-col>
                    </b-row>

                    <b-row>
                        <b-col md="2">
                            <kv label="Start Date" :val="fmtDate(item.StartDate)" />
                        </b-col>
                        <b-col md="2">
                            <kv label="End Date" :val="fmtDate(item.EndDate)" />
                        </b-col>
                        <b-col md="2">
                            <kv label="Number of Years" :val="yearsFromItem" />
                        </b-col>
                    </b-row>

                    <b-row>
                        <b-col md="12">
                            <kv label="Abstract" :val="item.Abstract" multiline />
                        </b-col>
                    </b-row>
                </b-card-body>
            </b-card>

            <!-- BUDGET -->
            <b-card no-body class="mb-4 shadow-sm rounded-2xl">
                <b-card-header class="section-header bg-success text-white">
                    <i class="fas fa-coins mr-2"></i> Budget
                </b-card-header>
                <b-card-body>
                    <b-table-simple bordered small responsive class="budget-year-table">
                        <b-thead head-variant="dark">
                            <b-tr>
                                <b-th style="min-width:140px">Category</b-th>
                                <b-th v-for="(y, i) in yearLabels" :key="'h-' + i" class="text-center">{{ y }}</b-th>
                                <b-th class="text-right">Row Total</b-th>
                            </b-tr>
                        </b-thead>
                        <b-tbody>
                            <b-tr v-for="r in budgetRows" :key="r.key">
                                <b-td><strong>{{ r.label }}</strong></b-td>
                                <b-td v-for="(y, i) in yearLabels" :key="r.key + '-' + i" class="text-right">
                                    {{ q(r.values[i]) }}
                                </b-td>
                                <b-td class="text-right font-weight-bold">{{ q(r.total) }}</b-td>
                            </b-tr>
                        </b-tbody>
                        <b-tfoot>
                            <b-tr class="bg-light">
                                <b-th>Column Total</b-th>
                                <b-th v-for="(t, i) in colTotals" :key="'f-' + i" class="text-right">{{ q(t) }}</b-th>
                                <b-th class="text-right">{{ q(grandTotal) }}</b-th>
                            </b-tr>
                        </b-tfoot>
                    </b-table-simple>

                    <!-- Nice compact summary -->
                    <b-progress :max="grandTotal || 1" height="14px" class="rounded-pill mt-3 mb-2">
                        <b-progress-bar v-for="s in categorySummaries" :key="s.key" :value="s.value"
                            :variant="s.variant">
                            <span v-if="s.percent >= 12">{{ s.label }} {{ s.percent.toFixed(0) }}%</span>
                        </b-progress-bar>
                    </b-progress>
                    <div class="d-flex flex-wrap align-items-center budget-summary">
                        <div v-for="s in categorySummaries" :key="s.key" class="mr-4 mb-2">
                            <span class="legend-dot" :class="'bg-' + s.variant"></span>
                            <strong>{{ s.label }}:</strong> {{ q(s.value) }}
                        </div>
                        <div class="ml-auto mb-2">
                            <b-badge variant="dark" class="p-2">
                                <i class="fas fa-sigma mr-1"></i> Grand Total: {{ q(grandTotal) }}
                            </b-badge>
                        </div>
                    </div>
                </b-card-body>
            </b-card>

            <!-- TEAM -->
            <b-card no-body class="mb-4 shadow-sm rounded-2xl">
                <b-card-header class="section-header bg-primary text-white">
                    <i class="fas fa-users mr-2"></i> Team
                </b-card-header>
                <b-card-body>
                    <b-row>
                        <b-col md="6">
                            <kv label="LPI Name" v-if="item.lpi_details" :val="resolveLPI(item.lpi_details).Title" />
                        </b-col>
                        <b-col md="6">
                            <kv label="LPI Institution" :val="item.LPIInstitution" />
                        </b-col>
                    </b-row>

                    <h6 class="mt-3 text-primary">Principal Investigators (PI)</h6>
                    <b-alert show variant="light" v-if="!pis.length">No PIs.</b-alert>
                    <b-table :items="pis" :fields="piFields" small bordered head-variant="dark" v-else>
                        <template #cell(personId)="r">{{ r.item.personId.Title }}</template>
                    </b-table>

                    <h6 class="mt-4 text-success">Postdocs / Students / RAs / Engineers</h6>
                    <b-alert show variant="light" v-if="!members.length">No team members.</b-alert>
                    <b-table :items="members" :fields="memberFields" small bordered head-variant="dark" v-else>
                        <template #cell(personId)="r">{{ r.item.personId.Title }}</template>
                    </b-table>
                </b-card-body>
            </b-card>

            <!-- ASSOCIATIONS -->
            <b-card no-body class="mb-4 shadow-sm rounded-2xl">
                <b-card-header class="section-header bg-info text-white">
                    <i class="fas fa-link mr-2"></i> Associations
                </b-card-header>
                <b-card-body v-if="item.link_project">
                    <div v-if="item.link_project !== 'null'">
                     <kv label="QEERI Project" :val="resolveLPI(item.link_project).Title" />

                    </div>

                </b-card-body>
            </b-card>

            <!-- Team Members (view-only) -->
            <b-card header="Team Members" class="mb-4">
                <b-table small responsive :items="teamMembersView" :fields="teamViewFields" show-empty
                    empty-text="No team members added." class="tm-view-table tm-head--slate">
                    <!-- User cell -->
                    <template #cell(user)="row">
                        <div>
                            <div class="font-weight-600">{{ row.item.user.Title || '—' }}</div>
                        </div>
                    </template>

                    <!-- Allocation % -->
                    <template #cell(allocation)="row">
                        {{ formatPct(row.item.allocation) }}
                    </template>

                    <!-- Header top with total allocation -->
                    <template #thead-top>
                        <tr>
                            <th :colspan="teamViewFields.length" class="text-right pr-3">
                                <small>
                                    Total allocation: <b>{{ formatPct(totalAllocation) }}</b>
                                </small>
                            </th>
                        </tr>
                    </template>
                </b-table>
            </b-card>


            <!-- IN-KIND -->
            <b-card no-body class="mb-4 shadow-sm rounded-2xl">
                <b-card-header class="section-header bg-warning text-dark">
                    <i class="fas fa-hand-holding-heart mr-2"></i> In-Kind Contribution (Cost-Sharing)
                </b-card-header>
                <b-card-body>
                    <h6 class="text-warning">A. General Information</h6>
                    <kv label="Required by Sponsor?" :val="inKind.requiredBySponsor || '—'" />

                    <h6 class="mt-3 text-warning">B. Contribution Details</h6>
                    <b-alert show variant="light" v-if="!inKind.contributions || !inKind.contributions.length">No
                        in-kind
                        contributions.</b-alert>
                    <b-table v-else :items="inKind.contributions" :fields="inKindFields" small bordered
                        head-variant="dark">
                        <template #cell(value)="r">{{ q(r.item.value, r.item.currency || 'QAR') }}</template>
                    </b-table>

                    <h6 class="mt-3 text-warning">C. Calculation Reference</h6>
                    <b-row>
                        <b-col md="6">
                            <kv label="Equipment Rate Source"
                                :val="inKind.calcRef && (inKind.calcRef.equipmentRateSource === 'Other' ? ('Other – ' + (inKind.calcRef.equipmentRateOther || '')) : inKind.calcRef.equipmentRateSource)" />
                        </b-col>
                        <b-col md="6">
                            <kv label="Personnel Cost Basis"
                                :val="inKind.calcRef && (inKind.calcRef.personnelCostBasis === 'Other' ? ('Other – ' + (inKind.calcRef.personnelOther || '')) : inKind.calcRef.personnelCostBasis)" />
                        </b-col>
                    </b-row>

                    <h6 class="mt-3 text-warning">D. Declaration</h6>
                    <kv label="Accepted" :val="inKind.declarationAccepted ? 'Yes' : 'No'" />
                </b-card-body>
            </b-card>
        </b-skeleton-wrapper>
    </div>
</template>

<script>

import dataAccess from "@/data_access/GABLL";
// Vue 2.6 + BootstrapVue
export default {
    name: 'GrantView',
    props: {
        // pass either grantId (loads from SP) or whole item
        grantId: [Number, String],
        grant: Object,
        // optional resolver map or function for person IDs -> names
        peopleById: { type: Object, default: () => ({}) },
        form: { type: Object, default: {} },               // SharePoint item
        resolvePersonFn: Function
    },
    data() {
        return {
            requestId: 0,
            loading: false,
            error: null,
            item: null,
            teamViewFields: [
                { key: 'user', label: 'User', thStyle: { width: '55%' }, tdClass: 'align-middle' },
                { key: 'role', label: 'Role', thStyle: { width: '25%' }, tdClass: 'align-middle' },
                { key: 'allocation', label: 'Allocation (%)', thStyle: { width: '20%' }, tdClass: 'text-right align-middle' },
            ],
            expandedProjectTitle: null // resolved project title (from lookup or fetch)
        }
    },
    computed: {
        teamMembersView() {
            const src =
                (this.form && this.form.teamMembers) ??
                (this.grant && this.grant.teamMembers) ??
                (this.record && this.record.teamMembers) ??
                null;

            const arr = this.parseTeamMembers(src);
            // normalize shape (userName/userEmail/role/allocation)
            return arr.map(x => ({
                user: x.user || '',
                role: x.role || x.Role || '',
                allocation: Number(x.allocation != null ? x.allocation : x.Allocation || 0)
            }));
        },

        totalAllocation() {
            return (this.teamMembersView || [])
                .reduce((sum, r) => sum + (Number(r.allocation) || 0), 0);
        },
        // ---- BASIC FIELDS ----
        yearsFromItem() {
            if (this.item && this.item.Years) return this.item.Years
            // fallback compute from dates
            const s = this.item && this.item.StartDate ? new Date(this.item.StartDate) : null
            const e = this.item && this.item.EndDate ? new Date(this.item.EndDate) : null
            if (s && e && !isNaN(s) && !isNaN(e) && e >= s) {
                return Math.max(1, Math.ceil((e - s) / (365.25 * 24 * 3600 * 1000)))
            }
            return '—'
        },

        // ---- YEAR LABELS ----
        yearLabels() {
            // Prefer normalized rows
            const rows = this.budgetNormRows
            if (rows.length) return rows.map(r => String(r.year))

            // Else compute from dates
            const s = this.item && this.item.StartDate ? new Date(this.item.StartDate) : null
            const e = this.item && this.item.EndDate ? new Date(this.item.EndDate) : null
            if (s && e && !isNaN(s) && !isNaN(e) && e >= s) {
                const out = []
                for (let y = s.getFullYear(); y <= e.getFullYear(); y++) out.push(String(y))
                return out
            }
            // Else fallback to Years count
            const n = Number(this.item && this.item.Years) || 1
            const base = (s && !isNaN(s)) ? s.getFullYear() : new Date().getFullYear()
            return Array.from({ length: Math.max(1, n) }, (_, i) => String(base + i))
        },

        // ---- BUDGET DATA (normalize) ----
        budgetArrays() {
            // parse BudgetByYearJson if present (backward compat)
            try {
                const raw = JSON.parse(this.item.budgetByYear)
                if (raw && typeof raw === 'object') {
                    const mk = k => Array.from({ length: this.yearLabels.length }, (_, i) => Number((raw[k] || [])[i] || 0))
                    return {
                        personnel: mk('personnel'),
                        consumables: mk('consumables'),
                        equipment: mk('equipment'),
                        travel: mk('travel')
                    }
                }
            } catch (_) { }
            // else derive from normalized rows if available
            const rows = this.budgetNormRows
            if (rows.length) {
                const idx = new Map(rows.map((r, i) => [String(r.year), i]))
                const mk = k => this.yearLabels.map(y => Number(rows[idx.get(String(y))]?.[k] || 0))
                return {
                    personnel: mk('personnel'),
                    consumables: mk('consumables'),
                    equipment: mk('equipment'),
                    travel: mk('travel')
                }
            }
            // default
            const zeros = Array(this.yearLabels.length).fill(0)
            return { personnel: zeros.slice(), consumables: zeros.slice(), equipment: zeros.slice(), travel: zeros.slice() }
        },

        budgetNormRows() {
            try {
                const raw = this.item && this.item.BudgetByYearNormalizedJson ? JSON.parse(this.item.BudgetByYearNormalizedJson) : []
                if (Array.isArray(raw)) return raw
            } catch (_) { }
            return []
        },

        // rows for table
        budgetRows() {
            const map = [
                { key: 'personnel', label: 'Personnel' },
                { key: 'consumables', label: 'Consumables' },
                { key: 'equipment', label: 'Equipment' },
                { key: 'travel', label: 'Travel' }
            ]
            return map.map(m => {
                const values = this.budgetArrays[m.key] || []
                return { ...m, values, total: values.reduce((a, v) => a + Number(v || 0), 0) }
            })
        },

        colTotals() {
            const n = this.yearLabels.length
            const tot = Array(n).fill(0)
            this.budgetRows.forEach(r => r.values.forEach((v, i) => { tot[i] += Number(v || 0) }))
            return tot
        },
        grandTotal() { return this.colTotals.reduce((a, v) => a + v, 0) },

        categorySummaries() {
            const meta = {
                personnel: { label: 'Personnel', variant: 'primary' },
                consumables: { label: 'Consumables', variant: 'info' },
                equipment: { label: 'Equipment', variant: 'warning' },
                travel: { label: 'Travel', variant: 'success' }
            }
            return Object.keys(meta).map(k => {
                const value = (this.budgetArrays[k] || []).reduce((a, v) => a + Number(v || 0), 0)
                const percent = this.grandTotal ? (value / this.grandTotal) * 100 : 0
                return { key: k, value, percent, ...meta[k] }
            })
        },

        // ---- TEAM ----
        pis() {
            try {
                const arr = this.item && this.item.PIsJson ? JSON.parse(this.item.PIsJson) : []
                return Array.isArray(arr) ? arr : []
            } catch (_) { return [] }
        },
        members() {
            try {
                const arr = this.item && this.item.MembersJson ? JSON.parse(this.item.MembersJson) : []
                return Array.isArray(arr) ? arr : []
            } catch (_) { return [] }
        },
        piFields() {
            return [
                { key: 'personId', label: 'Name' },
                { key: 'institution', label: 'Institution' }
            ]
        },
        memberFields() {
            return [
                { key: 'type', label: 'Type' },
                { key: 'personId', label: 'Name' },
                { key: 'institution', label: 'Institution' }
            ]
        },

        // ---- IN-KIND ----
        inKind() {
            try {
                return this.item && this.item.InKindJson ? JSON.parse(this.item.InKindJson) : { contributions: [], calcRef: {} }
            } catch (_) { return { contributions: [], calcRef: {} } }
        },
        inKindFields() {
            return [
                { key: 'type', label: 'Type' },
                { key: 'description', label: 'Description' },
                { key: 'currency', label: 'Curr.' },
                { key: 'value', label: 'Value' },
                { key: 'duration', label: 'Duration/Frequency' },
                { key: 'projectYears', label: 'Year(s)' },
                { key: 'source', label: 'Source' },
                { key: 'mandatory', label: 'Mand./Vol.' }
            ]
        },

        // ---- ASSOCIATIONS ----
        assocProjectTitle() {
            // Prefer expanded lookup if present; else resolved title we fetched; else fallback
            return (this.item && this.item.QEERIProject && (this.item.QEERIProject.Title || this.item.QEERIProject.Title0))
                || this.expandedProjectTitle
                || (this.item && this.item.QEERIProjectTitle) // if you store it
                || `ID ${this.item && this.item.QEERIProjectId || '—'}`
        }
    },

    async mounted() {
        try {


            await this.fetchGrantById(this.grantId)


        } catch (e) {
            this.error = e.message || String(e)
        } finally {
            this.loading = false
        }
    },

    methods: {
        parseTeamMembers(val) {
            if (!val) return [];
            if (Array.isArray(val)) return val;
            if (typeof val === 'string') {
                try { const v = JSON.parse(val); return Array.isArray(v) ? v : []; }
                catch { return []; }
            }
            return [];
        },
        formatPct(n) {
            const v = Number(n || 0);
            return `${v.toFixed(2)}%`;
        },
        async fetchGrantById(id) {


            this.requestId = parseInt(this.$route.params.id);



            this.loading = true

            var resp = await dataAccess.getGrantByID(this.requestId)

            console.log(resp)
            this.item = resp[0]

            if (resp[0].teamMembers) {

                this.form.teamMembers = JSON.parse(resp[0].teamMembers);
            }
        },
        async fetchProjectTitle(projectId) {

        },

        fmtDate(val) {
            if (!val) return '—'
            const d = val instanceof Date ? val : new Date(val)
            if (isNaN(d)) return '—'
            return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
        },
        q(val, currency = 'QAR') {
            const n = Number(val || 0)
            return new Intl.NumberFormat('en-QA', { style: 'currency', currency, minimumFractionDigits: 2 }).format(n)
        },
        resolvePerson(id) {
            if (this.resolvePersonFn) return this.resolvePersonFn(id)
            const name = this.peopleById && this.peopleById[id]
            return name || (id ? `ID ${id}` : '—')
        },
        resolveLPI(id) {

            return JSON.parse(id)
        },
        printPage() {
            window.print()
        }
    },

    components: {
        // simple key/value viewer
        kv: {
            functional: true,
            props: { label: String, val: [String, Number, Boolean], multiline: Boolean },
            render(h, { props }) {
                return h('div', { class: 'kv' }, [
                    h('div', { class: 'kv-label' }, props.label),
                    props.multiline
                        ? h('div', { class: 'kv-value kv-box' }, String(props.val || '—'))
                        : h('div', { class: 'kv-value' }, String(props.val || '—'))
                ])
            }
        }
    }
}
</script>

<style scoped>
/* Nice header colors (pick one class on the table) */
.tm-head--slate ::v-deep thead>tr>th {
    background: #334155;
    color: #e5e7eb;
}

.tm-head--indigo ::v-deep thead>tr>th {
    background: #4f46e5;
    color: #fff;
}

.tm-head--teal ::v-deep thead>tr>th {
    background: #0d9488;
    color: #fff;
}

.tm-head--gold ::v-deep thead>tr>th {
    background: #b45309;
    color: #fff;
}

/* Keep header borders subtle */
::v-deep thead>tr>th {
    border-color: rgba(0, 0, 0, .1);
}

/* Vertical align middle rows */
.tm-view-table .table td,
.tm-view-table .table th {
    vertical-align: middle;
}

.page-wrap {
    padding: 0 1rem;
}

/* mobile */
@media (min-width: 768px) {
    .page-wrap {
        padding: 0 1.5rem;
    }
}

/* md */
@media (min-width: 1200px) {
    .page-wrap {
        padding: 0 2.5rem;
    }
}

.kv {
    margin-bottom: .75rem;
}

.kv-label {
    font-size: 0.95rem;
    /* was small → larger */
    font-weight: 600;
    color: #6c757d;
    /* muted */
    margin-bottom: .25rem;
}

.kv-value {
    font-size: 1.05rem;
    /* value slightly larger */
    font-weight: 600;
}

.kv-box {
    background: #f8f9fa;
    border-radius: .25rem;
    padding: .5rem .75rem;
    white-space: pre-wrap;
}

/* xl */
/* Section headers a bit larger and bolder */
.section-header {
    font-weight: 700;
    font-size: 1.05rem;
}

/* Consistent body padding across cards */
.card-body {
    padding: 1rem 1.25rem;
}

@media (min-width: 992px) {
    .card-body {
        padding: 1.25rem 1.5rem;
    }
}

/* Tables: keep cells aligned vertically and compact */
.budget-year-table td,
.budget-year-table th {
    vertical-align: middle;
}

/* Dark heads: ensure white text */
.table thead th {
    color: #fff;
}

.budget-year-table td,
.budget-year-table th {
    vertical-align: middle;
}

.budget-summary .legend-dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 6px;
}

@media print {

    .btn,
    .b-badge,
    .section-header {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }

    .shadow-sm {
        box-shadow: none !important;
    }
}
</style>
