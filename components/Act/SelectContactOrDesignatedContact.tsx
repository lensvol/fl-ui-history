import React from "react";

import ActContext from "components/Act/ActContext";
import AddContact from "components/Act/AddContact";
import DesignatedContact from "components/Act/DesignatedContact";
import QualityRequirements from "components/Act/QualityRequirements";
import SelectContact from "components/Act/SelectContact";

import { ApiCharacterFriend } from "services/StoryletService";

interface Props {
  designatedFriend?: {
    name: string;
  };
  eligibleFriends?: ApiCharacterFriend[];
  isFetchingIneligibleContacts: boolean;
}

export default function SelectContactOrDesignatedContact({
  designatedFriend,
  eligibleFriends,
  isFetchingIneligibleContacts,
}: Props) {
  if (designatedFriend) {
    return <DesignatedContact />;
  }

  if (isFetchingIneligibleContacts) {
    return null;
  }

  return (
    <ActContext.Consumer>
      {({
        ineligibleContacts,
        onAddContact,
        onSelectContact,
        selectedContactId,
      }) => (
        <>
          <h2 className="heading heading--2">Invite a contact</h2>

          <QualityRequirements />

          <div className="act__contact-choice-methods">
            <SelectContact
              eligibleFriends={eligibleFriends ?? []}
              ineligibleContacts={ineligibleContacts}
              onSelectContact={onSelectContact}
              selectedContactId={selectedContactId}
            />

            <AddContact onAddContact={onAddContact} />
          </div>
        </>
      )}
    </ActContext.Consumer>
  );
}

SelectContactOrDesignatedContact.displayName =
  "SelectContactOrDesignatedContact";
