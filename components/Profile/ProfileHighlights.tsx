import React, { useCallback, useState } from "react";

import { useDispatch } from "react-redux";

import pickHighlight from "actions/profile/pickHighlight";

import ProfileDetailModal from "components/Profile/ProfileDetailModal";
import ProfileHighlight from "components/Profile/ProfileHighlight";
import ProfileHighlightPicker from "components/Profile/ProfileHighlightPicker";
import EditToggle from "components/TheySay/EditToggle";

import { useAppSelector } from "features/app/store";

import { Highlight, ProfileHighlightType } from "services/ProfileService";

export default function ProfileHighlights() {
  const highlights = useAppSelector((s) => s.profile.highlights);
  const isLoggedInUsersProfile = useAppSelector(
    (s) => s.profile.isLoggedInUsersProfile
  );

  const dispatch = useDispatch();

  const [isHighlightPickerOpen, setIsHighlightPickerOpen] = useState(false);
  const [isHighlightDetailOpen, setIsHighlightDetailOpen] = useState(false);
  const [highlightType, setHighlightType] =
    useState<ProfileHighlightType>("ExceptionalStory");
  const [highlightDetail, setHighlightDetail] = useState<Highlight | undefined>(
    undefined
  );
  const [isESPosterLoading, setIsESPosterLoading] = useState(
    highlights?.story !== undefined
  );
  const [isStoryPosterLoading, setIsStoryPosterLoading] = useState(
    highlights?.storyline !== undefined
  );

  const handleOpenExceptionalStoryPicker = useCallback(() => {
    setHighlightType("ExceptionalStory");
    setIsHighlightPickerOpen(true);
  }, []);

  const handleOpenStorylinePicker = useCallback(() => {
    setHighlightType("Storyline");
    setIsHighlightPickerOpen(true);
  }, []);

  const handleRequestClosePicker = useCallback(() => {
    if (highlightType === "ExceptionalStory") {
      setIsESPosterLoading(true);
    } else {
      setIsStoryPosterLoading(true);
    }

    setIsHighlightPickerOpen(false);
  }, [highlightType]);

  const handleRequestDismissPicker = useCallback(() => {
    if (highlightType === "ExceptionalStory") {
      setIsESPosterLoading(false);
    } else {
      setIsStoryPosterLoading(false);
    }

    setIsHighlightPickerOpen(false);
  }, [highlightType]);

  const handleChoose = useCallback(
    (highlightId: number) => {
      dispatch(pickHighlight(highlightId, highlightType));
    },
    [dispatch, highlightType]
  );

  const handleOpenExceptionalStoryDetail = useCallback(() => {
    if (highlights === undefined || highlights.story === undefined) {
      return;
    }

    setHighlightDetail(highlights.story);
    setIsHighlightDetailOpen(true);
  }, [highlights]);

  const handleOpenStorylineDetail = useCallback(() => {
    if (highlights === undefined || highlights.storyline === undefined) {
      return;
    }

    setHighlightDetail(highlights.storyline);
    setIsHighlightDetailOpen(true);
  }, [highlights]);

  const handleRequestCloseDetail = useCallback(() => {
    setHighlightDetail(undefined);
    setIsHighlightDetailOpen(false);
  }, []);

  // if (highlights?.options === undefined || highlights.options.length === 0) {
  //   return null;
  // }

  // if (!isLoggedInUsersProfile && highlights.story === undefined && highlights.storyline === undefined) {
  //   return null;
  // }

  return (
    <>
      <div />

      <div className="profile__inventory-header">
        <h3 className="heading heading--2">Highlights</h3>
      </div>

      <div>
        <div className="highlight__body">
          {/* {(highlights.story || (isLoggedInUsersProfile && highlights.options.length > 0)) && (
        )} */}
          <ProfileHighlight
            highlight={highlights?.story}
            highlightType="ExceptionalStory"
            isPosterLoading={isESPosterLoading}
            onClickPoster={handleOpenExceptionalStoryDetail}
            setIsPosterLoading={setIsESPosterLoading}
          />

          {/* {(highlights.storyline || (isLoggedInUsersProfile && highlights.options.length > 0)) && (
        )} */}
          <ProfileHighlight
            highlight={highlights?.storyline}
            highlightType="Storyline"
            isPosterLoading={isStoryPosterLoading}
            onClickPoster={handleOpenStorylineDetail}
            setIsPosterLoading={setIsStoryPosterLoading}
          />
        </div>

        <div className="highlight__controls">
          {isLoggedInUsersProfile &&
            (highlights?.story || (highlights?.options?.length ?? 0) > 0) && (
              <EditToggle
                isEditing={false}
                onClick={handleOpenExceptionalStoryPicker}
              />
            )}

          {isLoggedInUsersProfile &&
            (highlights?.storyline ||
              (highlights?.options?.length ?? 0) > 0) && (
              <EditToggle
                isEditing={false}
                onClick={handleOpenStorylinePicker}
              />
            )}
        </div>
      </div>

      <div />

      <ProfileHighlightPicker
        hasCurrentHighlight={
          highlightType === "ExceptionalStory"
            ? highlights?.story !== undefined
            : highlights?.storyline !== undefined
        }
        highlightCategory={
          highlightType === "ExceptionalStory"
            ? "Exceptional Story"
            : "Storyline"
        }
        highlightType={highlightType}
        isOpen={isHighlightPickerOpen}
        onChoose={handleChoose}
        onRequestClose={handleRequestClosePicker}
        onRequestDismiss={handleRequestDismissPicker}
      />

      <ProfileDetailModal
        highlightDetail={highlightDetail}
        isOpen={isHighlightDetailOpen}
        onRequestClose={handleRequestCloseDetail}
      />
    </>
  );
}

ProfileHighlights.displayName = "ProfileHighlights";
