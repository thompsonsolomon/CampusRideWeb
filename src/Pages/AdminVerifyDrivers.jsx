
import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  writeBatch,
  serverTimestamp,
} from "firebase/firestore";
import {
  ArrowLeft,
  User,
  Mail,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock3,
  RefreshCw,
  CarFront,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { db } from "../Helpers/firebase";

export default function AdminVerifyDrivers() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [filter, setFilter] = useState("pending");
  const [error, setError] = useState("");

  // Listen to driver applications stored in users collection
  useEffect(() => {
    const usersRef = collection(db, "users");

    const unsubscribe = onSnapshot(
      usersRef,
      (snapshot) => {
        const requests = snapshot.docs
          .map((item) => {
            const user = item.data();
            const application = user.driverApplication || {};

            return {
              id: item.id,
              userId: item.id,
              fullName:
                application.fullName ||
                user.fullName ||
                user.displayName ||
                user.userName ||
                "Campus Ride User",
              email: application.email || user.email || "",
              submittedAt:
                application.submittedAt ||
                user.driverApplicationSubmittedAt ||
                null,
              status: user.driverStatus || "not_applied",
            };
          })
          .filter((user) =>
            ["pending", "approved", "rejected"].includes(user.status)
          );

        requests.sort((a, b) => {
          const dateA = a.submittedAt?.toMillis?.() || 0;
          const dateB = b.submittedAt?.toMillis?.() || 0;
          return dateB - dateA;
        });

        setApplications(requests);
        setLoading(false);
        setError("");
      },
      (firebaseError) => {
        console.error("Unable to load driver requests:", firebaseError);
        setError(firebaseError.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Approve or reject driver application
  const handleReview = async (userId, status) => {
    if (!userId || processingId) return;

    setProcessingId(userId);

    try {
      const userRef = doc(db, "users", userId);
      const batch = writeBatch(db);

      if (status === "approved") {
        // Update the user's account immediately.
        // Driver remains inactive until documents are verified.
        batch.update(userRef, {
          accountType: "driver",
          role: "driver",
          driverStatus: "approved",
          isDriverActive: false,
          driverVerificationStatus: "pending",

          "driverApplication.status": "approved",
          "driverApplication.reviewedAt": serverTimestamp(),
          "driverApplication.updatedAt": serverTimestamp(),

          driverReviewedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        // Create or update the driver's verification record.
        const verificationRef = doc(
          db,
          "driverVerifications",
          userId
        );

        batch.set(
          verificationRef,
          {
            userId,
            verificationStatus: "pending",
            licenseNumber: "",
            vehicleType: "",
            vehicleModel: "",
            vehiclePlateNumber: "",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } else {
        batch.update(userRef, {
          driverStatus: "rejected",

          "driverApplication.status": "rejected",
          "driverApplication.reviewedAt": serverTimestamp(),
          "driverApplication.updatedAt": serverTimestamp(),

          driverReviewedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();

      alert(
        status === "approved"
          ? "Driver application approved successfully."
          : "Driver application rejected successfully."
      );
    } catch (firebaseError) {
      console.error("Error reviewing driver:", firebaseError);
      alert(firebaseError.message || "Unable to process this request.");
    } finally {
      setProcessingId(null);
    }
  };

  // Application filters
  const filteredApplications = applications.filter((application) =>
    filter === "all" ? true : application.status === filter
  );

  const pendingCount = applications.filter(
    (item) => item.status === "pending"
  ).length;

  const approvedCount = applications.filter(
    (item) => item.status === "approved"
  ).length;

  const rejectedCount = applications.filter(
    (item) => item.status === "rejected"
  ).length;

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "Recently submitted";

    return timestamp.toDate().toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F4FA] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#4A0E4E]"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-xl bg-[#4A0E4E] p-3 text-white">
              <CarFront size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[#241C26]">
                Driver Applications
              </h1>
              <p className="text-sm text-gray-500">
                Review and manage requests to become a driver.
              </p>
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Firebase error</p>
              <p className="mt-1 break-words">{error}</p>
            </div>
          </div>
        )}

        {/* Overview */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <p className="text-sm text-gray-500">Pending requests</p>
            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <p className="text-sm text-gray-500">Approved</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {approvedCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <p className="text-sm text-gray-500">Rejected</p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {rejectedCount}
            </h2>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {["pending", "approved", "rejected", "all"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                filter === item
                  ? "bg-[#4A0E4E] text-white"
                  : "bg-white text-gray-600 hover:bg-purple-50"
              }`}
            >
              {item === "all" ? "All requests" : item}
            </button>
          ))}
        </div>

        {/* Applications */}
        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center">
            <RefreshCw className="mx-auto mb-3 animate-spin text-[#4A0E4E]" />
            <p className="text-sm text-gray-500">
              Loading driver requests...
            </p>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="rounded-2xl border border-gray-100 bg-white px-5 py-16 text-center">
            <CarFront className="mx-auto mb-3 text-gray-300" size={40} />

            <h3 className="font-semibold text-[#241C26]">
              No applications found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {applications.length === 0
                ? "No driver applications have been submitted yet."
                : `There are no ${filter} driver requests.`}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((application) => (
              <div
                key={application.id}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-purple-50 p-3 text-[#4A0E4E]">
                        <User size={20} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#241C26]">
                          {application.fullName}
                        </h3>

                        <p className="text-xs text-gray-400">
                          User ID: {application.userId}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 text-sm text-gray-500">
                      <p className="flex items-center gap-2">
                        <Mail size={15} />
                        {application.email || "No email provided"}
                      </p>

                      <p className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        Applied: {formatDate(application.submittedAt)}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                      application.status === "approved"
                        ? "bg-green-50 text-green-700"
                        : application.status === "rejected"
                        ? "bg-red-50 text-red-600"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {application.status === "approved" ? (
                      <CheckCircle2 size={14} />
                    ) : application.status === "rejected" ? (
                      <XCircle size={14} />
                    ) : (
                      <Clock3 size={14} />
                    )}

                    {application.status}
                  </span>
                </div>

                {application.status === "pending" && (
                  <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                    <button
                      disabled={processingId === application.id}
                      onClick={() =>
                        handleReview(application.userId, "rejected")
                      }
                      className="rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      Reject request
                    </button>

                    <button
                      disabled={processingId === application.id}
                      onClick={() =>
                        handleReview(application.userId, "approved")
                      }
                      className="rounded-xl bg-[#4A0E4E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7A3A7D] disabled:opacity-50"
                    >
                      {processingId === application.id
                        ? "Processing..."
                        : "Approve request"}
                    </button>
                  </div>
                )}

                {application.status === "approved" && (
                  <p className="mt-5 border-t border-gray-100 pt-4 text-sm text-green-700">
                    Application approved. The user can now submit their
                    driver's licence and vehicle details. Driver access
                    remains inactive until verification is complete.
                  </p>
                )}

                {application.status === "rejected" && (
                  <p className="mt-5 border-t border-gray-100 pt-4 text-sm text-red-600">
                    This driver request was rejected.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
