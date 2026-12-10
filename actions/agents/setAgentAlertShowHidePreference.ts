import { ActionCreator } from "redux";

import { ALERT_SHOW_HIDE_SUCCESS } from "actiontypes/agents";

type AgentAlertShowHideSuccess = {
  type: typeof ALERT_SHOW_HIDE_SUCCESS;
  payload: boolean;
};

export type AgentAlertPreferenceAction = AgentAlertShowHideSuccess;

const setAgentAlertShowHidePreference: ActionCreator<
  AgentAlertShowHideSuccess
> = (value: boolean) => ({
  type: ALERT_SHOW_HIDE_SUCCESS,
  payload: value,
});

export default setAgentAlertShowHidePreference;
