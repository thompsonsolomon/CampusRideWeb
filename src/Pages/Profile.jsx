
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../Helpers/firebase";

import { onAuthStateChanged, reload } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import {
  FaUser,
  FaGraduationCap,
  FaShieldAlt,
  FaWallet,
  FaCreditCard,
  FaMapMarkerAlt,
  FaBell,
  FaHeadset,
  FaFileAlt,
  FaTimes,
} from "react-icons/fa";

import ProfileCard from "../components/Screens/Profile/ProfileCard";
import ProfileSection from "../components/Screens/Profile/ProfileSection";
import ProfileMenu from "../components/Screens/Profile/ProfileMenu";
import ProfileForm from "../components/Screens/Profile/ProfileForm";
import ResponsiveHeader from "../components/common/ResponsiveHeader";
import AccountActions from "../components/Screens/Profile/AccountActions";

export default function Profile() {
  const navigate = useNavigate();

  const [showEdit, setShowEdit] = useState(false);

  const [emailVerified, setEmailVerified] = useState(false);
  const [verificationStatus, setVerificationStatus] =
    useState("not_submitted");

  const [checkingVerification, setCheckingVerification] = useState(true);

  // Load verification status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setCheckingVerification(false);
        return;
      }

      try {
        await reload(currentUser);
        setEmailVerified(currentUser.emailVerified);

        const verificationRef = doc(
          db,
          "studentVerifications",
          currentUser.uid
        );

        const verificationSnap = await getDoc(verificationRef);

        if (verificationSnap.exists()) {
          setVerificationStatus(
            verificationSnap.data().status || "not_submitted"
          );
        } else {
          setVerificationStatus("not_submitted");
        }
      } catch (error) {
        console.error("Profile verification loading error:", error);
      } finally {
        setCheckingVerification(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const studentStatusLabels = {
    not_submitted: "Not submitted",
    pending: "Under review",
    approved: "Verified",
    rejected: "Rejected",
  };

  const studentStatus =
    studentStatusLabels[verificationStatus] || "Not submitted";

  const verificationDescription = checkingVerification
    ? "Checking your verification status..."
    : `Email: ${emailVerified ? "Verified" : "Unverified"} · Student: ${studentStatus}`;

  return (
    <div className="w-full min-h-screen bg-[#FDFBFE]">
      <main className="w-full max-w-[850px] mx-auto px-5 sm:px-7 pt-7 pb-[135px]">

        {/* Page Heading */}
        <div className="mb-6">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#7A3A7D]">
            Your account
          </p>

          <h1 className="text-[26px] font-extrabold text-[#241C26] mt-1">
            My Profile
          </h1>

          <p className="text-[12px] text-gray-500 mt-1">
            Manage your account, preferences and personal details.
          </p>
        </div>

        {/* Profile Header */}
        <div className="mb-7">
          <ProfileCard onEdit={() => setShowEdit(true)} />
        </div>

        <div className="space-y-7">

          {/* Account Information */}
          <ProfileSection title="Account Information">
            <ProfileMenu
              icon={FaUser}
              title="Personal Information"
              description="Name, phone number, email and gender"
              onClick={() => setShowEdit(true)}
            />

            <ProfileMenu
              icon={FaGraduationCap}
              title="Campus Information"
              description="University, faculty, department and student ID"
              onClick={() => navigate("/campus-information")}
            />

            <ProfileMenu
              icon={FaShieldAlt}
              title="Verification"
              description={verificationDescription}
              onClick={() => navigate("/verification")}
            />
          </ProfileSection>

          {/* Payments and Wallet */}
          <ProfileSection title="Payments & Wallet">
            <ProfileMenu
              icon={FaWallet}
              title="My Wallet"
              description="Balance, funding and transaction history"
              onClick={() => navigate("/wallet")}
            />

            <ProfileMenu
              icon={FaCreditCard}
              title="Payment Methods"
              description="Manage your saved payment methods"
              onClick={() => navigate("/payment-methods")}
            />
          </ProfileSection>

          {/* Preferences and Support */}
          <ProfileSection title="Preferences & Support">
            <ProfileMenu
              icon={FaMapMarkerAlt}
              title="Saved Locations"
              description="Home, hostel and favourite places"
              onClick={() => navigate("/saved-locations")}
            />

            <ProfileMenu
              icon={FaBell}
              title="Notifications"
              description="Manage ride and payment alerts"
              onClick={() => navigate("/notifications")}
            />

            <ProfileMenu
              icon={FaHeadset}
              title="Help & Support"
              description="Get assistance with your rides"
              onClick={() => navigate("/support")}
            />

            <ProfileMenu
              icon={FaFileAlt}
              title="Terms & Privacy"
              description="Read our policies and app information"
              onClick={() => navigate("/terms")}
            />
          </ProfileSection>

          {/* Account Actions */}
          <AccountActions />

          <p className="text-center text-[10px] text-gray-400 pt-1">
            Campus Ride · Your campus, your journey.
          </p>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {showEdit && (
        <div
          className="fixed inset-0 z-[100] bg-[#241C26]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowEdit(false);
          }}
        >
          <div className="relative w-full max-w-[550px] max-h-[90dvh] overflow-y-auto rounded-[24px] bg-[#FDFBFE]">

            <div className="sticky top-0 z-10 flex items-center justify-between bg-white border-b border-[#F0E8F3] px-5 py-4 rounded-t-[24px]">
              <div>
                <h2 className="text-[16px] font-extrabold text-[#241C26]">
                  Edit Profile
                </h2>

                <p className="text-[10px] text-gray-400 mt-0.5">
                  Update your personal details
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowEdit(false)}
                aria-label="Close edit profile"
                className="w-9 h-9 rounded-full bg-[#F3E9FA] text-[#4A0E4E] flex items-center justify-center"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-3 sm:p-5">
              <ProfileForm />
            </div>
          </div>
        </div>
      )}

      <ResponsiveHeader />
    </div>
  );
}
