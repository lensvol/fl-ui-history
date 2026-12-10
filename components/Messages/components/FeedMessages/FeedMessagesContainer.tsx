import React, { useEffect, useState } from "react";

import { useDispatch } from "react-redux";

import { clearNotification, fetchInteractions } from "actions/messages";
import fetchMessages from "actions/messages/fetchMessages";

import FeedMessagesComponent from "components/Messages/components/FeedMessages/FeedMessagesComponent";

import { useAppSelector } from "features/app/store";

import MessagesService from "services/MessagesService";

type Props = {
  type: "feedMessages" | "interactions";
};

export default function FeedMessagesContainer({ type }: Props) {
  const feedMessages = useAppSelector((state) => state.messages.feedMessages);
  const interactions = useAppSelector((state) => state.messages.interactions);
  const isFetching = useAppSelector((state) => state.messages.isFetching);
  const userId = useAppSelector((state) => state.user.user?.id) ?? 0;

  const dispatch = useDispatch();

  const [didLoad, setDidLoad] = useState(false);

  useEffect(() => {
    if (didLoad) {
      return;
    }

    if (isFetching) {
      return;
    }

    asyncUseEffect();

    async function asyncUseEffect() {
      await dispatch(clearNotification(userId));

      // If we aren't fetching, and we don't have the expected state shape, then fetch messages
      if (type === "feedMessages") {
        if (!feedMessages.length) {
          await dispatch(fetchMessages(new MessagesService(), userId));
        }
      } else {
        if (!interactions.length) {
          await dispatch(fetchInteractions(new MessagesService(), userId));
        }
      }

      setDidLoad(true);
    }
  }, [didLoad, dispatch, feedMessages, interactions, isFetching, type, userId]);

  const title = type === "feedMessages" ? "Recently" : "Messages";

  return <FeedMessagesComponent title={title} type={type} />;
}

FeedMessagesContainer.displayName = "FeedMessagesContainer";
