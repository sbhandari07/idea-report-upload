import _ from "lodash";

export default get;

function get(state) {
  let isCurrentApprover1 = getIfCurrentUserIsApprover1(state);
  let isCurrentApprover2 = getIfCurrentUserIsApprover2(state);
  // let isCurrentUserFocalPointOrAdmin =
  //   isCurrentUserFocalPoint || isCurrentUserAdmin;
  return {
    isCurrentApprover1,
    isCurrentApprover2,
  };
}

function getIfCurrentUserIsApprover1(state) {

  var isMatched = _.includes(state.appConfig.Approver1, state.currentUser.id);

  return isMatched;
}

function getIfCurrentUserIsApprover2(state) {
  var isMatched = _.includes(state.appConfig.Approver2, state.currentUser.id);

  return isMatched;
}


