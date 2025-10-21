import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "./useRedux";
import {
  createProfile,
  fetchProfileById,
  fetchProfileByUserId,
  updateProfile,
  deleteProfile,
  clearError,
  clearCurrentProfile,
  setCurrentProfile,
} from "../store/profileSlice";
import { ProfileInput, UpdateProfileInput, Profile } from "../types";

export const useProfile = () => {
  const dispatch = useAppDispatch();
  const { profiles, currentProfile, loading, error } = useAppSelector(
    (state) => state.profile
  );

  const handleCreateProfile = useCallback(
    async (input: ProfileInput) => {
      const result = await dispatch(createProfile(input));
      return result.payload as Profile;
    },
    [dispatch]
  );

  const handleFetchProfileById = useCallback(
    async (id: number) => {
      const result = await dispatch(fetchProfileById(id));
      return result.payload as Profile;
    },
    [dispatch]
  );

  const handleFetchProfileByUserId = useCallback(
    async (userId: number) => {
      const result = await dispatch(fetchProfileByUserId(userId));
      return result.payload as Profile;
    },
    [dispatch]
  );

  const handleUpdateProfile = useCallback(
    async (id: number, input: UpdateProfileInput) => {
      const result = await dispatch(updateProfile({ id, input }));
      return result.payload as Profile;
    },
    [dispatch]
  );

  const handleDeleteProfile = useCallback(
    async (id: number) => {
      await dispatch(deleteProfile(id));
    },
    [dispatch]
  );

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleClearCurrentProfile = useCallback(() => {
    dispatch(clearCurrentProfile());
  }, [dispatch]);

  const handleSetCurrentProfile = useCallback(
    (profile: Profile) => {
      dispatch(setCurrentProfile(profile));
    },
    [dispatch]
  );

  return {
    profiles,
    currentProfile,
    loading,
    error,
    createProfile: handleCreateProfile,
    fetchProfileById: handleFetchProfileById,
    fetchProfileByUserId: handleFetchProfileByUserId,
    updateProfile: handleUpdateProfile,
    deleteProfile: handleDeleteProfile,
    clearError: handleClearError,
    clearCurrentProfile: handleClearCurrentProfile,
    setCurrentProfile: handleSetCurrentProfile,
  };
};
