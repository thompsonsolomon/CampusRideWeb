
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAuth,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  deleteUser,
} from "firebase/auth";

import {
  FaLock,
  FaSignOutAlt,
  FaTrash,
  FaTimes,
  FaSpinner,
} from "react-icons/fa";

import { useAuth } from "../../../contexts/AuthContext";
import ProfileSection from "./ProfileSection";
import ProfileMenu from "./ProfileMenu";

export default function AccountActions() {
  const navigate = useNavigate();
  const { user, firebaseUser } = useAuth();

  const [modal, setModal] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deleteConfirmation, setDeleteConfirmation] = useState("");

  const resetFields = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setDeleteConfirmation("");
    setError("");
  };

  const closeModal = () => {
    if (busy) return;
    setModal(null);
    resetFields();
  };

  const openModal = (type) => {
    setNotice("");
    resetFields();
    setModal(type);
  };

  const reauthenticate = async (password) => {
    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (!currentUser || !currentUser.email) {
      throw new Error("Please sign in again before continuing.");
    }

    const credential = EmailAuthProvider.credential(
      currentUser.email,
      password
    );

    await reauthenticateWithCredential(currentUser, credential);

    return currentUser;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < 6) {
      setError("Your new password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Your new passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("Your new password must be different.");
      return;
    }

    try {
      setBusy(true);

      const currentUser = await reauthenticate(currentPassword);

      await updatePassword(currentUser, newPassword);

      setModal(null);
      resetFields();
      setNotice("Your password has been changed successfully.");
    } catch (err) {
      console.error("Password change error:", err);

      if (err.code === "auth/wrong-password" ||
          err.code === "auth/invalid-credential") {
        setError("Your current password is incorrect.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");
      } else if (err.code === "auth/requires-recent-login") {
        setError("Please sign in again before changing your password.");
      } else {
        setError(err.message || "Unable to change your password.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to log out of Campus Ride?"
    );

    if (!confirmed) return;

    try {
      setBusy(true);
      await signOut(getAuth());
      navigate("/auth/login", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);
      setNotice("Unable to log out. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setError("");

    if (deleteConfirmation !== "DELETE") {
      setError('Please type "DELETE" to confirm.');
      return;
    }

    try {
      setBusy(true);

      const currentUser = await reauthenticate(currentPassword);

      await deleteUser(currentUser);

      navigate("/auth/login", { replace: true });
    } catch (err) {
      console.error("Account deletion error:", err);

      if (err.code === "auth/wrong-password" ||
          err.code === "auth/invalid-credential") {
        setError("Your password is incorrect.");
      } else if (err.code === "auth/requires-recent-login") {
        setError("Please sign in again before deleting your account.");
      } else {
        setError(err.message || "Unable to delete your account.");
      }
    } finally {
      setBusy(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#EADDEE] bg-white px-4 py-3 text-sm text-[#241C26] outline-none focus:border-[#7A3A7D] transition";

  return (
    <>
      <ProfileSection title="Account Actions">
        <ProfileMenu
          icon={FaLock}
          title="Change Password"
          description="Update your account password"
          onClick={() => openModal("password")}
        />

        <ProfileMenu
          icon={FaSignOutAlt}
          title="Log Out"
          description="Sign out of your Campus Ride account"
          onClick={handleLogout}
        />

        <ProfileMenu
          icon={FaTrash}
          title="Delete Account"
          description="Permanently delete your account"
          danger
          onClick={() => openModal("delete")}
        />
      </ProfileSection>

      {notice && (
        <div className="mt-3 rounded-xl bg-green-50 px-4 py-3 text-xs font-medium text-green-700">
          {notice}
        </div>
      )}

      {modal && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#241C26]/60 backdrop-blur-sm p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-[430px] max-h-[90dvh] overflow-y-auto rounded-[24px] bg-[#FDFBFE] shadow-xl">
            <div className="flex items-center justify-between border-b border-[#F0E8F3] bg-white px-5 py-4">
              <div>
                <h2 className="text-[16px] font-extrabold text-[#241C26]">
                  {modal === "password"
                    ? "Change Password"
                    : "Delete Account"}
                </h2>
                <p className="mt-1 text-[10px] text-gray-400">
                  {modal === "password"
                    ? "Keep your account secure."
                    : "This action cannot be undone."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={busy}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3E9FA] text-[#4A0E4E] disabled:opacity-50"
              >
                <FaTimes />
              </button>
            </div>

            <form
              onSubmit={
                modal === "password"
                  ? handleChangePassword
                  : handleDeleteAccount
              }
              className="space-y-4 p-5"
            >
              {modal === "password" ? (
                <>
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#241C26]">
                      Current Password
                    </label>
                    <input
                      type="password"
                      autoComplete="current-password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#241C26]">
                      New Password
                    </label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#241C26]">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className={inputClass}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                    <p className="text-sm font-bold text-red-600">
                      Are you absolutely sure?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-red-500">
                      Your Campus Ride login account will be permanently
                      deleted. Your existing Firestore records will not
                      be deleted in this initial implementation.
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#241C26]">
                      Account Password
                    </label>
                    <input
                      type="password"
                      autoComplete="current-password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter your password"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#241C26]">
                      Type DELETE to confirm
                    </label>
                    <input
                      type="text"
                      required
                      value={deleteConfirmation}
                      onChange={(e) =>
                        setDeleteConfirmation(e.target.value)
                      }
                      placeholder="Type DELETE"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-xs text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white transition disabled:opacity-60 ${
                  modal === "delete"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-[#4A0E4E] hover:bg-[#7A3A7D]"
                }`}
              >
                {busy ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Please wait...
                  </>
                ) : modal === "password" ? (
                  "Update Password"
                ) : (
                  "Permanently Delete Account"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
