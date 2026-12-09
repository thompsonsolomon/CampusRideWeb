import { Suspense, lazy } from "react"
import { Routes, Route } from "react-router-dom"
import LoadingSpinner from "./components/common/LoadingSpinner"
import { Onboarding, SignIn, SignUp } from "./Pages/Auth"
import Home from "./Pages/Home";
import History from "./Pages/History";
import Chat from "./Pages/Chat";
import Profile from "./Pages/Profile";
import { useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./Helpers/ProtectedRoute";
import ForgotPassword from "./components/Auth/ForgotPassword";
import RideDetails from "./components/Screens/History/RideDetails";
import NotFound from "./Pages/NotFound";
import VerifyEmail from "./components/Auth/VerifyEmail";
import Verification from "./Pages/Verification";
import MyRides from "./Pages/MyRides";
import Wallet from "./Pages/Wallet";
import TransactionHistory from "./Pages/TransactionHistory";

function App() {
  // const currentUser = {    name: "John Doe",    email: "test@g,mail.com"};
  // const currentUser = null; // For testing onboarding flow
  const { user } = useAuth()
  const currentUser = null
  return (
    <div className="min-h-screen bg-black text-white">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />


          <Route path="/history" element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          } />

          <Route path="/ride-details/:id" element={
            <ProtectedRoute>
              <RideDetails />
            </ProtectedRoute>
          }
          />
          <Route path="/chat" element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          } />

          <Route path="/wallet" element={
            <ProtectedRoute>
              <Wallet />
            </ProtectedRoute>
          } />
          <Route
            path="/transaction-history"
            element={<TransactionHistory />}
          />

          <Route path="/my-rides" element={
            <ProtectedRoute>
              <MyRides />
            </ProtectedRoute>

          } />


          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />

          <Route path="/verification" element={<Verification />} />


          <Route path="/onboarding" element={

            <Onboarding />
          } />
          <Route path="/auth/login" element={
            <SignIn />
          } />


          <Route path="/auth/signup" element={
            <SignUp />

          } />

          <Route path="/auth/verify-email" element={<VerifyEmail />} />


          <Route path="/auth/forgot-password" element={
            <ForgotPassword />
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
