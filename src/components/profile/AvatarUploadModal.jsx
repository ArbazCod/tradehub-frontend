import { useState } from "react";
import { uploadAvatar, deleteAvatar } from "../../services/userService";
import { FaCamera, FaTrash, FaTimes, FaSearchPlus } from "react-icons/fa";

function AvatarUploadModal({ isOpen, onClose, user, onAvatarUpdated }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(user?.avatar?.url || "");
  const [loading, setLoading] = useState(false);
  const [zoomedPreview, setZoomedPreview] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    // Validate file is an image
    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      setLoading(true);
      const response = await uploadAvatar(file);

localStorage.setItem(
  "user",
  JSON.stringify(response.data)
);

window.dispatchEvent(
  new Event("userUpdated")
);

onAvatarUpdated();
onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to upload avatar");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteAvatar();
      onAvatarUpdated();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to delete avatar");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Preview Zoom Modal */}
      {zoomedPreview && preview && (
        <div
          className="fixed inset-0 bg-black/90 z-[110] flex items-center justify-center p-8"
          onClick={() => setZoomedPreview(false)}
        >
          <button
            onClick={() => setZoomedPreview(false)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <FaTimes className="w-6 h-6 text-white" />
          </button>

          <div
            className="rounded-full overflow-hidden border-4 border-white shadow-2xl"
            style={{
              width: 'min(80vw, 500px)',
              height: 'min(80vw, 500px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={preview}
              alt="Avatar Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="relative bg-gradient-to-r from-sky-400 to-blue-500 px-6 py-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Update Profile Picture</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-6">
            {/* Perfect Circular Avatar Preview with Zoom */}
            <div className="flex justify-center -mt-16 mb-6">
              <div className="relative group">
                {preview ? (
                  <div 
                    className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg ring-4 ring-sky-100 cursor-pointer transition-transform group-hover:scale-105"
                    onClick={() => setZoomedPreview(true)}
                  >
                    <img
                      src={preview}
                      alt="Avatar Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-40 h-40 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-lg ring-4 ring-sky-100">
                    {user?.fullName?.charAt(0)?.toUpperCase()}
                  </div>
                )}

                {/* Hover overlays */}
                {preview && (
                  <>
                    {/* Zoom overlay on top */}
                    <div 
                      className="absolute inset-0 rounded-full bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer overflow-hidden"
                      onClick={() => setZoomedPreview(true)}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <FaSearchPlus className="text-white text-2xl" />
                        <span className="text-white text-xs font-medium">View</span>
                      </div>
                    </div>

                    {/* Camera overlay on bottom */}
                    <label className="absolute -bottom-1 -right-1 w-10 h-10 bg-sky-500 hover:bg-sky-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg transition-colors">
                      <FaCamera className="text-white text-sm" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </>
                )}
              </div>
            </div>

            {/* User Name */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">
                {user?.fullName}
              </h3>
              <p className="text-gray-500">@{user?.username}</p>
            </div>

            {/* Upload button */}
            <div className="flex justify-center mb-6">
              <label className="px-6 py-2.5 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded-xl cursor-pointer transition-colors border border-sky-200 flex items-center gap-2">
                <FaCamera />
                <span>Upload Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={handleUpload}
                disabled={loading || !file}
                className="px-6 py-2.5 bg-sky-500 hover:bg-sky-600 rounded-xl text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                {loading ? "Saving..." : "Save"}
              </button>

              {user?.avatar?.url && (
                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="px-6 py-2.5 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl font-medium border border-red-200 transition-colors flex items-center gap-2"
                >
                  <FaTrash />
                  Remove
                </button>
              )}

              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AvatarUploadModal;