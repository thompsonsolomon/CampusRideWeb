
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../Helpers/firebase";

import { onAuthStateChanged, reload } from "firebase/auth";

import {
  doc,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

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
  FaCar,
  FaCheckCircle,
  FaClock,
  FaArrowRight,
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
  const [showDriverModal, setShowDriverModal] = useState(false);

  const [emailVerified, setEmailVerified] = useState(false);
  const [verificationStatus, setVerificationStatus] =
    useState("not_submitted");

  const [checkingVerification, setCheckingVerification] = useState(true);

  // User and driver information
  const [userProfile, setUserProfile] = useState(null);
  const driverRequestStatus = userProfile?.driverStatus || "not_applied";

  const [submittingDriverRequest, setSubmittingDriverRequest] =
    useState(false);

  const [driverRequestError, setDriverRequestError] = useState("");

  // Listen to users/{uid} for profile and driver status, plus student verification.
  useEffect(() => {
    let unsubscribeUser = null;
    let unsubscribeStudentVerification = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      // Remove previous listeners
      if (unsubscribeUser) unsubscribeUser();
      if (unsubscribeStudentVerification) unsubscribeStudentVerification();

      unsubscribeUser = null;
      unsubscribeStudentVerification = null;

      if (!currentUser) {
        setUserProfile(null);
        setVerificationStatus("not_submitted");
        setEmailVerified(false);
        setCheckingVerification(false);
        return;
      }

      setCheckingVerification(true);

      try {
        await reload(currentUser);
        setEmailVerified(currentUser.emailVerified);
      } catch (error) {
        console.error("Unable to refresh authentication:", error);
        setEmailVerified(currentUser.emailVerified);
      }

      // Main user document
      const userRef = doc(db, "users", currentUser.uid);

      unsubscribeUser = onSnapshot(
        userRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data();

            setUserProfile(data);

          } else {
            setUserProfile(null);
          }
        },
        (error) => {
          console.error("User profile listener error:", error);
        }
      );

      // Student verification document
      const studentVerificationRef = doc(
        db,
        "studentVerifications",
        currentUser.uid
      );

      unsubscribeStudentVerification = onSnapshot(
        studentVerificationRef,
        (snapshot) => {
          if (snapshot.exists()) {
            setVerificationStatus(
              snapshot.data().status || "not_submitted"
            );
          } else {
            setVerificationStatus("not_submitted");
          }

          setCheckingVerification(false);
        },
        (error) => {
          console.error("Student verification listener error:", error);
          setCheckingVerification(false);
        }
      );

    });

    return () => {
      unsubscribeAuth();

      if (unsubscribeUser) unsubscribeUser();
      if (unsubscribeStudentVerification) {
        unsubscribeStudentVerification();
      }
    };
  }, []);

  // Student verification labels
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

  // Submit or resubmit driver application
  const handleDriverRequest = async () => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      setDriverRequestError("Please sign in before submitting a request.");
      return;
    }

    if (driverRequestStatus === "pending") {
      setDriverRequestError("Your driver request is already under review.");
      return;
    }

    if (driverRequestStatus === "approved") {
      navigate("/driver/verification");
      return;
    }

    try {
      setSubmittingDriverRequest(true);
      setDriverRequestError("");

      const userRef = doc(db, "users", currentUser.uid);

      const fullName =
        userProfile?.fullName ||
        userProfile?.displayName ||
        userProfile?.userName ||
        currentUser.displayName ||
        "Campus Ride User";

      // The users document is the single source of truth.
      await setDoc(
        userRef,
        {
          driverStatus: "pending",
          driverApplication: {
            status: "pending",
            fullName,
            email: currentUser.email || "",
            submittedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          driverApplicationSubmittedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setShowDriverModal(false);
    } catch (error) {
      console.error("Driver request error:", error);

      setDriverRequestError(
        error.message || "We couldn't submit your request. Please try again."
      );
    } finally {
      setSubmittingDriverRequest(false);
    }
  };

  // Driver status content
  const driverStatusContent = {
    not_applied: {
      title: "Become a Campus Ride Driver",
      description:
        "Earn by helping students move around campus. Submit a request to join our driver community.",
      button: "Request to become a driver",
      icon: FaCar,
    },

    pending: {
      title: "Driver Request Submitted",
      description:
        "Your request is awaiting review. We'll update you when a decision has been made.",
      button: "Request pending",
      icon: FaClock,
    },

    approved: {
      title: "Driver Application Approved",
      description:
        "Your request has been approved. Continue to submit your driver's licence and vehicle details for verification.",
      button: "Continue to driver verification",
      icon: FaCheckCircle,
    },

    rejected: {
      title: "Driver Request Not Approved",
      description:
        "Your previous request was not approved. You can submit another request.",
      button: "Apply again",
      icon: FaCar,
    },
  };

  const driverContent =
    driverStatusContent[driverRequestStatus] ||
    driverStatusContent.not_applied;

  const DriverStatusIcon = driverContent.icon;

  const handleDriverAction = () => {
    if (driverRequestStatus === "approved") {
      navigate("/driver/verification");
      return;
    }

    if (
      driverRequestStatus === "not_applied" ||
      driverRequestStatus === "rejected"
    ) {
      setDriverRequestError("");
      setShowDriverModal(true);
    }
  };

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

          {/* Driver Opportunities */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[13px] font-extrabold text-[#241C26]">
                Driver Opportunities
              </h2>
            </div>

            <div className="relative overflow-hidden rounded-[22px] bg-[#4A0E4E] p-5 sm:p-6 text-white shadow-sm">
              <div className="absolute -right-8 -top-10 w-36 h-36 rounded-full border-[22px] border-white/5" />
              <div className="absolute right-10 -bottom-16 w-36 h-36 rounded-full bg-white/5" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
                  <DriverStatusIcon size={23} />
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[18px] font-extrabold">
                    {driverContent.title}
                  </h3>

                  {driverRequestStatus === "pending" && (
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-full">
                      Pending
                    </span>
                  )}

                  {driverRequestStatus === "approved" && (
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-[#20948B] px-2.5 py-1 rounded-full">
                      Approved
                    </span>
                  )}

                  {driverRequestStatus === "rejected" && (
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-red-500/20 px-2.5 py-1 rounded-full">
                      Rejected
                    </span>
                  )}
                </div>

                <p className="text-[12px] text-white/75 leading-relaxed mt-2 max-w-[440px]">
                  {driverContent.description}
                </p>

                <button
                  type="button"
                  onClick={handleDriverAction}
                  disabled={driverRequestStatus === "pending"}
                  className={`mt-5 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[12px] font-bold transition ${
                    driverRequestStatus === "pending"
                      ? "bg-white/15 text-white/70 cursor-not-allowed"
                      : "bg-white text-[#4A0E4E] hover:bg-[#F3E9FA]"
                  }`}
                >
                  {driverContent.button}

                  {driverRequestStatus !== "pending" && (
                    <FaArrowRight size={11} />
                  )}
                </button>

                {driverRequestStatus === "pending" && (
                  <p className="text-[10px] text-white/60 mt-3">
                    Your request is waiting for admin review.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Account Actions */}
          <AccountActions />

          <p className="text-center text-[10px] text-gray-400 pt-1">
            Campus Ride · Your campus, your journey.
          </p>
        </div>
      </main>

      {/* Driver Request Confirmation Modal */}
      {showDriverModal && (
        <div
          className="fixed inset-0 z-[110] bg-[#241C26]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowDriverModal(false);
            }
          }}
        >
          <div className="w-full max-w-[420px] bg-white rounded-[24px] p-6 shadow-xl">
            <div className="flex justify-between items-center mb-5">
              <div className="w-12 h-12 rounded-2xl bg-[#F3E9FA] text-[#4A0E4E] flex items-center justify-center">
                <FaCar size={23} />
              </div>

              <button
                type="button"
                onClick={() => setShowDriverModal(false)}
                className="w-9 h-9 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center"
                aria-label="Close modal"
              >
                <FaTimes />
              </button>
            </div>

            <h2 className="text-[19px] font-extrabold text-[#241C26]">
              Become a Campus Ride driver
            </h2>

            <p className="text-[12px] text-gray-500 leading-relaxed mt-2">
              You're about to submit a request to become a driver on Campus
              Ride. Once reviewed and approved, you'll be able to proceed
              with driver and vehicle verification.
            </p>

            <div className="bg-[#F8F4FA] rounded-xl p-4 mt-5">
              <p className="text-[11px] font-bold text-[#4A0E4E] mb-2">
                What happens next?
              </p>

              <ul className="space-y-2 text-[11px] text-gray-600">
                <li className="flex gap-2">
                  <FaCheckCircle className="text-[#20948B] mt-0.5 shrink-0" />
                  Your request will be reviewed by the Campus Ride team.
                </li>

                <li className="flex gap-2">
                  <FaCheckCircle className="text-[#20948B] mt-0.5 shrink-0" />
                  After approval, you'll provide your driver's licence and
                  vehicle details.
                </li>

                <li className="flex gap-2">
                  <FaCheckCircle className="text-[#20948B] mt-0.5 shrink-0" />
                  Your driver account will be activated after verification.
                </li>
              </ul>
            </div>

            {driverRequestError && (
              <p className="text-red-600 text-[11px] mt-4">
                {driverRequestError}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowDriverModal(false)}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-[#241C26] text-[12px] font-bold"
              >
                Not now
              </button>

              <button
                type="button"
                onClick={handleDriverRequest}
                disabled={submittingDriverRequest}
                className="flex-1 py-3 rounded-xl bg-[#4A0E4E] text-white text-[12px] font-bold disabled:opacity-60"
              >
                {submittingDriverRequest ? "Submitting..." : "Submit request"}
              </button>
            </div>
          </div>
        </div>
      )}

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