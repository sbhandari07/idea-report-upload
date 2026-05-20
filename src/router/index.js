import Vue from "vue";
import VueRouter from "vue-router";
import Home from "../views/Home.vue";
import store from "@/store/index";

import ManageUpload from "@/upload/ManageUpload.vue";

import RequestForm from "@/upload/RequestForm.vue";

import MonthlyUpload from "@/upload/MonthlyUpload.vue";

import StaffReport from "@/manage-list/ManagerReport.vue";

import ManagementReport from "@/manage-list/ManagementReport.vue";

import AccessRestricted from "@/components/app/AccessRestricted";

import IdeaPrint from "@/upload/Print.vue";

import ManageIdeaSubmission from "@/manage-list/ManageIdeaSubmission.vue";

import ManageIdea from "@/upload/ManageIdea.vue";

import OngoingForm from "@/upload/OngoingForm.vue";

import ManageOngoing from "@/upload/ManageOngoing.vue";

import OngoingPrint from "@/upload/OngoingPrint.vue";

import ManageOngoingSubmission from "@/upload/ManageOngoingSubmission.vue";

import APForm from "@/upload/APForm.vue";

import ManageAP from "@/upload/ManageAP.vue";

import APPrintForm from "@/upload/APPrintForm.vue";

import ManageAPSubmission from "@/upload/ManageAPSubmission.vue";

import ManageTeamAP from "@/upload/ManageTeamAP.vue";

import ClusterForm from "@/cluster/ClusterForm.vue";

import ManageCluster from "@/cluster/ManageCluster.vue";

import ClusterViewForm from "@/cluster/ClusterViewForm.vue";

import ManageClusterSubmission from "@/cluster/ManageClusterSubmission.vue";

import ClusterAllView from "@/cluster/ClusterAllView.vue";

import InitiativeForm from "@/theme-initiative/InitiativeForm.vue";

import ManageIF from "@/theme-initiative/ManageIF.vue";

import IFPrint from "@/theme-initiative/IFPrint.vue";

import ManageIFSub from "@/theme-initiative/ManageIFSub.vue";

import ProjectIForm from "@/project-initiative/ProjectForm.vue";

import ManagePI from "@/project-initiative/ManagePI.vue";

import PFPrint from "@/project-initiative/PFPrint.vue";

import PFPrintV1 from "@/project-initiative/PFPrintV1.vue";

import ProjectDiffView from "@/project-initiative/ProjectDiffView.vue";

import ManagePISub from "@/project-initiative/ManagePISub.vue";

import ProjectApproval from "@/project-initiative/ProjectApproval.vue";

import ProjectApprovalList from "@/project-initiative/ProjectApprovalList.vue";

import PFSuper from "@/project-initiative/PFSuper.vue";

import LabForm from "@/lab-project/LabForm.vue";

import ManageLP from "@/lab-project/ManageLP.vue";

import LPView from "@/lab-project/LPPrint.vue";

import LabApproval from "@/lab-project/LPApproval.vue";

import LabApprovalList from "@/lab-project/LabApprovalList.vue";

import LPSuper from "@/lab-project/LPSuper.vue";

import ManageLPSub from "@/lab-project/ManageLPSub.vue";

import ManageCG from "@/project-code/ManageCG.vue";

import PAdmin from "@/project-initiative/Admin.vue";

import GrantForm from "@/grant/GrantForm.vue";

import ManageGrant from "@/grant/ManageGrant.vue";

import GrantView from "@/grant/GrantView.vue";

import GrantMaster from "@/grant/GrantMaster.vue";

Vue.use(VueRouter);

// const routes = [
//  {
//     path: "/form/new",
//     name: "New",
//     component: GrantForm,
//   },
//   {
//     path: "/form/update/:id",
//     name: "grant-update",
//     component: GrantForm,
//   },
//     {
//     path: "/grant/view/:id",
//     name: "grant view",
//     component: GrantView,
//   },
//   {
//     path: "/",
//     name: "Grant Manage",
//     component: ManageGrant,
//   },
//     {
//     path: "/manage/all",
//     name: "Grant All Manage",
//     component: GrantMaster,
//   },
// ];

// const routes = [
//   {
//     path: "/",
//     name: "Project Code Manage",
//     component: ManageCG,
//   },
// ];

const routes = [
  {
    path: "/lab/new",
    name: "New",
    component: LabForm,
  },
  {
    path: "/",
    name: "Project Manage",
    component: ManageLP,
  },
  {
    path: "/update/:id",
    name: "update",
    component: LabForm,
  },
  {
    path: "/lab/inupdate/:id",
    name: "lab-inupdate",
    component: LPSuper,
  },
  {
    path: "/lab/view/:id",
    name: "View",
    component: LPView,
  },
  {
    path: "/lab/approval/:id",
    name: "manage-appproval",
    component: LabApproval,
  },
   {
    path: "/lab/approvalall",
    name: "manage-appproval-all",
    component: LabApprovalList,
  },
  {
    path: "/lab/manage-all",
    name: "Lab Manage-All",
    component: ManageLPSub,
  },
];

// const routes = [
//   // {
//   //   path: "/",
//   //   name: "Home",
//   //   component: ManageIF,
//   // },
//   // {
//   //   path: "/:msg",
//   //   name: "Home-msg",
//   //   component: ManageIF,
//   // },
//   // {
//   //   path: "/form/new",
//   //   name: "New",
//   //   component: InitiativeForm,
//   // },
//   // {
//   //   path: "/update/:id",
//   //   name: "update",
//   //   component: InitiativeForm,
//   // },
//   // {
//   //   path: "/form/view/:id",
//   //   name: "initiative-view",
//   //   component: IFPrint,
//   // },
//   // {
//   //   path: "/view/:id",
//   //   name: "manage-view",
//   //   component: OngoingPrint,
//   // },
//   // {
//   //   path: "/manage/if-all",
//   //   name: "Manage-Home",
//   //   component: ManageIFSub,
//   // },

//   {
//     path: "/project/new",
//     name: "Project New",
//     component: ProjectIForm,
//   },
//   {
//     path: "/project/update/:id",
//     name: "project-update",
//     component: ProjectIForm,
//   },
//   // {
//   //   path: "/project/clone/:id",
//   //   name: "project-clone",
//   //   component: ProjectIForm,
//   // },
//   {
//     path: "/project/inupdate/:id",
//     name: "project-inupdate",
//     component: PFSuper,
//   },
//   {
//     path: "/project/view/:id",
//     name: "manage-view",
//     component: PFPrint,
//   },
//   {
//     path: "/project/print/:id",
//     name: "project-print",
//     component: PFPrintV1,
//   },
//    {
//     path: "/project/v2/:id",
//     name: "project-print-v2",
//     component: ProjectDiffView,
//   },
//   {
//     path: "/project/manage",
//     name: "Project Manage",
//     component: ManagePI,
//   },
//   {
//     path: "/project/manage-all",
//     name: "Project Manage-All",
//     component: ManagePISub,
//   },
//   {
//     path: "/project/approval/:id",
//     name: "manage-appproval",
//     component: ProjectApproval,
//   },
//   {
//     path: "/project/approvalall",
//     name: "manage-appproval-all",
//     component: ProjectApprovalList,
//   },
//   {
//     path: "/project/admin",
//     name: "manage-admin",
//     component: PAdmin,
//   },
// ];

// const routes = [
//   {
//     path: "/",
//     name: "Home",
//     component: ManageIF,
//   },
//   {
//     path: "/:msg",
//     name: "Home-msg",
//     component: ManageIF,
//   },
//   {
//     path: "/form/new",
//     name: "New",
//     component: InitiativeForm,
//   },
//   {
//     path: "/update/:id",
//     name: "update",
//     component: InitiativeForm,
//   },
//   {
//     path: "/form/view/:id",
//     name: "initiative-view",
//     component: IFPrint,
//   },
//   {
//     path: "/view/:id",
//     name: "manage-view",
//     component: OngoingPrint,
//   },
//   {
//     path: "/manage/if-all",
//     name: "Manage-Home",
//     component: ManageIFSub,
//   },
// ];

// const routes = [
//   {
//     path: "/",
//     name: "Home",
//     component: ManageCluster,
//   },
//   {
//     path: "/:msg",
//     name: "Home-msg",
//     component: ManageCluster,
//   },
//   {
//     path: "/form/new",
//     name: "New",
//     component: ClusterForm,
//   },
//   {
//     path: "/update/:id",
//     name: "update",
//     component: ClusterForm,
//   },
//   {
//     path: "/form/view/:pid",
//     name: "project-view",
//     component: ClusterViewForm,
//   },
//   {
//     path: "/manage/ap-all",
//     name: "Manage-Home",
//     component: ManageClusterSubmission,
//   },
//   {
//     path: "/form/viewall",
//     name: "all-view",
//     component: ClusterAllView,
//   },
// ];

// const routes = [
//   {
//     path: "/",
//     name: "Home",
//     component: ManageAP,
//   },
//   {
//     path: "/:msg",
//     name: "Home-msg",
//     component: ManageAP,
//   },
//   {
//     path: "/form/update/:pid",
//     name: "update",
//     component: APForm,
//   },
//   {
//     path: "/form/view/:pid",
//     name: "project-view",
//     component: APPrintForm,
//   },
//   {
//     path: "/manage/ap-all",
//     name: "Manage-Home",
//     component: ManageAPSubmission,
//   },
//   {
//     path: "/manage/team",
//     name: "Manage-Team",
//     component: ManageTeamAP,
//   },
// ];

// const routes = [
//   {
//     path: "/",
//     name: "Home",
//     component: ManageOngoing,
//   },
//   {
//     path: "/:msg",
//     name: "Home-msg",
//     component: ManageOngoing,
//   },
//   {
//     path: "/form/new",
//     name: "New",
//     component: OngoingForm,
//   },
//   {
//     path: "/update/:id",
//     name: "update",
//     component: OngoingForm,
//   },
//   {
//     path: "/ongoing/view/:id",
//     name: "ongoing-view",
//     component: OngoingPrint,
//   },
//   {
//     path: "/view/:id",
//     name: "manage-view",
//     component: OngoingPrint,
//   },
//   {
//     path: "/manage/ongoing-all",
//     name: "Manage-Home",
//     component: ManageOngoingSubmission,
//   },
// ];

// const routes = [
//   {
//     path: "/",
//     name: "Home",
//     component: ManageUpload,
//   },
//   {
//     path: "/:msg",
//     name: "Home-msg",
//     component: ManageUpload,
//   },
//   {
//     path: "/form/new",
//     name: "New",
//     component: RequestForm,
//   },
//   {
//     path: "/update/:id",
//     name: "update",
//     component: RequestForm,
//   },
//   {
//     path: "/idea/view/:id",
//     name: "idea-view",
//     component: IdeaPrint
//   },
//   {
//     path: "/view/:id",
//     name: "idea-view",
//     component: IdeaPrint,
//   },
//   {
//     path: "/manage/idea-all",
//     name: "Home",
//     component: ManageIdeaSubmission,
//   },
//   // {
//   //   path: '/monthly-report',
//   //   name: 'monthly-report',
//   //   component: MonthlyUpload
//   // },
//   // {
//   //   path: '/staff-report',
//   //   name: 'staff-report',
//   //   component: StaffReport
//   // },
//   // {
//   //   path: '/management-report',
//   //   name: 'management-report',
//   //   component: ManagementReport,
//   //   beforeEnter: preRouteEnsureAccess
//   // },
//   // {
//   //   path: "/access-restricted",
//   //   name: "access-restricted",
//   //   component: AccessRestricted
//   // },
// ];

const router = new VueRouter({
  routes,
});

// ensure user has access or show access denied
// should be used for router `beforeEnter`
function preRouteEnsureAccess(to, from, next) {
  // focal point has access
  // TODO: admin should have access too
  var hasAccess = store.state.isCurrentUserFocalPointOrAdmin;

  if (hasAccess) {
    // has access
    next();
  } else {
    // no access
    next({ name: "access-restricted" });
  }
}

export default router;
