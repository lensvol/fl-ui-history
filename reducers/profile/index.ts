import { HighlightsActions } from "actions/profile/fetchHighlights";
import { FetchProfileActions } from "actions/profile/fetchProfile";
import { PickHighlightActions } from "actions/profile/pickHighlight";
import { ShareContentActions } from "actions/profile/shareContent";
import { UpdateDescriptionActions } from "actions/profile/updateDescription";

import {
  FETCH_HIGHLIGHTS_FAILURE,
  FETCH_HIGHLIGHTS_REQUESTED,
  FETCH_HIGHLIGHTS_SUCCESS,
  FETCH_PROFILE_FAILURE,
  FETCH_PROFILE_REQUESTED,
  FETCH_PROFILE_SUCCESS,
  PICK_HIGHLIGHT_FAILURE,
  PICK_HIGHLIGHT_REQUESTED,
  PICK_HIGHLIGHT_SUCCESS,
  SHARE_CONTENT_FAILURE,
  SHARE_CONTENT_REQUESTED,
  SHARE_CONTENT_SUCCESS,
  UPDATE_DESCRIPTION_FAILURE,
  UPDATE_DESCRIPTION_REQUESTED,
  UPDATE_DESCRIPTION_SUCCESS,
} from "actiontypes/profile";

import {
  ApiSharedContent,
  HighlightsResponse,
  IProfileCharacter,
} from "services/ProfileService";

import { AreaWithNestedJsonInfo } from "types/map";
import { IQuality } from "types/qualities";

export interface IProfileState {
  characterName?: string;
  currentArea?: AreaWithNestedJsonInfo;
  description?: string;
  hasFavouredOutfit?: boolean;
  highlights?: HighlightsResponse;
  isFetching: boolean;
  isLoggedInUsersProfile: boolean;
  isSharing: boolean;
  mantelpieceItem?: IQuality;
  outfitName?: string;
  profileBanner?: string;
  profileCharacter?: IProfileCharacter;
  profileDescription?: string;
  profileName?: string;
  scrapbookStatus?: IQuality;
  sharedContent: ApiSharedContent[];
  standardEquipped?: {
    possessions: IQuality[];
  };
}

const INITIAL_STATE: IProfileState = {
  characterName: undefined,
  currentArea: undefined,
  description: undefined,
  hasFavouredOutfit: undefined,
  highlights: undefined,
  isFetching: false,
  isLoggedInUsersProfile: false,
  isSharing: false,
  mantelpieceItem: undefined,
  outfitName: undefined,
  profileBanner: undefined,
  profileCharacter: undefined,
  profileDescription: undefined,
  profileName: undefined,
  scrapbookStatus: undefined,
  sharedContent: [],
  standardEquipped: undefined,
};

type ProfileActions =
  | HighlightsActions
  | FetchProfileActions
  | PickHighlightActions
  | ShareContentActions
  | UpdateDescriptionActions;

export default function reducer(state = INITIAL_STATE, action: ProfileActions) {
  switch (action.type) {
    case FETCH_HIGHLIGHTS_REQUESTED:
    case FETCH_PROFILE_REQUESTED:
    case PICK_HIGHLIGHT_REQUESTED:
      return {
        ...state,
        isFetching: true,
      };

    case FETCH_HIGHLIGHTS_FAILURE:
    case FETCH_PROFILE_FAILURE:
    case PICK_HIGHLIGHT_FAILURE:
      return {
        ...state,
        isFetching: false,
      };

    case FETCH_PROFILE_SUCCESS:
      return {
        ...state,
        isFetching: false,
        characterName: action.payload.characterName,
        currentArea: action.payload.currentArea,
        hasFavouredOutfit: action.payload.hasFavouredOutfit,
        isLoggedInUsersProfile: action.payload.isLoggedInUsersProfile,
        outfitName: action.payload.outfitName,
        profileBanner: action.payload.profileBanner,
        profileCharacter: action.payload.profileCharacter,
        profileDescription: action.payload.profileDescription,
        profileName: action.payload.profileName,
        standardEquipped: action.payload.standardEquippedPossessions,
      };

    case SHARE_CONTENT_REQUESTED:
      return {
        ...state,
        isSharing: true,
      };

    case SHARE_CONTENT_FAILURE:
    case SHARE_CONTENT_SUCCESS:
      return {
        ...state,
        isSharing: false,
      };

    case UPDATE_DESCRIPTION_SUCCESS: {
      if (!state.profileCharacter) {
        console.error(
          "Tried to update profile description for an undefined user"
        );

        return state;
      }

      return {
        ...state,
        profileCharacter: {
          ...state.profileCharacter,
          description: action.payload.description,
        },
      };
    }

    case FETCH_HIGHLIGHTS_SUCCESS:
    case PICK_HIGHLIGHT_SUCCESS:
      return {
        ...state,
        highlights: action.payload,
      };

    case UPDATE_DESCRIPTION_FAILURE:
    case UPDATE_DESCRIPTION_REQUESTED:
    default:
      return state;
  }
}
