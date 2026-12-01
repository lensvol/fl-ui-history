import React, { useCallback } from "react";

import ContactItem from "components/Contacts/components/ContactItem";

import { IContact } from "features/contacts";

interface Props {
  children?: React.ReactNode;
  contacts?: IContact[];
  filterString: string;
  onBlock: (arg: IContact) => unknown;
  onDelete: (arg: IContact) => unknown;
}

export default function ContactList({
  children,
  contacts,
  filterString,
  onBlock,
  onDelete,
}: Props) {
  const filterFn = useCallback(
    (c: any) => {
      return (
        !c.userName ||
        c.userName.toLowerCase().indexOf(filterString.toLowerCase()) >= 0
      );
    },
    [filterString]
  );

  const visibleContacts =
    contacts === undefined ? [] : contacts.filter(filterFn);

  return (
    <ul
      className="account__contact-list"
      style={{
        marginBottom: 40,
      }}
    >
      {visibleContacts.map((contact) => (
        <ContactItem
          key={contact.id}
          blockContact={() => onBlock(contact)}
          data={contact}
          deleteContact={() => onDelete(contact)}
        />
      ))}

      {children}
    </ul>
  );
}

ContactList.displayName = "ContactList";
