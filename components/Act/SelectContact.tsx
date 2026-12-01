import React from "react";

import { ActContextValue } from "components/Act/ActContext";
import IneligibleContacts from "components/Act/IneligibleContacts";

import { ApiCharacterFriend } from "services/StoryletService";

import { IneligibleContact } from "types/storylet";

type Props = {
  eligibleFriends: ApiCharacterFriend[];
  ineligibleContacts: IneligibleContact[];
  onSelectContact: ActContextValue["onSelectContact"];
  selectedContactId?: number;
};

export default function SelectContact({
  eligibleFriends,
  ineligibleContacts,
  onSelectContact,
  selectedContactId,
}: Props) {
  return (
    <div className="act__contact-choice-method act__contact-choice-method--select-contact">
      <label
        className="act__contact-choice-label"
        htmlFor="js-targetCharacterId"
      >
        Select a contact:
        <select
          className="form__control form__control--no-border act__form-input"
          id="js-targetCharacterId"
          name="targetCharacterId"
          onChange={onSelectContact}
          value={selectedContactId}
        >
          <EligibleContacts eligibleFriends={eligibleFriends} />
        </select>
      </label>

      <IneligibleContacts ineligibleContacts={ineligibleContacts} />
    </div>
  );
}

SelectContact.displayName = "SelectContactContainer";

export function EligibleContacts({
  eligibleFriends,
}: {
  eligibleFriends: ApiCharacterFriend[];
}) {
  if (!eligibleFriends.length) {
    return (
      <option className="option--disabled-but-legible" disabled value="-1">
        No eligible contacts
      </option>
    );
  }

  return (
    <>
      {eligibleFriends.map(({ id, name, userName }) => (
        <option key={id} value={id}>
          {`${name} (${userName})`}
        </option>
      ))}
    </>
  );
}

EligibleContacts.displayName = "EligibleContacts";
