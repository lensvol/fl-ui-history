import React, { useCallback, useState } from "react";

import Buttonlet from "components/Buttonlet";
import Modal from "components/Modal";

import { IContact } from "features/contacts";

type Props = {
  blockContact: () => void;
  data: IContact;
  deleteContact: () => void;
};

export default function ContactItem({
  blockContact,
  data,
  deleteContact,
}: Props) {
  const [modalIsOpen, setModalIsOpen] = useState(false);

  const showModal = useCallback(() => {
    setModalIsOpen(true);
  }, []);

  const handleRequestClose = useCallback(() => {
    setModalIsOpen(false);
  }, []);

  const blockAndClose = useCallback(() => {
    blockContact();
    handleRequestClose();
  }, [blockContact, handleRequestClose]);

  return (
    <>
      <li className="account__contact">
        <span>{data.userName}</span>

        <Buttonlet
          local
          onClick={deleteContact}
          showModalTooltipOnTouch={true}
          tooltipData={{
            description: `Remove ${data.userName} from contacts`,
            smallButtons: [
              {
                label: "Remove",
                action: () => deleteContact(),
              },
            ],
          }}
          type="delete-contact"
        />

        <Buttonlet
          classNames={{
            containerClassName: "buttonlet-block-container",
            circleClassName: "buttonlet-block",
          }}
          local
          onClick={showModal}
          showModalTooltipOnTouch={true}
          tooltipData={{
            description: `Block ${data.userName} from contacting you`,
            smallButtons: [
              {
                label: "Block",
                action: () => blockContact(),
              },
            ],
          }}
          type="block-contact"
        />
      </li>

      <Modal isOpen={modalIsOpen} onRequestClose={handleRequestClose}>
        <div>
          <h2 className="heading heading--2 heading--inverse">
            Block this user?
          </h2>
          <hr />
          <div className="modal__body">
            <p>Are you sure you want to block {data.userName}?</p>
          </div>
          <div className="buttons">
            <button
              className="button button--primary"
              disabled={false}
              onClick={blockAndClose}
              type="button"
            >
              Block
            </button>
            <button
              className="button button--primary"
              disabled={false}
              onClick={handleRequestClose}
              type="button"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

ContactItem.displayName = "ContactItem";
