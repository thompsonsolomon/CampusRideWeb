
import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import LoadingSpinner from "./components/common/LoadingSpinner";
import { Onboarding, SignIn, SignUp } from "./Pages/Auth";

import Home from "./Pages/Home";
import History from "./Pages/History";
import Chat from "./Pages/Chat";
import Profile from "./Pages/Profile";
import Verification from "./Pages/Verification";
import MyRides from "./Pages/MyRides";
import Wallet from "./Pages/Wallet";
import TransactionHistory from "./Pages/TransactionHistory";
import BookRide from "./Pages/BookRide";
import RideOptions from "./Pages/RideOptions";

import RideDetails from "./components/Screens/History/RideDetails";
import ForgotPassword from "./components/Auth/ForgotPassword";
import VerifyEmail from "./components/Auth/VerifyEmail";

import ProtectedRoute from "./Helpers/ProtectedRoute";
import NotFound from "./Pages/NotFound";
import BookingConfirmation from "./Pages/BookingConfirmation";
import FindingDriver from "./Pages/FindingDriver";
import DriverAssigned from "./Pages/DriverAssigned";
import RideInProgress from "./Pages/RideInProgress";
import RideCompleted from "./Pages/RideCompleted";
import ResponsiveHeader from "./components/common/ResponsiveHeader";
import AdminVerifyDrivers from "./Pages/AdminVerifyDrivers";
import DriverHome from "./components/DriverScreens/Home";

function App() {
  return (
    <div className="min-h-screen bg-white text-[#241C26]">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Main app */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

              <Route
            path="/driver"
            element={
              <ProtectedRoute>
                <DriverHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ride-details/:id"
            element={
              <ProtectedRoute>
                <RideDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wallet"
            element={
              <ProtectedRoute>
                <Wallet />
              </ProtectedRoute>
            }
          />

          <Route
            path="/transaction-history"
            element={
              <ProtectedRoute>
                <TransactionHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-rides"
            element={
              <ProtectedRoute>
                <MyRides />
                <ResponsiveHeader />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />


          {/* Ride booking */}
          <Route
            path="/book-ride"
            element={
              <ProtectedRoute>
                <BookRide />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ride-options"
            element={
              <ProtectedRoute>
                <RideOptions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking-confirmation"
            element={
              <ProtectedRoute>
                <BookingConfirmation />
              </ProtectedRoute>
            }
          />

          <Route
            path="/finding-driver"
            element={
              <ProtectedRoute>
                <FindingDriver />
              </ProtectedRoute>
            }
          />
          <Route
            path="/driver-assigned"
            element={
              <ProtectedRoute>
                <DriverAssigned />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ride-in-progress"
            element={
              <ProtectedRoute>
                <RideInProgress />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ride-completed"
            element={
              <ProtectedRoute>
                <RideCompleted />
              </ProtectedRoute>
            }
          />


          {/* Verification */}
          <Route
            path="/verification"
            element={
              <ProtectedRoute>
                <Verification />
              </ProtectedRoute>
            }
          />

          <Route
  path="/admin/verify-drivers"
  element={<AdminVerifyDrivers />}
/>


          {/* Authentication */}
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/auth/login" element={<SignIn />} />
          <Route path="/auth/signup" element={<SignUp />} />
          <Route path="/auth/verify-email" element={<VerifyEmail />} />
          <Route
            path="/auth/forgot-password"
            element={<ForgotPassword />}
          />

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
