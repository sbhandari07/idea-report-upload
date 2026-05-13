/**
 * Load app prerequisite and set flag 'isAppPrerequisiteLoaded' to true
 */
import spCurrentUser from "@/lib/sp_rest/sp_current_user";
import spListInfo from "./sp_lists_info";


var _result;

export default get;

async function get() {
  return _result ? Promise.resolve(_result) : build();
}

function build() {
  // all queries
  var allPromises = [spCurrentUser(), spListInfo()];

  var p = new Promise(function (resolve, reject) {
    Promise.all(allPromises)
      .then(data => {
        resolve({
          currentUser: data[0],
          listInfo: data[1],
        });
      })
      .catch(reject);
  });

  return p;
}
