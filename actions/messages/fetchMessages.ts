import { ActionCreator } from "redux";

import { handleVersionMismatch } from "actions/versionSync";

import {
  FETCH_MESSAGES_REQUESTED,
  FETCH_MESSAGES_SUCCESS,
} from "actiontypes/messages";

import { Success } from "services/BaseMonadicService";
import { VersionMismatch } from "services/BaseService";
import { IMessagesService, Message } from "services/MessagesService";

type FetchMessagesRequested = {
  type: typeof FETCH_MESSAGES_REQUESTED;
};

type FetchMessagesSuccess = {
  type: typeof FETCH_MESSAGES_SUCCESS;
  payload: {
    data: Message[];
    userId: number;
  };
};

export type FetchMessagesAction = FetchMessagesRequested | FetchMessagesSuccess;

const fetchMessagesRequested: ActionCreator<FetchMessagesRequested> = () => ({
  type: FETCH_MESSAGES_REQUESTED,
});

const fetchMessagesSuccess: ActionCreator<FetchMessagesSuccess> = (
  data: Message[],
  userId: number
) => ({
  type: FETCH_MESSAGES_SUCCESS,
  payload: {
    data,
    userId,
  },
});

export default function fetchMessages(
  service: IMessagesService,
  userId: number
) {
  return () => async (dispatch: Function) => {
    dispatch(fetchMessagesRequested());

    try {
      const result = await service.fetch("feed");

      if (result instanceof Success) {
        const { data } = result;

        dispatch(
          fetchMessagesSuccess({
            ...data,
            userId,
          })
        );
      }

      return result;
    } catch (error) {
      if (error instanceof VersionMismatch) {
        dispatch(handleVersionMismatch(error));

        return;
      }

      throw error;
    }
  };
}
