import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "./useRedux";
import {
  registerUser,
  login,
  logout,
  clearError,
  fetchAllUsers,
  fetchUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../store/authSlice";
import { UserInput, UpdateUserInput } from "../types";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, users, isAuthenticated, loading, error } = useAppSelector(
    (state) => state.auth,
  );

  const register = useCallback(
    async (input: UserInput) => {
      const result = await dispatch(registerUser(input));
      return result;
    },
    [dispatch],
  );

  const signIn = useCallback(
    async (email: string, password: string) => {
      const result = await dispatch(login({ email, password }));
      return result;
    },
    [dispatch],
  );

  const signOut = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const getAllUsers = useCallback(async () => {
    const result = await dispatch(fetchAllUsers());
    return result;
  }, [dispatch]);

  const getUserById = useCallback(
    async (id: number) => {
      const result = await dispatch(fetchUserById(id));
      return result;
    },
    [dispatch],
  );

  const addUser = useCallback(
    async (input: UserInput) => {
      const result = await dispatch(createUser(input));
      return result;
    },
    [dispatch],
  );

  const editUser = useCallback(
    async (id: number, input: UpdateUserInput) => {
      const result = await dispatch(updateUser({ id, input }));
      return result;
    },
    [dispatch],
  );

  const removeUser = useCallback(
    async (id: number) => {
      const result = await dispatch(deleteUser(id));
      return result;
    },
    [dispatch],
  );

  return {
    user,
    users,
    isAuthenticated,
    loading,
    error,
    register,
    signIn,
    signOut,
    clearAuthError,
    getAllUsers,
    getUserById,
    addUser,
    editUser,
    removeUser,
  };
};
