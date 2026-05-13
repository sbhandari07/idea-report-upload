import moment from "moment";
export default {
  isTodayOrFutureDate,
  isOnOrAfterDate,
  isFutureDate,
  isDateAfterDate,
  format,
  getIsoDate,
  momentDateOrUndefined
};

function isOnOrAfterDate(sourceDate, checkAgainstDate) {
  var mCheckAgainstDate, mSourceDate, diffDays;

  if (!sourceDate || !checkAgainstDate) return false;

  // source date as moment
  mSourceDate = moment(sourceDate);

  // check against date as moment
  mCheckAgainstDate = moment(checkAgainstDate);

  // get days difference
  diffDays = moment.duration(mSourceDate.diff(mCheckAgainstDate)).asDays();

  return diffDays >= 0;
}

function isTodayOrFutureDate(sourceDate, todayDate) {
  var myTodayDate, mSourceDate, isTodayDate;

  if (!sourceDate) return false;

  // source date as moment
  mSourceDate = moment(sourceDate);

  // use passed today date or get a today date
  myTodayDate = todayDate || moment();

  isTodayDate = mSourceDate.isSame(myTodayDate, "day");

  if (isTodayDate) return true;

  // check for future date
  isFutureDate(mSourceDate, myTodayDate);
}

/**
 * Checks if date is a future
 * @param {Object} sourceDate source date
 * @param {Object} [todayDate] today date
 * @returns {boolean}
 */
function isFutureDate(sourceDate, todayDate) {
  // use passed today date or get a today date
  var myTodayDate = todayDate || moment();
  return isDateAfterDate(sourceDate, myTodayDate);
}

/**
 * Check if a date is after a date
 * @param {string|object} sourceDate date to check for
 * @param {string|object} checkAgainstDate to check against date
 * @return {boolean}
 */
function isDateAfterDate(sourceDate, checkAgainstDate) {
  var // moment dates
    mSourceDate,
    mCheckAgainstDate;

  // ensure source and check against date is passed
  if (!sourceDate) return false;
  if (!checkAgainstDate) return false;

  // get moment dates
  mSourceDate = moment(sourceDate);
  mCheckAgainstDate = moment(checkAgainstDate);

  // get days difference
  //diffDays = moment.duration(mSourceDate.diff(mCheckAgainstDate)).asDays();
  //return diffDays > 0 ? true : false;

  return mSourceDate.isAfter(mCheckAgainstDate, "day");
}

/**
 * Returns formatted date
 * @param {string|object} sourceDate
 * @returns {string} formatted date
 */
function format(sourceDate) {
  // return if source date not defined
  if (!sourceDate) return;

  // retur formatted date
  return moment(sourceDate).format();
}

/**
 *
 * @param {string|object} sourceDate source date
 * @returns {string} returns ISO date only
 */
function getIsoDate(sourceDate) {
  // ensure value is passed
  if (!sourceDate) return;

  return moment(sourceDate).format("YYYY-MM-DD");
}

/**
 * Return a moment date or undefined
 * @params{string|pbject} source value
 */
function momentDateOrUndefined(source) {
  return source ? moment(source) : void 0;
}
