import React from "react";

import ReactCSSTransitionReplace from "react-css-transition-replace";

import GeneralContainer from "components/GeneralContainer";
import Loading from "components/Loading";
import Messages from "components/Messages";

import { useAppSelector } from "features/app/store";

export default function MessagesContainer() {
  const isFetching = useAppSelector((state) => state.messages.isFetching);

  return (
    <GeneralContainer>
      <ReactCSSTransitionReplace
        transitionEnterTimeout={100}
        transitionLeaveTimeout={100}
        transitionName="fade-wait"
      >
        {isFetching ? <Loading key="loading" /> : <Messages key="messages" />}
      </ReactCSSTransitionReplace>
    </GeneralContainer>
  );
}

MessagesContainer.displayName = "MessagesContainer";
