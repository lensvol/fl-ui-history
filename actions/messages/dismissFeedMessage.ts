import { ActionCreator } from "redux";

import { HIDE_FEED_MESSAGE_ALERT_NOTIFCATION } from "actiontypes/messages";

type HideFeedMessageAlertNotification = {
  type: typeof HIDE_FEED_MESSAGE_ALERT_NOTIFCATION;
  payload: {
    alertId: number;
    userId: number;
  };
};

export type FeedMessageAction = HideFeedMessageAlertNotification;

export const hideFeedMessageAlert: ActionCreator<
  HideFeedMessageAlertNotification
> = (alertId: number, userId: number) => ({
  type: HIDE_FEED_MESSAGE_ALERT_NOTIFCATION,
  payload: {
    alertId,
    userId,
  },
});
