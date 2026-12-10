import { ActionCreator } from "redux";

import acceptInvitation, {
  AcceptAction,
} from "actions/messages/acceptInvitation";
import cancelInvitation, {
  CancelAction,
} from "actions/messages/cancelInvitation";
import clearCache, { ClearMessagesCache } from "actions/messages/clearCache";
import closeDialog, { CloseDialog } from "actions/messages/closeDialog";
import deleteMessage, { DeleteAction } from "actions/messages/deleteMessage";
import {
  FeedMessageAction,
  hideFeedMessageAlert,
} from "actions/messages/dismissFeedMessage";
import {
  hideInvitationAlert,
  InvitationAction,
} from "actions/messages/dismissInvitation";
import emailMessage, { EmailAction } from "actions/messages/emailMessage";
import fetchMessages, { FetchAllAction } from "actions/messages/fetch";
import fetchInteractions, {
  FetchInteractionsAction,
} from "actions/messages/fetchInteractions";
import { FetchMessagesAction } from "actions/messages/fetchMessages";
import rejectInvitation, {
  RejectAction,
} from "actions/messages/rejectInvitation";

import { CLEAR_NOTIFICATION } from "actiontypes/messages";

type ClearNotification = {
  type: typeof CLEAR_NOTIFICATION;
  payload: number;
};

const clearNotification: ActionCreator<ClearNotification> = (
  userId: number
) => ({
  type: CLEAR_NOTIFICATION,
  payload: userId,
});

export type MessagesAction =
  | AcceptAction
  | CancelAction
  | ClearMessagesCache
  | ClearNotification
  | CloseDialog
  | DeleteAction
  | EmailAction
  | FeedMessageAction
  | FetchAllAction
  | FetchInteractionsAction
  | FetchMessagesAction
  | InvitationAction
  | RejectAction;

export {
  acceptInvitation,
  cancelInvitation,
  clearCache,
  clearNotification,
  closeDialog,
  deleteMessage,
  emailMessage,
  fetchInteractions,
  fetchMessages,
  hideFeedMessageAlert,
  hideInvitationAlert,
  rejectInvitation,
};
