import { ActionCreator } from "redux";

import { HIDE_INVITATION_ALERT_NOTIFCATION } from "actiontypes/messages";

type HideInvitationAlertNotification = {
  type: typeof HIDE_INVITATION_ALERT_NOTIFCATION;
  payload: {
    alertId: number;
    userId: number;
  };
};

export type InvitationAction = HideInvitationAlertNotification;

export const hideInvitationAlert: ActionCreator<
  HideInvitationAlertNotification
> = (alertId: number, userId: number) => ({
  type: HIDE_INVITATION_ALERT_NOTIFCATION,
  payload: {
    alertId,
    userId,
  },
});
