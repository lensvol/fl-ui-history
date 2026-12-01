import React, { useCallback, useState } from "react";

import Interactive from "react-interactive";

import Image from "components/Image";
import Modal from "components/Modal";
import TippyWrapper from "components/TippyWrapper";

import { useAppSelector } from "features/app/store";

import { ProfileHighlightType } from "services/ProfileService";

import { normalize } from "utils/stringFunctions";

interface Props {
  hasCurrentHighlight: boolean;
  highlightCategory: string;
  highlightType: ProfileHighlightType;
  isOpen: boolean;
  onChoose: (esId: number) => void;
  onRequestClose: () => void;
  onRequestDismiss: () => void;
}

export default function ProfileHighlightPicker({
  hasCurrentHighlight,
  highlightCategory,
  highlightType,
  isOpen,
  onChoose,
  onRequestClose,
  onRequestDismiss,
}: Props) {
  const [filterString, setFilterString] = useState("");

  const highlights = useAppSelector((state) => state.profile.highlights);

  const handleClick = useCallback(
    (highlightId: number) => {
      onChoose(highlightId);
      onRequestClose();
    },
    [onChoose, onRequestClose]
  );

  const handleFilterStringChange = useCallback((evt: any) => {
    setFilterString(evt.target.value);
  }, []);

  if (
    highlights === undefined ||
    highlights.options === undefined ||
    (highlights.options.length === 0 && !hasCurrentHighlight)
  ) {
    return null;
  }

  return (
    <Modal
      isOpen={isOpen}
      className="modal-dialog--highlight-picker"
      onRequestClose={onRequestDismiss}
    >
      <div className="highlight-picker">
        <h1 className="heading heading--3">
          Choose your {highlightCategory} Highlight
        </h1>

        <input
          className="form__control"
          placeholder="Search"
          type="text"
          value={filterString}
          onChange={handleFilterStringChange}
        />

        <div className="highlight-picker__items">
          {(highlightType === "Storyline"
            ? highlights.storyline
            : highlights.story) !== undefined && (
            <div
              className="icon icon--inventory highlight-picker__item no-highlight-option"
              key={0}
            >
              <Interactive as="span" aria-label="No highlight">
                <TippyWrapper
                  tooltipData={{
                    description: "No highlight",
                    name: "None",
                    smallButtons: [
                      {
                        action: () => handleClick(0),
                        label: "Flaunt",
                      },
                    ],
                  }}
                >
                  <span
                    className="highlight-select-none"
                    onClick={() => handleClick(0)}
                  >
                    No highlight
                  </span>
                </TippyWrapper>
              </Interactive>
            </div>
          )}

          {highlights.options
            .filter((highlight) => highlightType === highlight.type)
            .filter(
              (highlight) =>
                highlight.id !==
                (highlightType === "Storyline"
                  ? highlights.storyline?.id
                  : highlights.story?.id)
            )
            .filter(
              (highlight) =>
                normalize(highlight.name).indexOf(normalize(filterString)) >= 0
            )
            .map((highlight) => (
              <div
                className="icon icon--inventory highlight-picker__item"
                key={highlight.id}
              >
                <Image
                  alt={highlight.name}
                  height={190}
                  icon={highlight.image}
                  onClick={() => handleClick(highlight.id)}
                  style={{
                    cursor: "pointer",
                    imageRendering: "auto",
                  }}
                  tooltipData={{
                    description: highlight.description,
                    name: highlight.name,
                    smallButtons: [
                      {
                        action: () => handleClick(highlight.id),
                        label: "Flaunt",
                      },
                    ],
                  }}
                  type="small-poster"
                  width={164}
                />
              </div>
            ))}
        </div>
      </div>
    </Modal>
  );
}

ProfileHighlightPicker.displayName = "ProfileHighlightPicker";
