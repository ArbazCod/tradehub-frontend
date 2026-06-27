import { useState } from "react";
import { updateProfile } from "../../services/userService";

function EditProfileModal({
  isOpen,
  onClose,
  user,
  onProfileUpdated,
}) {
  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    phone: user?.phone || "",
    location: user?.location || "",
    bio: user?.bio || "",
    gender: user?.gender || "",
    dateOfBirth: user?.dateOfBirth
      ? user.dateOfBirth.split("T")[0]
      : "",
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await updateProfile(
        formData
      );

      onProfileUpdated();

      onClose();
    } catch (error) {
      console.error(error);
      alert(
        "Failed to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">
            Edit Profile
          </h2>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <Input
            label="Full Name"
            name="fullName"
            value={
              formData.fullName
            }
            onChange={
              handleChange
            }
          />

          <Input
            label="Phone"
            name="phone"
            value={
              formData.phone
            }
            onChange={
              handleChange
            }
          />

          <Input
            label="Location"
            name="location"
            value={
              formData.location
            }
            onChange={
              handleChange
            }
          />

          <Input
            label="Date Of Birth"
            type="date"
            name="dateOfBirth"
            value={
              formData.dateOfBirth
            }
            onChange={
              handleChange
            }
          />

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Gender
            </label>

            <select
              name="gender"
              value={
                formData.gender
              }
              onChange={
                handleChange
              }
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white"
            >
              <option value="">
                Select Gender
              </option>

              <option value="male">
                Male
              </option>

              <option value="female">
                Female
              </option>

              <option value="other">
                Other
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Bio
            </label>

            <textarea
              name="bio"
              rows="4"
              value={
                formData.bio
              }
              onChange={
                handleChange
              }
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-slate-700 text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
            >
              {loading
                ? "Saving..."
                : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Input({
  label,
  ...props
}) {
  return (
    <div>
      <label className="block text-sm text-slate-400 mb-2">
        {label}
      </label>

      <input
        {...props}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white"
      />
    </div>
  );
}

export default EditProfileModal;