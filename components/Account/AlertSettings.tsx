import React, { ChangeEvent, useCallback, useState } from "react";

import { useDispatch } from "react-redux";

import store from "store";

import setAgentAlertShowHidePreference from "actions/agents/setAgentAlertShowHidePreference";
import setMessageAlertShowHidePreference from "actions/messages/setMessageAlertShowHidePreference";

import { useAppSelector } from "features/app/store";

import { MessageAlertShowHidePreferenceStorageKey } from "reducers/messages";

export default function AlertSettings() {
  const dispatch = useDispatch();

  const userId = useAppSelector((state) => state.user.user?.id) ?? 0;
  const hideAgentAlerts = useAppSelector(
    (state) => state.agents.hideAgentAlerts
  );

  const hideMessageAlertsStoreValue: boolean | undefined = store.get(
    MessageAlertShowHidePreferenceStorageKey + userId
  );
  const hideMessageAlertsStateValue = useAppSelector(
    (state) => state.messages.hideAllAlerts
  );
  const hideMessageAlerts =
    hideMessageAlertsStoreValue ?? hideMessageAlertsStateValue ?? false;

  const [agentShowHidePreference, setAgentShowHidePreference] =
    useState(hideAgentAlerts);
  const [messageShowHidePreference, setMessageShowHidePreference] =
    useState(hideMessageAlerts);

  const onChangeAgentShowHidePreference = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.checked;

      await dispatch(setAgentAlertShowHidePreference(value));

      setAgentShowHidePreference(value);
    },
    [dispatch]
  );

  const onChangeMessageShowHidePreference = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.checked;

      await dispatch(
        setMessageAlertShowHidePreference({
          userId,
          value,
        })
      );

      setMessageShowHidePreference(value);
    },
    [dispatch, userId]
  );

  return (
    <div>
      <h2 className="heading heading--2" id="alert-settings">
        Alert settings
      </h2>

      <ul>
        <li className="checkbox">
          <label>
            <input
              checked={agentShowHidePreference}
              id="agent-alert-show-hide-preference"
              onChange={onChangeAgentShowHidePreference}
              type="checkbox"
            />
            Hide alerts related to Agents in this browser
          </label>
        </li>

        <li className="checkbox">
          <label>
            <input
              checked={messageShowHidePreference}
              id="message-alert-show-hide-preference"
              onChange={onChangeMessageShowHidePreference}
              type="checkbox"
            />
            Hide alerts related to Messages in this browser
          </label>
        </li>
      </ul>
    </div>
  );
}

AlertSettings.displayName = "AlertSettings";
