import store from "@/store";
import spRest from "@/lib/sp_rest/sp_rest";

const MAX_ITEMS = 30;

export default {
  parseSPUserField,
  findUsers
};

async function findUsers(searchText) {
  var p, requestUrl, response, collUsers, collValidUsers;

  // URL to query SharePoint all users information result
  // which return Profile user data
  requestUrl =
    `${store.state.appBaseSettings.web.url}/_vti_bin/ListData.svc/UserInformationList` +
    `?$filter=substringof('${encodeURIComponent(searchText)}',Name)` +
    ` and ContentType eq 'Person'` +
    `&$top=${MAX_ITEMS}`;

  response = await spRest.getRequest({ url: requestUrl });
  collUsers = _.map(response.data.d, parseProfileUser);
  collValidUsers = _.filter(collUsers, isValidAccount);
  return collValidUsers;
}

/**
 * Build user model from SharePoint user value
 * @param {Object} source SharePoint user field
 */
function parseSPUserField(source) {
  // ensure source is an object
  if (!_.isObject(source)) return;

  return {
    id: source.Id,
    name: source.Title,
    email: source.EMail,
    account: source.Name
  };
}

/**
 * Parse SharePoint Profile Object
 * @param {Object} profileData profile object
 * @returns {Object} standard user object
 */
function parseProfileUser(profileData) {
  return {
    id: profileData.Id,
    name: profileData.Name,
    email: profileData.WorkEmail,
    account: profileData.Account
  };
}

function isValidAccount(userItem) {
  // endsure have valid account name
  if (typeof userItem.account !== "string") return false;

  // valid if account have `hbku\`
  return userItem.account.indexOf("hbku\\") >= 0;
}
