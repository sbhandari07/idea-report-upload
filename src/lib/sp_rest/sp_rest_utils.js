import _ from "lodash";

export default {
  buildUserFieldSelectorForRestQuery
};

/**
 * Builds REST select part 'Field/Id, Field/Title, Field/EMail ...'
 * @param {String|Array} baseFieldName field name
 */
function buildUserFieldSelectorForRestQuery(fieldName) {
  var buildResult;

  if (_.isString(fieldName)) {
    buildResult = build(fieldName);
  } else if (_.isArray(fieldName)) {
    buildResult = buildForMultipleField(fieldName);
  } else {
    // unexpected
  }

  return buildResult;

  function buildForMultipleField(fieldName) {
    return _.chain(fieldName)
      .map(build)
      .join(",")
      .value();
  }

  function build(fieldName) {
    return `${fieldName}/Id,${fieldName}/Title,${fieldName}/EMail,${fieldName}/Name`;
  }
}
