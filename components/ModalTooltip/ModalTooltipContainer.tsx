import React, { useCallback } from "react";

import ReactModal from "react-modal";

import { useDispatch } from "react-redux";

import { closeModalTooltip } from "actions/modalTooltip";

import ModalTooltipComponent from "components/ModalTooltip/ModalTooltipComponent";
import { ITooltipData } from "components/ModalTooltip/types";

import { useAppSelector } from "features/app/store";

export interface Props {
  disableTouchEvents?: boolean;
  modalIsOpen?: boolean;
  onRequestClose?: (e?: any) => void;
  tooltipData?: ITooltipData;
}

export default function ModalTooltip({
  disableTouchEvents,
  modalIsOpen,
  onRequestClose,
  tooltipData,
}: Props) {
  const dispatch = useDispatch();

  const stateModalIsOpen = useAppSelector(
    (state) => state.modalTooltip.modalIsOpen
  );
  const stateTooltipData = useAppSelector(
    (state) => state.modalTooltip.tooltipData
  );

  const preferredModalIsOpen =
    modalIsOpen === undefined ? stateModalIsOpen : modalIsOpen;
  const preferredTooltipData =
    tooltipData === undefined ? stateTooltipData : tooltipData;

  const handleRequestClose = useCallback(() => {
    // If we are connected to the store, then dispatch an action
    if (dispatch) {
      dispatch(closeModalTooltip());
    }

    // If we have an onRequestClose callback prop, then fire it
    if (onRequestClose) {
      onRequestClose();
    }
  }, [dispatch, onRequestClose]);

  return (
    <ReactModal
      isOpen={preferredModalIsOpen}
      onRequestClose={handleRequestClose}
      shouldCloseOnOverlayClick
      className="modal--tooltip-like__content"
      overlayClassName="modal--tooltip-like__overlay"
      style={{
        overlay: {
          touchAction: disableTouchEvents ? "none" : undefined,
        },
      }}
    >
      <ModalTooltipComponent
        {...preferredTooltipData}
        onRequestClose={handleRequestClose}
        disableTouchEvents={disableTouchEvents}
      />
    </ReactModal>
  );
}

ModalTooltip.displayName = "ModalTooltip";
