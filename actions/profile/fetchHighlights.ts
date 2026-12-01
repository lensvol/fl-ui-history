import { ActionCreator } from "@reduxjs/toolkit";

import { handleVersionMismatch } from "actions/versionSync";

import {
  FETCH_HIGHLIGHTS_FAILURE,
  FETCH_HIGHLIGHTS_REQUESTED,
  FETCH_HIGHLIGHTS_SUCCESS,
} from "actiontypes/profile";

import { Success } from "services/BaseMonadicService";
import { VersionMismatch } from "services/BaseService";
import ProfileService, {
  HighlightsResponse,
  IProfileService,
} from "services/ProfileService";

type FetchHighlightsArg = {
  characterName: string;
};

type HighlightsRequested = {
  type: typeof FETCH_HIGHLIGHTS_REQUESTED;
};

type HighlightsFailure = {
  type: typeof FETCH_HIGHLIGHTS_FAILURE;
};

type HighlightsSuccess = {
  type: typeof FETCH_HIGHLIGHTS_SUCCESS;
  payload: HighlightsResponse;
};

export type HighlightsActions =
  HighlightsFailure | HighlightsRequested | HighlightsSuccess;

export default fetchHighlights(new ProfileService());

function fetchHighlights(service: IProfileService) {
  return ({ characterName }: FetchHighlightsArg) =>
    async (dispatch: Function) => {
      dispatch(fetchHighlightsRequest());

      try {
        const response = await service.fetchHighlights(characterName);

        if (response instanceof Success) {
          dispatch(fetchHighlightsSuccess(response.data));

          return response.data;
        }

        throw response;
      } catch (error) {
        if (error instanceof VersionMismatch) {
          dispatch(handleVersionMismatch(error));

          return error;
        }

        dispatch(fetchHighlightsFailure());

        throw error;
      }
    };
}

const fetchHighlightsRequest: ActionCreator<HighlightsRequested> = () => ({
  type: FETCH_HIGHLIGHTS_REQUESTED,
});

const fetchHighlightsSuccess: ActionCreator<HighlightsSuccess> = (
  response: HighlightsResponse
) => ({
  type: FETCH_HIGHLIGHTS_SUCCESS,
  payload: response,
});

const fetchHighlightsFailure: ActionCreator<HighlightsFailure> = () => ({
  type: FETCH_HIGHLIGHTS_FAILURE,
});
