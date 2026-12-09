import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth"
import { auth, db } from "../Helpers/firebase"

import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";


import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  query,
  collection,
  where,
  getDocs,
} from "firebase/firestore";




/**
 * Production-ready signup function
 */

// export const signUpUser = async ({
//   email,
//   password,
//   userName,
//   phone = "",
//   role = "user",
//   photoURL = "",
// }) => {
//   try {
//     // 1. Check if username already exists
//     const usernameQuery = query(
//       collection(db, "users"),
//       where("userName", "==", userName)
//     );

//     console.log("STEP 1: Starting signup");

//     const usernameSnapshot = await getDocs(usernameQuery);

//     console.log("STEP 2: Username check passed");

//     const userCredential = await createUserWithEmailAndPassword(
//       auth,
//       email,
//       password
//     );

//     console.log("STEP 3: Auth account created");

//     const user = userCredential.user;

//     // Keep your updateProfile here

//     // 3. Update Auth display name
//     await updateProfile(user, {
//       displayName: userName,
//       photoURL,
//     });

//     console.log("STEP 4: Creating Firestore document");

//       // 4. Create Firestore user document
//     const userRef = doc(db, "users", user.uid);

//     await setDoc(userRef, {
//       uid: user.uid,
//       email: user.email,
//       userName,
//       phone,
//       role: "user",
//       photoURL,
//       emailVerified: false,
//       studentVerificationStatus: "not_submitted",
//       createdAt: serverTimestamp(),
//       updatedAt: serverTimestamp(),
//       isActive: true,
//     });

//     console.log("STEP 5: Firestore document created");



//     if (!usernameSnapshot.empty) {
//       return {
//         success: false,
//         error: "Username already taken",
//       };
//     }


  
//     // 5. Send email verification link
//     let verificationSent = false;

//     try {
//       await sendEmailVerification(user);
//       verificationSent = true;
//     } catch (emailError) {
//       console.error("Verification email error:", emailError);
//     }

//     return {
//       success: true,
//       user,
//       verificationSent,
//     };

//   } catch (error) {
//     console.error("Signup error:", error);

//     return {
//       success: false,
//       error: error.message,
//     };
//   }
// };


// Sign in with email and password


export const signUpUser = async ({
  email,
  password,
  userName,
  phone = "",
  role = "user",
  photoURL = "",
}) => {
  try {
    // 1. Create Firebase Authentication account
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    // 2. Update Firebase profile
    await updateProfile(user, {
      displayName: userName,
      photoURL,
    });

    // 3. Create Firestore user document
    const userRef = doc(db, "users", user.uid);

    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      userName,
      phone,
      role: "user",
      photoURL,
      emailVerified: false,
      studentVerificationStatus: "not_submitted",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      isActive: true,
    });

    // 4. Send verification email
    let verificationSent = false;

    try {
      await sendEmailVerification(user);
      verificationSent = true;
    } catch (emailError) {
      console.error("Verification email error:", emailError);
    }

    return {
      success: true,
      user,
      verificationSent,
    };

  } catch (error) {
    console.error("Signup error:", error);

    return {
      success: false,
      error: error.message,
    };
  }
};



export const loginWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return { success: true, user: userCredential.user }
  } catch (error) {
    console.error("Error signing in:", error)
    let errorMessage = "Failed to sign in"

    switch (error.code) {
      case "auth/invalid-email":
        errorMessage = "Invalid email address"
        break
      case "auth/user-disabled":
        errorMessage = "This account has been disabled"
        break
      case "auth/user-not-found":
        errorMessage = "No account found with this email"
        break
      case "auth/wrong-password":
        errorMessage = "Incorrect password"
        break
      case "auth/invalid-credential":
        errorMessage = "Invalid email or password"
        break
      default:
        errorMessage = error.message
    }

    return { success: false, error: errorMessage }
  }
}

// Sign out
export const logout = async () => {
  try {
    await signOut(auth)
    return { success: true }
  } catch (error) {
    console.error("Error signing out:", error)
    return { success: false, error: error.message }
  }
}

// Get current user
export const getCurrentUser = () => {
  return auth.currentUser
}

// Listen to auth state changes
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback)
}

// Check if user is authenticated
export const isAuthenticated = () => {
  return auth.currentUser !== null
}


import { sendPasswordResetEmail } from "firebase/auth";

// Send password reset email
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);

    return {
      success: true,
      message: "Password reset link sent successfully.",
    };
  } catch (error) {
    console.error("Password Reset Error:", error);

    let message = "Unable to send password reset email. Please try again.";

    switch (error.code) {
      case "auth/user-not-found":
        message = "No account found with this email address.";
        break;

      case "auth/invalid-email":
        message = "Please enter a valid email address.";
        break;

      case "auth/too-many-requests":
        message = "Too many attempts. Please try again later.";
        break;

      case "auth/network-request-failed":
        message = "Network error. Check your internet connection.";
        break;

      default:
        message = error.message || message;
    }

    return {
      success: false,
      error: message,
    };
  }
};