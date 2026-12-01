import React, { useCallback, useState } from "react";

import ReactModal from "react-modal";

import Image from "components/Image";
import Loading from "components/Loading";

import { useAppSelector } from "features/app/store";

import { Highlight } from "services/ProfileService";

interface Props {
  highlightDetail?: Highlight;
  isOpen: boolean;
  onRequestClose: () => void;
}

export default function ProfileDetailModal({
  highlightDetail,
  isOpen,
  onRequestClose,
}: Props) {
  const highlights = useAppSelector((state) => state.profile.highlights);

  const [isPosterLoading, setIsPosterLoading] = useState(true);

  const onLoadPoster = useCallback(() => {
    setIsPosterLoading(false);
  }, []);

  if (
    highlights === undefined ||
    highlights.options === undefined ||
    highlights.options.length === 0
  ) {
    return null;
  }

  if (highlightDetail === undefined) {
    return null;
  }

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      shouldCloseOnOverlayClick
      shouldCloseOnEsc
      closeTimeoutMS={150}
      className={{
        base: "modal-dialog--highlight-detail",
        afterOpen: "modal-dialog--after-open",
        beforeClose: "modal-dialog--before-close",
      }}
      overlayClassName={{
        base: "modal-dialog__overlay",
        afterOpen: "modal-dialog__overlay--after-open",
        beforeClose: "modal-dialog__overlay--before-close",
      }}
      style={{
        overlay: {
          touchAction: undefined,
        },
        content: {
          touchAction: undefined,
        },
      }}
    >
      <div className="highlight-detail">
        <div
          style={{
            alignContent: "center",
            display: isPosterLoading ? "block" : "none",
            height: 650,
            width: 500,
          }}
        >
          <Loading small spinner />
        </div>

        <Image
          icon={highlightDetail.image}
          alt={highlightDetail.name}
          onLoad={onLoadPoster}
          type="poster"
          style={{
            cursor: "pointer",
            display: isPosterLoading ? "none" : "block",
            imageRendering: "auto",
          }}
        />
      </div>

      <div className="highlight-detail-caption">
        <div className="heading heading--3">{highlightDetail.name}</div>
        <div className="heading heading--4">{highlightDetail.description}</div>
      </div>
    </ReactModal>
  );
}

ProfileDetailModal.displayName = "ProfileDetailModal";
