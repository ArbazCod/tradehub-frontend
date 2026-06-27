import { useEffect, useState } from "react";
import { getProfile } from "../services/userService";
import EditProfileModal from "../components/profile/EditProfileModal";
import ChangePasswordModal from "../components/profile/ChangePasswordModal";
import AvatarUploadModal from "../components/profile/AvatarUploadModal";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaVenusMars,
  FaWallet,
  FaShieldAlt,
  FaCamera,
  FaTimes,
} from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [zoomedAvatar, setZoomedAvatar] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  // Close zoom on ESC key
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === "Escape") {
        setZoomedAvatar(false);
      }
    };

    if (zoomedAvatar) {
      document.addEventListener("keydown", handleEscKey);
      // Prevent scrolling when zoomed
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
      document.body.style.overflow = "";
    };
  }, [zoomedAvatar]);

  const loadProfile = async () => {
    try {
      const response = await getProfile();

      setUser(response.data);

      localStorage.setItem("user", JSON.stringify(response.data));
    } catch (error) {
      console.error("Profile Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateCompletion = () => {
    if (!user) return 0;

    const fields = [
      user.fullName,
      user.username,
      user.email,
      user.phone,
      user.location,
      user.bio,
      user.gender,
      user.dateOfBirth,
      user.avatar?.url,
    ];

    const completed = fields.filter(Boolean).length;

    return Math.round((completed / fields.length) * 100);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="h-12 w-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      {/* Avatar Zoom Modal - Large Circle like Facebook */}
      {zoomedAvatar && user?.avatar?.url && (
        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-8"
          onClick={() => setZoomedAvatar(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setZoomedAvatar(false)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <FaTimes className="w-6 h-6 text-white" />
          </button>

          {/* Large Circular Avatar */}
          <div
            className="rounded-full overflow-hidden border-4 border-white shadow-2xl"
            style={{
              width: 'min(80vw, 500px)',
              height: 'min(80vw, 500px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={user.avatar.url}
              alt={user?.fullName || "Profile picture"}
              className="w-full h-full object-cover"
            />
          </div>

          {/* User name below the circle */}
          <div 
            className="absolute bottom-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-white text-2xl font-bold">
              {user?.fullName}
            </h2>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
            {/* Avatar - Perfect Circle with Facebook-style hover and zoom */}
            <div className="relative group">
              {user?.avatar?.url ? (
                <div 
                  className="w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-lg ring-4 ring-sky-100 transition-transform group-hover:scale-105 cursor-pointer"
                  onClick={() => setZoomedAvatar(true)}
                >
                  <img
                    src={user.avatar.url}
                    alt={user.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-36 h-36 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white text-6xl font-bold border-4 border-white shadow-lg ring-4 ring-sky-100 transition-transform group-hover:scale-105">
                  {user?.fullName?.charAt(0)?.toUpperCase()}
                </div>
              )}

              {/* Camera overlay on hover */}
              <div 
                className="absolute inset-0 rounded-full overflow-hidden bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center cursor-pointer"
                onClick={() => setShowAvatarModal(true)}
              >
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-1">
                  <FaCamera className="text-white text-2xl" />
                  <span className="text-white text-xs font-medium">Update</span>
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-3xl font-bold text-gray-800">
                {user?.fullName}
              </h1>

              <p className="text-sky-500 mt-1 font-medium">
                @{user?.username}
              </p>

              <p className="text-gray-500 mt-2">{user?.email}</p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-5">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl transition shadow-sm"
                >
                  Edit Profile
                </button>

                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="px-5 py-2 bg-blue-50 hover:bg-blue-100 text-sky-600 rounded-xl transition border border-blue-200"
                >
                  Change Password
                </button>
              </div>
            </div>

            {/* Profile Completion */}
            <div className="w-full lg:w-64">
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600 text-sm font-medium">
                    Profile Completion
                  </span>

                  <span className="text-sky-500 font-semibold">
                    {calculateCompletion()}%
                  </span>
                </div>

                <div className="w-full h-3 bg-blue-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${calculateCompletion()}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <div className="bg-white border border-blue-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-500 text-sm">Wallet Balance</p>

            <h3 className="text-2xl font-bold text-sky-500 mt-2">
              ₹{user?.virtualWallet?.toLocaleString()}
            </h3>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-500 text-sm">Account Role</p>

            <h3 className="text-xl font-bold text-gray-800 mt-2 capitalize">
              {user?.role}
            </h3>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-500 text-sm">Status</p>

            <h3 className="text-xl font-bold text-emerald-500 mt-2 capitalize">
              {user?.status}
            </h3>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-500 text-sm">Member Since</p>

            <h3 className="text-gray-800 font-semibold mt-2">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "N/A"}
            </h3>
          </div>
        </div>

        {/* Information */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-sky-400 rounded-full"></span>
              Personal Information
            </h2>

            <div className="space-y-5">
              <InfoItem icon={<FaUser />} label="Full Name" value={user?.fullName} />

              <InfoItem icon={<FaEnvelope />} label="Email" value={user?.email} />

              <InfoItem
                icon={<FaPhone />}
                label="Phone"
                value={user?.phone || "Not Provided"}
              />

              <InfoItem
                icon={<FaMapMarkerAlt />}
                label="Location"
                value={user?.location || "Not Provided"}
              />

              <InfoItem
                icon={<FaVenusMars />}
                label="Gender"
                value={user?.gender || "Not Provided"}
              />

              <InfoItem
                icon={<FaCalendarAlt />}
                label="Date Of Birth"
                value={
                  user?.dateOfBirth
                    ? new Date(user.dateOfBirth).toLocaleDateString()
                    : "Not Provided"
                }
              />
            </div>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-sky-400 rounded-full"></span>
              Bio & Security
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-gray-500 mb-2 font-medium">Bio</h3>

                <p className="text-gray-700 leading-relaxed">
                  {user?.bio || "No bio added yet."}
                </p>
              </div>

              <div className="border-t border-blue-100 pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <FaShieldAlt className="text-sky-400" />

                  <span className="text-gray-800 font-medium">
                    Account Security
                  </span>
                </div>

                <p className="text-gray-500 text-sm">
                  Your account is protected and authenticated using JWT
                  authorization.
                </p>
              </div>

              <div className="border-t border-blue-100 pt-6">
                <div className="flex items-center gap-3">
                  <FaWallet className="text-sky-400" />

                  <span className="text-gray-800">Virtual Wallet Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        user={user}
        onProfileUpdated={loadProfile}
      />

      <ChangePasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />

      <AvatarUploadModal
        isOpen={showAvatarModal}
        onClose={() => setShowAvatarModal(false)}
        user={user}
        onAvatarUpdated={loadProfile}
      />
    </>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-sky-400 mt-1 bg-blue-50 p-2 rounded-lg">
        {icon}
      </div>

      <div>
        <p className="text-gray-500 text-sm">{label}</p>

        <p className="text-gray-800 font-medium">{value}</p>
      </div>
    </div>
  );
}

export default Profile;


