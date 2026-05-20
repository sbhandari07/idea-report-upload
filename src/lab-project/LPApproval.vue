<template>
    <div>
        <b-container fluid>
            <b-overlay :show="show" rounded="sm">
                <b-card v-if="isLoad" border-variant="dark">
                    <b-row class="border-bottom bg-light p-2">
                        <b-col md="11">
                            <h3 style="margin-top: 0px; margin-left: 0px">Approval Form</h3>
                        </b-col>
                        <b-col md="1">
                            <button class="btn btn-secondary ml-2" style="margin-bottom: 5px" @click="$router.go(-1)"
                                title="Back">
                                <i class="fa-solid fa-circle-arrow-left"></i> Back
                            </button>
                        </b-col>
                    </b-row>
                    <hr />

                    <b-alert show variant="danger"
                        v-if="isload && assigned_toId !== $store.state.currentUser.id">Unauthorized Approval Access
                        !!!</b-alert>

                    <div v-if="assigned_toId == $store.state.currentUser.id">
                        <b-row>
                            <b-col md="8">
                                <div>
                                    <LabFormDetails :RequestId="requestId" v-if="isload" />
                                </div>
                            </b-col>

                            <b-col md="4">
                                <b-card bg-variant="default" header="Approval Section" class="text-left"
                                    header-bg-variant="info" no-body header-text-variant="white" style="margin-top: 5px"
                                    v-if="approval_status == 'Pending'">
                                    <b-card-body style="background-color: #d1ecf1">
                                        <div class="form-group">
                                            <label>Comments</label>
                                            <b-form-group>
                                                <b-form-textarea id="textarea" rows="4"
                                                    v-model="voting_comments"></b-form-textarea>
                                            </b-form-group>
                                        </div>

                                        <b-row>
                                            <b-col>
                                                <b-button pill variant="success" @click="submit('Approved')">
                                                    <i class="fa-solid fa-thumbs-up"></i> Approved
                                                </b-button>
                                                <b-button pill variant="danger" style="margin-left: 5px"
                                                    @click="submit('Rejected')">
                                                    <i class="fa-solid fa-thumbs-down"></i> Return
                                                </b-button>
                                            </b-col>
                                        </b-row>
                                    </b-card-body>
                                </b-card>

                                <b-card border-variant="success" header-bg-variant="success" header="Approval Status"
                                    class="text-left" no-body header-text-variant="white"
                                    v-if="approval_status == 'Approved'" style="margin-top: 5px">
                                    <b-card-body style="background-color: #d4edda">
                                        <h2>
                                            Request is approved
                                            <b-badge pill variant="success">
                                                <i class="fa-solid fa-thumbs-up"></i>
                                            </b-badge>
                                        </h2>

                                        <div class="form-group">
                                            <label>Comments</label>
                                            <b-form-group>
                                                <b-form-textarea id="textarea" rows="4" v-model="to_comments"
                                                    :readonly="true"></b-form-textarea>
                                            </b-form-group>
                                        </div>
                                    </b-card-body>
                                </b-card>

                                <b-card border-variant="danger" header-bg-variant="danger" header="Approval Status"
                                    class="text-left" no-body header-text-variant="white"
                                    v-if="approval_status == 'Rejected'" style="margin-top: 5px">
                                    <b-card-body style="background-color: #f8d7da">
                                        <h2>
                                            Request is sent back
                                            <b-badge pill variant="danger">
                                                <i class="fa-solid fa-thumbs-down"></i>
                                            </b-badge>
                                        </h2>

                                        <div class="form-group">
                                            <label>Comments</label>
                                            <b-form-group>
                                                <b-form-textarea id="textarea" rows="4" v-model="to_comments"
                                                    :readonly="true"></b-form-textarea>
                                            </b-form-group>
                                        </div>
                                    </b-card-body>
                                </b-card>

                                <b-card class="approval-card mb-4" style="margin-top:10px">

                                    <!-- Header -->
                                    <div class="approval-header d-flex align-items-center justify-content-between">
                                        <div class="d-flex align-items-center">
                                            <i class="fas fa-comments header-icon mr-2"></i>
                                            <h5 class="mb-0 text-white">Approval Comments</h5>
                                        </div>
                                        <b-badge pill class="counter-badge">{{ totalCount }}</b-badge>
                                    </div>

                                    <!-- Loading -->
                                    <div v-if="loading" class="text-center text-muted py-4">
                                        <b-spinner class="mr-2" small></b-spinner> Loading comments…
                                    </div>

                                    <!-- Error -->
                                    <b-alert v-else-if="error" show variant="danger" class="py-2 mb-0">
                                        {{ error }}
                                    </b-alert>

                                    <!-- Empty -->
                                    <div v-else-if="!sortedComments.length" class="empty-state text-center py-4">
                                        <i class="fas fa-box-open fa-2x mb-2"></i>
                                        <div>No non-pending approval comments yet.</div>
                                    </div>

                                    <!-- List -->
                                    <b-list-group v-else flush class="comment-list">
                                        <b-list-group-item v-for="(row, idx) in visibleComments" :key="row.Id || idx"
                                            class="py-3 comment-item">
                                            <div class="d-flex justify-content-between align-items-start flex-wrap">
                                                <div class="d-flex align-items-center">
                                                    <div class="avatar mr-2">
                                                        <i class="fas fa-user"></i>
                                                    </div>
                                                    <div>
                                                        <div class="font-weight-bold">
                                                            {{ row.assigned_to.Title || 'Unknown user' }}
                                                        </div>
                                                        <div class="text-muted small">
                                                            {{ formatDate(row.approval_date) }}
                                                        </div>
                                                    </div>
                                                </div>

                                                <!-- Status badge with icon and color -->
                                                <span class="status-badge" :class="statusClass(row.approval_status)"
                                                    v-html="statusIcon(row.approval_status) + ' ' + escapeHtml(statusText(row.approval_status))" />
                                            </div>

                                            <div class="mt-2" v-if="row.comments">
                                                {{ row.comments }}
                                            </div>
                                            <div class="mt-2 text-muted" v-else><em>No comment text</em></div>
                                        </b-list-group-item>
                                    </b-list-group>

                                    <!-- Controls -->
                                    <div v-if="sortedComments.length" class="mt-3 text-center">
                                        <b-button v-if="visibleCount < sortedComments.length" variant="outline-primary"
                                            class="mx-1" @click="loadMore">
                                            View more ({{ Math.max(sortedComments.length - visibleCount, 0) }} more)
                                        </b-button>

                                        <b-button v-if="visibleCount > STEP" variant="outline-secondary" class="mx-1"
                                            @click="collapse">
                                            View less
                                        </b-button>
                                    </div>

                                </b-card>
                            </b-col>
                        </b-row>
                    </div>


                </b-card>

                <!-- Scroll to Top Button -->
                <button v-show="showScrollTop" @click="scrollToTop" class="scroll-to-top" aria-label="Scroll to top">
                    <i class="fas fa-arrow-up"></i>
                </button>

                <template #overlay>
                    <div class="text-center">
                        <b-icon icon="stopwatch" font-scale="3" animation="cylon"></b-icon>
                        <p id="cancel-label">Please wait...</p>
                    </div>
                </template>
            </b-overlay>
        </b-container>
    </div>
</template>

<style>
textarea.form-control.is-invalid {
    border: 1.3px solid red !important;
}

.form-control {
    display: block;
    width: 100%;
    padding: 0.375rem 0.75rem;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    color: #495057;
    background-color: #fff;
    background-clip: padding-box;
    border: 1.3px solid black !important;
    border-radius: 0.25rem;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.col {
    position: relative;
    width: 100%;
    padding-right: 0px !important;
    padding-left: 0px !important;
}

.col-md-3 {
    position: relative;
    width: 100%;
    padding-right: 15px !important;
    padding-left: 0px !important;
}

.col-md-4 {
    position: relative;
    width: 100%;
    padding-right: 15px !important;
    padding-left: 0px !important;
}

.row {
    display: flex;
    flex-wrap: wrap;
    margin-right: 0px !important;
    margin-left: 0px !important;
}

.bg-light {
    background-color: #dbd8d7 !important;
    box-shadow: 0 1px 5px;
}

.scroll-to-top {
    position: fixed;
    bottom: 20px;
    right: 95px;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    color: white;
    border: none;
    width: 65px;
    height: 65px;
    border-radius: 50%;
    font-size: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
    transition: transform 0.2s ease, background 0.3s ease;
}

.scroll-to-top:hover {
    transform: scale(1.1);
    background: linear-gradient(135deg, #00f2fe, #4facfe);
}

/* Header */
.approval-card {
    overflow: hidden;
    border: none;
    box-shadow: 0 6px 20px rgba(0, 0, 0, .06);
}

.approval-header {
    background: linear-gradient(135deg, #4f46e5, #0ea5e9);
    padding: 14px 16px;
    margin: -1rem -1rem 1rem -1rem;
    /* stretch to card edges */
}

.header-icon {
    color: #ffffff;
    opacity: 0.95;
    font-size: 1.1rem;
}

.counter-badge {
    background: #22c55e !important;
    /* green */
    color: #fff;
    font-weight: 700;
    font-size: 0.9rem;
    padding: 6px 10px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, .15);
}

/* List styling */
.comment-list .comment-item {
    border-left: 4px solid transparent;
    transition: background-color .15s ease, border-color .15s ease;
}

.comment-list .comment-item:hover {
    background: #f8fafc;
    /* subtle hover */
    border-left-color: #0ea5e9;
}

/* Avatar circle */
.avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #e2e8f0;
    color: #475569;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Status badges */
.status-badge {
    padding: 6px 10px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.85rem;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
}

.status-badge i {
    margin-right: 6px;
}

/* Colors */
.status-badge.approved {
    background: #ecfdf5;
    color: #047857;
    border: 1px solid #a7f3d0;
}

.status-badge.rejected {
    background: #fef2f2;
    color: #b91c1c;
    border: 1px solid #fecaca;
}

.status-badge.sentback {
    background: #fff7ed;
    color: #b45309;
    border: 1px solid #fed7aa;
}

.status-badge.info {
    background: #eef2ff;
    color: #3730a3;
    border: 1px solid #c7d2fe;
}

/* Empty state */
.empty-state {
    color: #64748b;
}
</style>
<script>
import LabFormDetails from "./LabFormDetails";
import dataAccessPI from "@/data_access/PIBLL";

import dataAccess from "@/data_access/LPBLL";

import emailNotification from "@/email_notification/emailservice";

// maximum file size allowed (in bytes)
const MAX_FILE_SIZE = 5242880;
const MAX_FILE_SIZE_TITLE = "5MB";

export default {
    components: {
        LabFormDetails,
    },
    props: {

        // initial number to show (default 5)
        initialCount: { type: Number, default: 5 }
    },
    data() {
        return {
            show: false,
            voting_comments: "",
            voting_result: "",
            isLoad: true,
            requestId: 0,
            form: {},
            collModel: [],
            formlog: [],
            attachments: [],
            isDataLoaded: false,
            requestor_email: "",
            comments: "",
            requestFCId: 0,
            FDattachments: [],
            review_status: "",
            approvaltask: "",
            hsse_status: "",
            techops_status: "",
            hsse_comments: "",
            to_comments: "",
            requestFCId: 0,
            FDattachments: [],
            approval_status: "",

            requestor_name: "",
            requestor_email: "",
            title: "",

            taskId: 0,
            isload: false,
            wf_id: 0,
            wf_task_id: 0,

            wf_list: [],

            srd_list: [],

            lpi: null,

            user_options: [],

            initiative_name: "",

            center: "",

            showScrollTop: false,
            loading: false,
            error: "",
            rows: [],
            visibleCount: this.initialCount,
            STEP: 5,

            assigned_toId: 0,

            lab: "",
        };
    },
    async mounted() {

        this.loading = true;
        this.error = "";
        this.rows = [];
        this.visibleCount = this.initialCount;

        this.taskId = parseInt(this.$route.params.id);

        this.wf_list = await dataAccessPI.getWFList();


        const taskDetails = await dataAccess.getTaskByTaskID(this.taskId);

        this.assigned_toId = parseInt(taskDetails[0].assigned_toId)

        console.log(taskDetails);


        this.requestId = parseInt(taskDetails[0].project_req_id);



        try {

            this.rows = await dataAccess.getAllTaskByLPRequest(this.requestId);

            console.log(this.rows)

        } catch (e) {
            this.error = e.message || "Failed to load comments.";
        } finally {
            this.loading = false;
        }

        this.approval_status = taskDetails[0].approval_status;

        this.to_comments = taskDetails[0].comments;

        this.isload = true;

        loadBudgetData(this);

        window.addEventListener("scroll", this.handleScroll);

        this.show = false;
    },
    beforeDestroy() {
        window.removeEventListener("scroll", this.handleScroll);
    },
    computed: {
        // sort newest first (approval_date desc; fallback to Modified/Created if needed)
        // sort newest first but skip Pending
        sortedComments() {
            return [...this.rows]
                // filter out "Pending"
                .filter(r => (r.approval_status || "").toLowerCase() !== "pending")
                // sort by Modified date only, newest first
                .sort((a, b) => {
                    const da = new Date(a.Modified || 0).getTime();
                    const db = new Date(b.Modified || 0).getTime();
                    return db - da;
                });
        },
        visibleComments() {
            return this.sortedComments.slice(0, this.visibleCount);
        },
        totalCount() {
            return this.sortedComments.length;
        }
    },
    watch: {

    },
    methods: {
        handleScroll() {
            this.showScrollTop = window.scrollY > 300; // Show after 300px
        },
        scrollToTop() {
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        async submit(status) {
            this.show = true;


            var assign_to;
            var assign_name;
            var assign_email;

            if (status == "Approved") {


                const wf_data = this.wf_list.filter(
                    item => item.wf_master_id === this.wf_id
                );

                var current_wf = _.filter(wf_data, { ID: this.wf_task_id });



                var next_wf = _.filter(wf_data, { ID: current_wf[0].success_step });

                console.log(next_wf)

                var wf_task_id = next_wf[0].ID;

                var formdata = {
                    approval_status: 'Approved',
                    comments: this.voting_comments,
                    approval_date: new Date().toLocaleString()
                };

                var old_task_data = await dataAccess.updateWFTask(formdata, this.taskId);

                if (!next_wf[0].is_wf_end) {

                    if (next_wf[0].assign_to == "bdm") {

                        assign_to = 21;
                        assign_name = "Fathima M. Thowfeek";
                        assign_email = "fathowfeek@hbku.edu.qa";
                    }
                    else if (next_wf[0].assign_to == "lcc") {

                        assign_to = 6;
                        assign_name = "Dr. Mohammed A. Al-Azba";
                        assign_email = "malazba@hbku.edu.qa";
                    }
                    else if (next_wf[0].assign_to == "ed") {

                        assign_to = 492;
                        assign_name = "Dr. Tareq A. Al-Ansari";
                        assign_email = "talansari@hbku.edu.qa";
                    }

                    var payload = {
                        wf_task_id: wf_task_id,
                        project_req_id: this.requestId,
                        assigned_to: assign_to,
                        approval_status: "Pending",
                    };

                    var task_data = await dataAccess.createWFTask(payload);

                    var current_stage = "Approval pending - " + assign_name;

                    var main_req_update = await dataAccess.updateWFLPRequest(this.requestId, wf_task_id, current_stage);

                    await emailNotification.sendLabProjectForApprovalNotification(
                        assign_name,
                        assign_email,
                        this.title,
                        this.requestor_name,
                        this.requestor_email,
                        this.lab,
                        task_data.data.d.Id
                    );

                }
                else {
                    const close = await dataAccess.updateApproval(status, this.requestId, this.voting_comments)

                    emailNotification.sendLPApprovedNotification(
                        this.requestor_name,
                        this.requestor_email,
                        this.title
                    );
                }
            }
            else {

                var formdata = {
                    approval_status: status,
                    comments: this.voting_comments,
                    approval_date: new Date().toLocaleString()
                };

                var old_task_data = await dataAccess.updateWFTask(formdata, this.taskId);

                var current_stage = "Send back for rework By - " + this.$store.state.currentUser.name;

                const close = await dataAccess.updateSBApproval(status, this.requestId, this.voting_comments, current_stage, 0)

                await emailNotification.sendLPReworkNotification(
                    this.requestor_name,
                    this.requestor_email,
                    this.title,
                    this.voting_comments
                );
            }



            if ((status == "Rejected")) {

            }
            else {

            }

            this.approval_status = status;
            this.to_comments = this.voting_comments;

            this.show = false;

        },
        loadMore() {
            this.visibleCount = Math.min(this.visibleCount + this.STEP, this.sortedComments.length);
        },
        collapse() {
            this.visibleCount = this.initialCount;
            // Optional: scroll back to top of the list
            // this.$el.scrollIntoView({ behavior: "smooth", block: "start" });
        },
        formatDate(d) {
            if (!d) return "—";
            const date = new Date(d);
            if (isNaN(date.getTime())) return d;
            return new Intl.DateTimeFormat(undefined, {
                year: "numeric",
                month: "short",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit"
            }).format(date);
        },
        // Map status -> text
        statusText(s) {
            const v = (s || "").toLowerCase();
            if (v === "approved") return "Approved";
            if (v === "rejected" || v === "declined") return "Returned";   // 🔹 changed here
            if (v.includes("sent back") || v === "wf sent back") return "Sent Back";
            if (v === "ed approval" || v === "srd approval" || v === "lpi approval")
                return "Reviewed";
            return s || "—";
        },
        // Map status -> icon HTML
        statusIcon(s) {
            const v = (s || "").toLowerCase();
            if (v === "approved") return '<i class="fas fa-check-circle"></i>';
            if (v === "rejected" || v === "declined") return '<i class="fas fa-times-circle"></i>';
            if (v.includes("sent back") || v === "wf sent back")
                return '<i class="fas fa-undo-alt"></i>';
            return '<i class="fas fa-info-circle"></i>';
        },
        // Map status -> CSS class (color)
        statusClass(s) {
            const v = (s || "").toLowerCase();
            return {
                approved: v === "approved",
                rejected: v === "rejected" || v === "declined",
                sentback: v.includes("sent back") || v === "wf sent back",
                info: !(v === "approved" || v === "rejected" || v.includes("sent back") || v === "declined")
            };
        },
        // very small helper to avoid XSS when concatenating with icon HTML
        escapeHtml(txt) {
            return String(txt).replace(/[&<>"']/g, c => (
                { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
            ));
        }
    },
};

function loadBudgetData(v) {
    v.show = true;

    // v.requestId = parseInt(v.$route.params.id);



    dataAccess.getLPByID(v.requestId).then((response) => {
        // v.approval_status = response[0].approval_status;

        // v.to_comments = response[0].approval_comments;

        v.requestor_name = response[0].Author.Title;
        v.requestor_email = response[0].Author.EMail;

        v.title = response[0].project_title;

        v.wf_id = response[0].wf_id;

        v.wf_task_id = response[0].wf_task_id;

        if (response[0].lab) {
            v.lab = response[0].lab;
        }

    });
}

function doSave(vm, status) {
    return dataAccess
        .updateApproval(status, vm.requestId, vm.voting_comments)
        .then((response) => {
            return response;
        })
        .catch((error) => toastError(vm, error));
}

function toastSavedSuccess(vm, msg) {
    vm.$bvToast.toast(msg, {
        autoHideDelay: 6000,
        title: `Success`,
        variant: "success",
        toaster: "b-toaster-top-center",
        solid: true,
    });
}

function toastError(vm, error) {
    // use default error message if not available
    if (!error) {
        error = "An error occured";
    }

    // show toast
    vm.$bvToast.toast(error, {
        autoHideDelay: 3000,
        title: `Error`,
        variant: "danger",
        toaster: "b-toaster-top-center",
        solid: true,
    });
}

/**
 * parse file details
 */
function parseFileInfo(file) {
    var fileBuffer = getFileBuffer(file);

    // get file buffer and then resolve
    return fileBuffer.then(function (fileBuffer) {
        var fileresp = {
            size: convertKbToMb(file.size),
            name: file.name,
            buffer: fileBuffer,
        };

        return fileresp;
    });
}

/**
 *
 */
function getFileBuffer(file) {
    return new Promise((resolve, reject) => {
        let reader = new FileReader();

        reader.onload = () => {
            resolve(reader.result);
        };

        reader.onerror = reject;

        reader.readAsArrayBuffer(file);
    });
}

/**
 * returns true if valid or false
 * alert on invalid
 * params {Number} fileSize file size in bytes
 */
function checkIfValidFileSize(fileSize, vm) {
    // get flag if file size in limit
    var isFileSizeInLimit = fileSize <= MAX_FILE_SIZE;

    // get file size in MB
    var providedFileSizeInMb = convertKbToMb(fileSize);

    if (!isFileSizeInLimit) {
        var message = `Maximum allowed file size is ${MAX_FILE_SIZE_TITLE}\nYou selected ${providedFileSizeInMb}MB`;

        toastError(vm, message);
    }

    return isFileSizeInLimit;
}

function convertKbToMb(kbValue) {
    // convert to MB size
    var mbValue = kbValue / (1024 * 1024);

    // round off
    var mbValueRoundOff = parseFloat(mbValue.toFixed(2));

    return mbValueRoundOff;
}
</script>