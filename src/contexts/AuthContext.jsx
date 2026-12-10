
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { onAuthStateChanged } from "firebase/auth";

import {
  doc,
  onSnapshot,
} from "firebase/firestore";

import { auth, db } from "../Helpers/firebase";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

export const AuthProvider = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeFirestore = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      // Remove the previous Firestore listener
      if (unsubscribeFirestore) {
        unsubscribeFirestore();
        unsubscribeFirestore = null;
      }

      if (!user) {
        setFirebaseUser(null);
        setUserProfile(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setFirebaseUser(user);

      const userRef = doc(db, "users", user.uid);

      // Listen to the user's Firestore document in real time
      unsubscribeFirestore = onSnapshot(
        userRef,
        (snapshot) => {
          if (snapshot.exists()) {
            setUserProfile(snapshot.data());
          } else {
            setUserProfile(null);
          }

          setLoading(false);
        },
        (error) => {
          console.error("Firestore user fetch error:", error);
          setUserProfile(null);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeAuth();

      if (unsubscribeFirestore) {
        unsubscribeFirestore();
      }
    };
  }, []);

  // Format the authenticated user
  const getFormattedUser = () => {
    if (!firebaseUser) return null;

    const displayName =
      userProfile?.fullName ||
      userProfile?.displayName ||
      firebaseUser.displayName ||
      "";

    const nameParts = displayName.trim().split(" ");

    const firstName = nameParts[0] || "";

    const lastName =
      nameParts.length > 1
        ? nameParts.slice(1).join(" ")
        : "";

    const role = userProfile?.role || "user";

    return {
      // All Firestore user information
      ...userProfile,

      // Authentication information
      uid: firebaseUser.uid,
      email: userProfile?.email || firebaseUser.email,
      emailVerified: firebaseUser.emailVerified,

      // Name information
      displayName,
      fullName: displayName,
      firstName: userProfile?.firstName || firstName,
      lastName: userProfile?.lastName || lastName,

      // Account information
      role,
      accountType: userProfile?.accountType || "student",

      // Driver information
      driverStatus: userProfile?.driverStatus || "not_applied",
      driverVerificationStatus:
        userProfile?.driverVerificationStatus || "not_submitted",

      // Student verification
      studentVerificationStatus:
        userProfile?.studentVerificationStatus || "not_submitted",

      // Profile information
      phone: userProfile?.phone || "",
      photoURL:
        userProfile?.photoURL ||
        firebaseUser.photoURL ||
        null,

      // Account metadata
      createdAt: userProfile?.createdAt || null,
      updatedAt: userProfile?.updatedAt || null,
      isActive: userProfile?.isActive ?? true,

      // Provider information
      providerId:
        firebaseUser.providerData?.[0]?.providerId || null,
    };
  };

  const formattedUser = getFormattedUser();

  const value = {
    user: formattedUser,
    firebaseUser,
    userProfile,

    loading,

    isAuthenticated: !!firebaseUser && !!userProfile,

    // Convenient account checks
    isStudent: formattedUser?.accountType === "student",
    isDriver: formattedUser?.accountType === "driver",
    isAdmin: formattedUser?.role === "admin",
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
