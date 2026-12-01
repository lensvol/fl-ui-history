import React, { useCallback, useMemo } from "react";

import Image from "components/Image";
import Loading from "components/Loading";
import MediaLgUp from "components/Responsive/MediaLgUp";
import MediaMdDown from "components/Responsive/MediaMdDown";

import { Highlight, ProfileHighlightType } from "services/ProfileService";

type Props = {
  highlight?: Highlight;
  highlightType: ProfileHighlightType;
  isPosterLoading: boolean;
  onClickPoster: () => void;
  setIsPosterLoading: (b: boolean) => void;
};

export default function ProfileHighlight({
  highlight,
  highlightType,
  isPosterLoading,
  onClickPoster,
  setIsPosterLoading,
}: Props) {
  const highlightCategory = useMemo(() => {
    return highlightType === "ExceptionalStory"
      ? "Exceptional Story"
      : "Storyline";
  }, [highlightType]);

  const tooltipData = highlight
    ? {
        alt: highlight.name,
        description: highlight.description,
        name: highlight.name,
      }
    : {
        description: undefined,
        name: highlightCategory,
        secondaryDescription:
          highlightType === "ExceptionalStory"
            ? "Showcase your favourite Exceptional Story! " +
              "Released monthly to our Exceptional Friend subscribers, " +
              "Exceptional Stories can also be purchased on the Fate page. " +
              "Reunion, a free story, is available to all players who&rsquo;ve sufficiently advanced in the " +
              "Making Your Name storylines."
            : "Celebrate a moment of consequence! " +
              "Available for those who have completed their ambition, participated in seasonal events, " +
              "or completed other significant storylines.",
      };

  const onLoadPoster = useCallback(() => {
    setIsPosterLoading(false);
  }, [setIsPosterLoading]);

  return (
    <div data-quality-id={highlight?.id} className="highlight-item-container">
      {highlight ? (
        <>
          <div
            className="highlight-item"
            style={{
              display: isPosterLoading ? "block" : "none",
            }}
          >
            <Loading small spinner />
          </div>

          <MediaLgUp>
            <Image
              alt={highlight.name}
              className="highlight-item"
              defaultCursor
              icon={highlight.image ?? "black"}
              onClick={onClickPoster}
              onLoad={onLoadPoster}
              style={{
                display: isPosterLoading ? "none" : "block",
              }}
              tooltipData={tooltipData}
              type="small-poster"
            />
          </MediaLgUp>

          <MediaMdDown>
            <Image
              alt={highlight.name}
              className="highlight-item"
              defaultCursor
              icon={highlight.image ?? "black"}
              onClick={onClickPoster}
              onLoad={onLoadPoster}
              style={{
                display: isPosterLoading ? "none" : "block",
              }}
              type="small-poster"
            />
          </MediaMdDown>
        </>
      ) : (
        <>
          <div
            className="highlight-item"
            style={{
              display: isPosterLoading ? "block" : "none",
            }}
          >
            <Loading small spinner />
          </div>

          <Image
            alt={highlightCategory}
            className="highlight-item"
            defaultCursor
            icon="blank"
            onClick={onClickPoster}
            onLoad={onLoadPoster}
            style={{
              display: isPosterLoading ? "none" : "block",
            }}
            tooltipData={tooltipData}
            type="icon"
          />
        </>
      )}
    </div>
  );
}

ProfileHighlight.displayName = "ProfileHighlight";
