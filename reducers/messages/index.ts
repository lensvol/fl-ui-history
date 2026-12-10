import store from "store";

import { MessagesAction } from "actions/messages";
import { MessageAlertPreferenceAction } from "actions/messages/setMessageAlertShowHidePreference";
import { StoryletActions } from "actions/storylet";

import {
  ACCEPT_FAILURE,
  ACCEPT_REQUESTED,
  ACCEPT_SUCCESS,
  ALERT_SHOW_HIDE_SUCCESS,
  CANCEL_FAILURE,
  CANCEL_REQUESTED,
  CANCEL_SUCCESS,
  CLEAR_CACHE,
  CLEAR_NOTIFICATION,
  CLOSE_DIALOG,
  DELETE_FAILURE,
  DELETE_REQUESTED,
  DELETE_SUCCESS,
  EMAIL_FAILURE,
  EMAIL_REQUESTED,
  EMAIL_SUCCESS,
  FETCH_ALL_FAILURE,
  FETCH_ALL_REQUESTED,
  FETCH_ALL_SUCCESS,
  FETCH_INTERACTIONS_SUCCESS,
  FETCH_MESSAGES_SUCCESS,
  HIDE_FEED_MESSAGE_ALERT_NOTIFCATION,
  HIDE_INVITATION_ALERT_NOTIFCATION,
  REJECT_FAILURE,
  REJECT_REQUESTED,
  REJECT_SUCCESS,
} from "actiontypes/messages";
import {
  BEGIN_SOCIAL_EVENT_FAILURE,
  BEGIN_SOCIAL_EVENT_REQUESTED,
  BEGIN_SOCIAL_EVENT_SUCCESS,
  BEGIN_SOCIAL_EVENT_UNAVAILABLE,
  FETCH_AVAILABLE_FAILURE,
  FETCH_AVAILABLE_REQUESTED,
  FETCH_AVAILABLE_SUCCESS,
  GOBACK_SUCCESS,
} from "actiontypes/storylet";

import acceptSuccess from "reducers/messages/acceptSuccess";
import sortByDate from "reducers/messages/sortByDate";
import updateAndExclude from "reducers/messages/updateAndExclude";

import { Message } from "services/MessagesService";

import { IMessagesState } from "types/messages";

/**
 * Initial state
 * @type {Object}
 */
const INITIAL_STATE: IMessagesState = {
  dialogHeader: undefined,
  dialogMessage: undefined,
  dialogOpen: false,
  feedMessages: [],
  hasFeedMessageAlert: false,
  hasInvitationAlert: false,
  hasMessageTabAlert: false,
  hideAllAlerts: undefined,
  hideAllAlertsKey: undefined,
  hideFeedMessageAlertIds: [],
  hideInvitationAlertIds: [],
  interactions: [],
  invitationId: undefined,
  isAccepting: false,
  isCancelling: false,
  isDeleting: false,
  isFetching: false,
  isRequesting: false,
  showFeedMessageAlertIds: [],
  showInvitationAlertIds: [],
  subtab: "blah",
};

export const MessageAlertShowHidePreferenceStorageKey =
  "message_alert_show_hide_preference_";

const MessageTabVisitedAtStorageKey = "message_tab_at_";
const InvitationTabVisitedAtStorageKey = "invitation_tab_at_";
const MessageAlertAgeLimitInMillis = 7 * 24 * 60 * 60 * 1000;

type MessageAction =
  MessageAlertPreferenceAction | MessagesAction | StoryletActions;

/**
 * Messages Reducer
 * @param {Object} state
 * @param {[Object]} action
 */
export default function reducer(state = INITIAL_STATE, action: MessageAction) {
  switch (action.type) {
    case CLEAR_CACHE:
      return INITIAL_STATE;

    case FETCH_ALL_REQUESTED:
      return {
        ...state,
        isFetching: true,
      };

    case FETCH_ALL_FAILURE:
    case GOBACK_SUCCESS:
      return {
        ...state,
        invitationId: undefined,
        isFetching: false,
      };

    case FETCH_ALL_SUCCESS: {
      const { payload } = action;

      const userId = payload.userId;

      const feedMessages = [...payload.feedMessages].sort(sortByDate).reverse();
      const interactions = [...payload.interactions].sort(sortByDate).reverse();

      const messageKey = MessageTabVisitedAtStorageKey + userId;
      const invitationKey = InvitationTabVisitedAtStorageKey + userId;
      const hideAllAlertsKey =
        MessageAlertShowHidePreferenceStorageKey + userId;

      const showFeedMessageAlertIds = getNewMessageIds(
        messageKey,
        feedMessages
      );
      const hasFeedMessageAlert =
        showFeedMessageAlertIds.filter(
          (id) => !state.hideFeedMessageAlertIds.includes(id)
        ).length !== 0;

      const showInvitationAlertIds = getNewMessageIds(
        invitationKey,
        interactions
      );
      const hasInvitationAlert =
        showInvitationAlertIds.filter(
          (id) => !state.hideInvitationAlertIds.includes(id)
        ).length !== 0;

      const isOnMessagesTab = window.location.pathname === "/messages";
      const hideAllAlerts = getHideAllAlerts(state, hideAllAlertsKey);

      return {
        ...state,
        feedMessages,
        hasFeedMessageAlert: hasFeedMessageAlert && !hideAllAlerts,
        hasInvitationAlert: hasInvitationAlert && !hideAllAlerts,
        hasMessageTabAlert:
          !isOnMessagesTab &&
          (state.hasMessageTabAlert ||
            hasFeedMessageAlert ||
            hasInvitationAlert),
        hideAllAlerts,
        hideAllAlertsKey,
        interactions,
        invitationId: undefined,
        isFetching: false,
        showFeedMessageAlertIds,
        showInvitationAlertIds,
      };
    }

    case FETCH_INTERACTIONS_SUCCESS: {
      const { payload } = action;

      const interactions = [...payload.data].sort(sortByDate).reverse();

      const invitationKey = InvitationTabVisitedAtStorageKey + payload.userId;

      const showInvitationAlertIds = getNewMessageIds(
        invitationKey,
        interactions
      );

      const hideInvitationAlertIds = [
        ...state.hideInvitationAlertIds,
        ...showInvitationAlertIds,
      ]
        .sort()
        .filter((x, i, a) => a.indexOf(x) === i);

      return {
        ...state,
        hasInvitationAlert: false, // we're on the Messages tab
        hasMessageTabAlert: false, // we're on the Messages tab
        hideInvitationAlertIds,
        interactions,
        invitationId: undefined,
        isFetching: false,
        showInvitationAlertIds: [],
      };
    }

    case FETCH_MESSAGES_SUCCESS: {
      const { payload } = action;

      const feedMessages = [...payload.data].sort(sortByDate).reverse();

      const messageKey = MessageTabVisitedAtStorageKey + payload.userId;

      const showFeedMessageAlertIds = getNewMessageIds(
        messageKey,
        feedMessages
      );

      const hideFeedMessageAlertIds = [
        ...state.hideFeedMessageAlertIds,
        ...showFeedMessageAlertIds,
      ]
        .sort()
        .filter((x, i, a) => a.indexOf(x) === i);

      return {
        ...state,
        feedMessages,
        hasFeedMessageAlert: false, // we're on the Messages tab
        hasMessageTabAlert: false, // we're on the Messages tab
        hideFeedMessageAlertIds,
        isFetching: false,
        showFeedMessageAlertIds: [],
      };
    }

    case CLEAR_NOTIFICATION: {
      const userId = action.payload;

      const hideFeedMessageAlertIds = [
        ...state.hideFeedMessageAlertIds,
        ...state.showFeedMessageAlertIds,
      ]
        .sort()
        .filter((x, i, a) => a.indexOf(x) === i);

      const hideInvitationAlertIds = [
        ...state.hideInvitationAlertIds,
        ...state.showInvitationAlertIds,
      ]
        .sort()
        .filter((x, i, a) => a.indexOf(x) === i);

      const now = new Date().getTime();
      const messageKey = MessageTabVisitedAtStorageKey + userId;
      const invitationKey = InvitationTabVisitedAtStorageKey + userId;

      store.set(messageKey, now);
      store.set(invitationKey, now);

      return {
        ...state,
        hasFeedMessageAlert: false,
        hasInvitationAlert: false,
        hasMessageTabAlert: false,
        hideFeedMessageAlertIds,
        hideInvitationAlertIds,
        showFeedMessageAlertIds: [],
        showInvitationAlertIds: [],
      };
    }

    case DELETE_REQUESTED:
      return {
        ...state,
        isDeleting: true,
        isRequesting: true,
      };

    case DELETE_FAILURE:
      return {
        ...state,
        isDeleting: true,
        isRequesting: false,
      };

    case DELETE_SUCCESS: {
      return updateAndExclude(state, action.payload, {
        isDeleting: true,
        isRequesting: false,
      });
    }

    case EMAIL_REQUESTED: {
      return {
        ...state,
        dialogOpen: false,
        isRequesting: true,
      };
    }

    case EMAIL_FAILURE: {
      return {
        ...state,
        dialogHeader: "An Error Occurred",
        dialogMessage: "Unable to send message.",
        dialogOpen: true,
        isRequesting: false,
      };
    }

    case EMAIL_SUCCESS: {
      return {
        ...state,
        dialogHeader: "Success!",
        dialogMessage: "Message has been sent to your account email.",
        dialogOpen: true,
        isRequesting: false,
      };
    }

    case ACCEPT_REQUESTED:
    case BEGIN_SOCIAL_EVENT_REQUESTED:
    case CANCEL_REQUESTED:
    case FETCH_AVAILABLE_REQUESTED:
    case REJECT_REQUESTED:
      return {
        ...state,
        isRequesting: true,
      };

    case ACCEPT_FAILURE:
    case BEGIN_SOCIAL_EVENT_FAILURE:
    case CANCEL_FAILURE:
    case FETCH_AVAILABLE_FAILURE:
    case FETCH_AVAILABLE_SUCCESS:
    case REJECT_FAILURE:
      return {
        ...state,
        isRequesting: false,
      };

    case CANCEL_SUCCESS: {
      return updateAndExclude(state, action.payload.cancelledId, {
        isRequesting: false,
      });
    }

    case REJECT_SUCCESS: {
      return updateAndExclude(state, action.payload.invitationId, {
        isRequesting: false,
      });
    }

    case BEGIN_SOCIAL_EVENT_SUCCESS: {
      return {
        ...state,
        invitationId: action.payload.invitationId,
        isRequesting: false,
      };
    }

    case BEGIN_SOCIAL_EVENT_UNAVAILABLE: {
      return {
        ...state,
        dialogMessage: action.payload.message,
        dialogOpen: true,
        isRequesting: false,
      };
    }

    case CLOSE_DIALOG:
      return {
        ...state,
        dialogMessage: null,
        dialogOpen: false,
      };

    case ACCEPT_SUCCESS: {
      return acceptSuccess(state, action);
    }

    case HIDE_FEED_MESSAGE_ALERT_NOTIFCATION: {
      // hide a single onscreen message alert/toast
      const alertId = action.payload.alertId;
      const userId = action.payload.userId;

      const showFeedMessageAlertIds = state.showFeedMessageAlertIds.filter(
        (id) => id !== alertId
      );

      const hideFeedMessageAlertIds = [
        ...state.hideFeedMessageAlertIds,
        alertId,
      ]
        .sort()
        .reverse();

      const hasFeedMessageAlert =
        showFeedMessageAlertIds.filter(
          (id) => !hideFeedMessageAlertIds.includes(id)
        ).length !== 0;

      const hideAllAlertsKey =
        MessageAlertShowHidePreferenceStorageKey + userId;
      const hideAllAlerts = getHideAllAlerts(state, hideAllAlertsKey);

      return {
        ...state,
        hasFeedMessageAlert: hasFeedMessageAlert && !hideAllAlerts,
        hideAllAlerts,
        hideAllAlertsKey,
        hideFeedMessageAlertIds,
        showFeedMessageAlertIds,
      };
    }

    case HIDE_INVITATION_ALERT_NOTIFCATION: {
      // hide a single onscreen invitation alert/toast
      const alertId = action.payload.alertId;
      const userId = action.payload.userId;

      const showInvitationAlertIds = state.showInvitationAlertIds.filter(
        (id) => id !== alertId
      );

      const hideInvitationAlertIds = [...state.hideInvitationAlertIds, alertId]
        .sort()
        .reverse();

      const hasInvitationAlert =
        showInvitationAlertIds.filter(
          (id) => !hideInvitationAlertIds.includes(id)
        ).length !== 0;

      const hideAllAlertsKey =
        MessageAlertShowHidePreferenceStorageKey + userId;
      const hideAllAlerts = getHideAllAlerts(state, hideAllAlertsKey);

      return {
        ...state,
        hasInvitationAlert: hasInvitationAlert && !hideAllAlerts,
        hideAllAlerts,
        hideAllAlertsKey,
        hideInvitationAlertIds,
        showInvitationAlertIds,
      };
    }

    case ALERT_SHOW_HIDE_SUCCESS: {
      const userId = action.payload.userId;
      const hideAllAlerts = action.payload.value;
      const hideAllAlertsKey =
        MessageAlertShowHidePreferenceStorageKey + userId;

      store.set(hideAllAlertsKey, hideAllAlerts);

      return {
        ...state,
        hideAllAlerts,
        hideAllAlertsKey,
      };
    }

    default:
      return state;
  }
}

function getNewMessageIds(key: string, messages: Message[]): number[] {
  const lastVisit = getLastVisit(key);

  return messages
    .filter((message) => !message.isSender)
    .filter((message) => new Date(message.date) > lastVisit)
    .map((message) => message.relatedId);
}

function getLastVisit(key: string) {
  const lastVisit = store.get(key);

  if (lastVisit) {
    return new Date(lastVisit);
  }

  const oldestDate = new Date(
    new Date().getTime() - MessageAlertAgeLimitInMillis
  );

  store.set(key, oldestDate);

  return oldestDate;
}

function getHideAllAlerts(state: IMessagesState, defaultKey: string): boolean {
  if (state.hideAllAlerts !== undefined) {
    return state.hideAllAlerts;
  }

  const key = state.hideAllAlertsKey ?? defaultKey;

  if (key === undefined) {
    return false;
  }

  return store.get(key, false);
}
