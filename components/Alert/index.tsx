import React from "react";

import AgentAlert from "components/Agents/AgentAlert";
import Chronograph from "components/Alert/Chronograph";
import FeedMessageAlert from "components/Alert/FeedMessageAlert";
import InvitationAlert from "components/Alert/InvitationAlert";
import News from "components/News";
import MediaMdUp from "components/Responsive/MediaMdUp";
import MediaSmDown from "components/Responsive/MediaSmDown";

import { useAppSelector } from "features/app/store";

export default function Alert() {
  const isChronographVisible = useAppSelector(
    (state) => state.actions.chronograph.isVisible
  );
  const hasNewsItem = useAppSelector(
    (state) => state.news.active && !!state.news.newsItem
  );

  const agentAlertCount = useAppSelector((state) =>
    state.agents.hasAgentAlert && !state.agents.hideAgentAlerts
      ? state.agents.agents.filter(
          (agent) =>
            agent.plot &&
            agent.plot.duration <= (agent.plot.elapsed ?? 0) &&
            !state.agents.hideAlertIds.includes(agent.id)
        ).length
      : 0
  );

  const feedMessageAlertCount = useAppSelector((state) =>
    state.messages.hasFeedMessageAlert && !state.messages.hideAllAlerts
      ? state.messages.feedMessages
          .filter((msg) =>
            state.messages.showFeedMessageAlertIds.includes(msg.relatedId)
          )
          .filter(
            (msg) =>
              !state.messages.hideFeedMessageAlertIds.includes(msg.relatedId)
          ).length
      : 0
  );

  const invitationAlertCount = useAppSelector((state) =>
    state.messages.hasInvitationAlert && !state.messages.hideAllAlerts
      ? state.messages.interactions
          .filter((msg) =>
            state.messages.showInvitationAlertIds.includes(msg.relatedId)
          )
          .filter(
            (msg) =>
              !state.messages.hideInvitationAlertIds.includes(msg.relatedId)
          ).length
      : 0
  );

  const additionalAlerts =
    agentAlertCount + feedMessageAlertCount + invitationAlertCount - 1;

  return (
    <div className="alert-wrapper">
      <MediaSmDown>
        {invitationAlertCount > 0 ? (
          <InvitationAlert remaining={additionalAlerts} />
        ) : feedMessageAlertCount > 0 ? (
          <FeedMessageAlert remaining={additionalAlerts} />
        ) : agentAlertCount > 0 ? (
          <AgentAlert remaining={additionalAlerts} />
        ) : isChronographVisible ? (
          <Chronograph />
        ) : (
          hasNewsItem && <News />
        )}
      </MediaSmDown>

      <MediaMdUp>
        {invitationAlertCount > 0 ? (
          <InvitationAlert remaining={additionalAlerts} />
        ) : feedMessageAlertCount > 0 ? (
          <FeedMessageAlert remaining={additionalAlerts} />
        ) : (
          agentAlertCount > 0 && <AgentAlert remaining={additionalAlerts} />
        )}

        {isChronographVisible ? <Chronograph /> : hasNewsItem && <News />}
      </MediaMdUp>
    </div>
  );
}

Alert.displayName = "Alert";
