import appPrerequisite from "@/app_prerequisite/app_prerequisite";
import store from "@/store/index";
import baseSettings from "@/app_settings/base_settings";
import modelAppConfig from "./app_config";
import calculdatedStateValues from "./calculated_state_values";

// export entry point or main bootstrap function
export default bootstrap;

// this function peroforms required loading
async function bootstrap() {
  var dataAppPrerequisite, appConfigData;

  // app base settings
  store.state.appBaseSettings = baseSettings;

  // get app prerequisite data
  dataAppPrerequisite = await appPrerequisite();

  // app config
  appConfigData = await modelAppConfig(dataAppPrerequisite.listInfo.appConfig);


  // save app prerequisite in store state
  Object.assign(store.state, dataAppPrerequisite);

  // save app config
  store.state.appConfig = appConfigData;

  // set store state of calculated values
  _.extend(store.state, calculdatedStateValues(store.state));

}
