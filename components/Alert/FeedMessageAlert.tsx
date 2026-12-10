import React, { useCallback, useEffect, useMemo, useState } from "react";

import { Link } from "react-router-dom";

import { clearNotification, hideFeedMessageAlert } from "actions/messages";
import { setTab } from "actions/subtabs";

import Buttonlet from "components/Buttonlet";
import Image from "components/Image";

import { useAppDispatch, useAppSelector } from "features/app/store";

type Props = {
  remaining: number;
};

export default function FeedMessageAlert({ remaining }: Props) {
  const dispatch = useAppDispatch();

  const [timerWidthPercent, setTimerWidthPercent] = useState(100);

  const topMessage = useAppSelector((state) =>
    state.messages.feedMessages
      .filter((msg) =>
        state.messages.showFeedMessageAlertIds.includes(msg.relatedId)
      )
      .filter(
        (msg) => !state.messages.hideFeedMessageAlertIds.includes(msg.relatedId)
      )
      .sort((msg) => msg.relatedId)
      .reverse()
      .find((msg) => msg)
  );

  const userId = useAppSelector((state) => state.user.user?.id) ?? 0;

  const onClickOpen = useCallback(async () => {
    dispatch(clearNotification(userId));

    await dispatch(
      setTab({
        subtab: "feedMessages",
        tab: "messages",
      })
    );
  }, [dispatch, userId]);

  const dismiss = useCallback(() => {
    if (!topMessage) {
      return;
    }

    setTimerWidthPercent(100);
    dispatch(hideFeedMessageAlert(topMessage.relatedId, userId));
  }, [dispatch, topMessage, userId]);

  useEffect(() => {
    if (!topMessage) {
      return;
    }

    const durationInMillis = 10 * 1000;
    const intervalInMillis = 100;
    const widthIncrement = (100 / durationInMillis) * intervalInMillis;

    const timer = setTimeout(() => {
      setTimerWidthPercent(timerWidthPercent - widthIncrement);
    }, intervalInMillis);

    if (timerWidthPercent <= 0) {
      dismiss();
    }

    return () => clearTimeout(timer); // Cleanup the timer
  }, [topMessage, dismiss, timerWidthPercent]);

  const teaser = useMemo(() => {
    if (!topMessage) {
      return "";
    }

    const baseTeaser = topMessage.title ?? topMessage.description;

    if (!baseTeaser) {
      return "";
    }

    const trimmedTeaser: string = baseTeaser.trim();

    if (trimmedTeaser.length > 200) {
      const truncatedTeaser = trimmedTeaser.substring(0, 199);
      const finalLessThanIndex = truncatedTeaser.lastIndexOf("<");
      const finalGreaterThanIndex = truncatedTeaser.lastIndexOf(">");

      if (finalGreaterThanIndex < finalLessThanIndex) {
        return truncatedTeaser.substring(0, finalLessThanIndex) + "[...]";
      }

      return truncatedTeaser + "[...]";
    }

    return trimmedTeaser;
  }, [topMessage]);

  if (!topMessage) {
    return null;
  }

  return (
    <div className="self-dismissing-alert-container">
      <div className="alert-content">
        <Buttonlet
          classNames={{
            containerClassName: "alert-close-button",
          }}
          onClick={dismiss}
          type="close"
        />

        <div
          style={{
            display: "flex",
            marginBottom: "8px",
            marginRight: "28px",
          }}
        >
          <Image
            alt="A Message"
            className="bordered-alert-component"
            icon={topMessage.image}
            type="small-icon"
            height={52}
            width={40}
          />

          <div>
            <div className="heading heading--2">New Message Received</div>

            <div className="heading heading--4">({topMessage.ago})</div>
          </div>
        </div>

        <p dangerouslySetInnerHTML={{ __html: teaser }} />

        <p className="alert-remaining">
          <b>{remaining > 0 && <>{remaining} more&hellip;</>}</b>

          <Link
            className="button button--primary"
            onClick={onClickOpen}
            to="/messages"
            title="Messages"
          >
            Open
          </Link>
        </p>
      </div>

      <div className="alert-progress">
        <div
          className="alert-progress-bar"
          style={{
            width: `${timerWidthPercent}%`,
          }}
        />
      </div>
    </div>
  );
}

FeedMessageAlert.displayName = "FeedMessageAlert";
