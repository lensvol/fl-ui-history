import { ActionCreator } from "redux";

import { ALERT_SHOW_HIDE_SUCCESS } from "actiontypes/messages";

type MessageAlertShowHidePayload = {
  userId: number;
  value: boolean;
};

type MessageAlertShowHideSuccess = {
  type: typeof ALERT_SHOW_HIDE_SUCCESS;
  payload: MessageAlertShowHidePayload;
};

export type MessageAlertPreferenceAction = MessageAlertShowHideSuccess;

const setMessageAlertShowHidePreference: ActionCreator<
  MessageAlertShowHideSuccess
> = (payload: MessageAlertShowHidePayload) => ({
  type: ALERT_SHOW_HIDE_SUCCESS,
  payload,
});

export default setMessageAlertShowHidePreference;
