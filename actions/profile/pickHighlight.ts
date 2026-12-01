import { ActionCreator } from "@reduxjs/toolkit";

import { handleVersionMismatch } from "actions/versionSync";

import {
  PICK_HIGHLIGHT_FAILURE,
  PICK_HIGHLIGHT_REQUESTED,
  PICK_HIGHLIGHT_SUCCESS,
} from "actiontypes/profile";

import { Success } from "services/BaseMonadicService";
import { VersionMismatch } from "services/BaseService";
import ProfileService, {
  HighlightsResponse,
  ProfileHighlightType,
  IProfileService,
} from "services/ProfileService";

type PickHighlightRequested = {
  type: typeof PICK_HIGHLIGHT_REQUESTED;
};

type PickHighlightFailure = {
  type: typeof PICK_HIGHLIGHT_FAILURE;
};

type PickHighlightSuccess = {
  type: typeof PICK_HIGHLIGHT_SUCCESS;
  payload: HighlightsResponse;
};

export type PickHighlightActions =
  PickHighlightFailure | PickHighlightRequested | PickHighlightSuccess;

export default pickHighlight(new ProfileService());

function pickHighlight(service: IProfileService) {
  return (id: number, type: ProfileHighlightType) =>
    async (dispatch: Function) => {
      dispatch(pickHighlightRequest());

      try {
        const response = await service.pickHighlight(id, type);

        if (response instanceof Success) {
          dispatch(pickHighlightSuccess(response.data));

          return response.data;
        }

        throw response;
      } catch (error) {
        if (error instanceof VersionMismatch) {
          dispatch(handleVersionMismatch(error));

          return error;
        }

        dispatch(pickHighlightFailure());

        throw error;
      }
    };
}

const pickHighlightRequest: ActionCreator<PickHighlightRequested> = () => ({
  type: PICK_HIGHLIGHT_REQUESTED,
});

const pickHighlightSuccess: ActionCreator<PickHighlightSuccess> = (
  response: HighlightsResponse
) => ({
  type: PICK_HIGHLIGHT_SUCCESS,
  payload: response,
});

const pickHighlightFailure: ActionCreator<PickHighlightFailure> = () => ({
  type: PICK_HIGHLIGHT_FAILURE,
});
