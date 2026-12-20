import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaCalendarAlt,
  FaShoppingCart,
  FaHeart,
  FaBoxOpen,
  FaEdit,
  FaTimes,
  FaCheck,
  FaUserShield,
} from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import SkeletonLoader from "../common/SkeletonLoader";
import ButtonLoader from "../common/ButtonLoader";
import "./ProfilePage.css";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatMemberSince(dateValue) {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ProfilePage() {
  const { user, loading, updatingProfile, updateProfile } =
    useContext(AuthContext);
  const cartContext = useContext(CartContext);
  const wishlistContext = useContext(WishlistContext);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState({});

  const cartCount = cartContext?.cart?.length ?? user?.cart?.length ?? 0;
  const wishlistCount =
    wishlistContext?.wishlist?.length ?? user?.wishlist?.length ?? 0;

  const startEditing = () => {
    setFormData({
      name: user?.name || "",
      phone: user?.phone || "",
      address: user?.address || "",
    });
    setErrors({});
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedAddress = formData.address.trim();

    if (!trimmedName) {
      nextErrors.name = "Full name is required.";
    } else if (trimmedName.length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    } else if (trimmedName.length > 80) {
      nextErrors.name = "Name cannot exceed 80 characters.";
    }

    if (trimmedPhone && !/^[+]?[\d\s()-]{7,20}$/.test(trimmedPhone)) {
      nextErrors.phone = "Enter a valid phone number (7–20 digits).";
    }

    if (trimmedAddress.length > 250) {
      nextErrors.address = "Address cannot exceed 250 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const hasChanges =
    formData.name.trim() !== (user?.name || "").trim() ||
    formData.phone.trim() !== (user?.phone || "").trim() ||
    formData.address.trim() !== (user?.address || "").trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || !hasChanges) return;

    const result = await updateProfile({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
    });

    if (result.success) {
      setIsEditing(false);
      setErrors({});
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-card">
          <SkeletonLoader variant="profile" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-empty-card">
          <div className="profile-empty-icon">
            <FaUser />
          </div>
          <h2>Sign in to view your profile</h2>
          <p>
            Manage your personal details, track your orders, and keep your
            delivery information up to date.
          </p>
          <Link to="/login" className="profile-btn profile-btn--primary">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Hero / Header Card */}
      <section className="profile-hero-card">
        <div className="profile-hero-main">
          <div className="profile-avatar" aria-hidden="true">
            {getInitials(user.name)}
          </div>

          <div className="profile-identity">
            <div className="profile-name-row">
              <h1 className="profile-name">{user.name}</h1>
              <span
                className={`profile-role-badge ${
                  user.role === "admin" ? "profile-role-badge--admin" : ""
                }`}
              >
                <FaShieldAlt className="profile-role-icon" />
                {user.role}
              </span>
            </div>
            <p className="profile-email-subtitle">{user.email}</p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            className="profile-btn profile-btn--accent"
            onClick={startEditing}
          >
            <FaEdit />
            <span>Edit Profile</span>
          </button>
        )}
      </section>

      {/* Stats Strip */}
      <section className="profile-stats-grid" aria-label="Account summary">
        <Link to="/cart" className="profile-stat-card">
          <div className="profile-stat-icon profile-stat-icon--blue">
            <FaShoppingCart />
          </div>
          <div>
            <p className="profile-stat-value">{cartCount}</p>
            <p className="profile-stat-label">Cart Items</p>
          </div>
        </Link>

        <Link to="/wishlist" className="profile-stat-card">
          <div className="profile-stat-icon profile-stat-icon--gold">
            <FaHeart />
          </div>
          <div>
            <p className="profile-stat-value">{wishlistCount}</p>
            <p className="profile-stat-label">Wishlist Items</p>
          </div>
        </Link>

        <div className="profile-stat-card profile-stat-card--static">
          <div className="profile-stat-icon profile-stat-icon--navy">
            <FaCalendarAlt />
          </div>
          <div>
            <p className="profile-stat-value profile-stat-value--date">
              {formatMemberSince(user.createdAt)}
            </p>
            <p className="profile-stat-label">Member Since</p>
          </div>
        </div>
      </section>

      {/* Main Details / Edit Card */}
      <section className="profile-card">
        <div className="profile-section-header">
          <div>
            <h2>{isEditing ? "Edit Personal Information" : "Personal Information"}</h2>
            <p>
              {isEditing
                ? "Update your contact details. Email and role are managed securely by the system."
                : "Your BookNest account details and saved contact information."}
            </p>
          </div>
        </div>

        {isEditing ? (
          <form className="profile-form" onSubmit={handleSubmit} noValidate>
            <div className="profile-form-grid">
              <div className="profile-field">
                <label htmlFor="profile-name-input">
                  Full Name <span className="profile-required">*</span>
                </label>
                <div className="profile-input-wrap">
                  <FaUser className="profile-input-icon" />
                  <input
                    id="profile-name-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    maxLength={80}
                    disabled={updatingProfile}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                </div>
                {errors.name && (
                  <p id="name-error" className="profile-field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="profile-field">
                <label htmlFor="profile-phone-input">Phone Number</label>
                <div className="profile-input-wrap">
                  <FaPhone className="profile-input-icon" />
                  <input
                    id="profile-phone-input"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    maxLength={20}
                    disabled={updatingProfile}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                </div>
                {errors.phone && (
                  <p id="phone-error" className="profile-field-error">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="profile-field profile-field--full">
                <label htmlFor="profile-address-input">Delivery Address</label>
                <div className="profile-input-wrap profile-input-wrap--textarea">
                  <FaMapMarkerAlt className="profile-input-icon profile-input-icon--top" />
                  <textarea
                    id="profile-address-input"
                    name="address"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House no., street, city, state, pincode"
                    maxLength={250}
                    disabled={updatingProfile}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={
                      errors.address ? "address-error" : "address-counter"
                    }
                  />
                </div>
                <div className="profile-field-meta">
                  {errors.address ? (
                    <p id="address-error" className="profile-field-error">
                      {errors.address}
                    </p>
                  ) : (
                    <span className="profile-field-hint">
                      Used for faster reference on future orders.
                    </span>
                  )}
                  <span id="address-counter" className="profile-char-count">
                    {formData.address.length}/250
                  </span>
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="profile-email-readonly">
                  Email Address{" "}
                  <span className="profile-readonly-tag">Read-only</span>
                </label>
                <div className="profile-input-wrap">
                  <FaEnvelope className="profile-input-icon" />
                  <input
                    id="profile-email-readonly"
                    type="email"
                    value={user.email}
                    disabled
                    readOnly
                  />
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="profile-role-readonly">
                  Account Role{" "}
                  <span className="profile-readonly-tag">Read-only</span>
                </label>
                <div className="profile-input-wrap">
                  <FaShieldAlt className="profile-input-icon" />
                  <input
                    id="profile-role-readonly"
                    type="text"
                    value={
                      user.role
                        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                        : "User"
                    }
                    disabled
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="profile-form-actions">
              <button
                type="button"
                className="profile-btn profile-btn--secondary"
                onClick={handleCancel}
                disabled={updatingProfile}
              >
                <FaTimes />
                <span>Cancel</span>
              </button>

              <button
                type="submit"
                className="profile-btn profile-btn--primary"
                disabled={updatingProfile || !hasChanges}
              >
                {updatingProfile ? (
                  <ButtonLoader text="Saving changes..." />
                ) : (
                  <>
                    <FaCheck />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-info-grid">
            <div className="profile-info-item">
              <span className="profile-info-label">
                <FaUser className="profile-info-icon" />
                Full Name
              </span>
              <span className="profile-info-value">{user.name}</span>
            </div>

            <div className="profile-info-item">
              <span className="profile-info-label">
                <FaEnvelope className="profile-info-icon" />
                Email Address
              </span>
              <span className="profile-info-value">{user.email}</span>
            </div>

            <div className="profile-info-item">
              <span className="profile-info-label">
                <FaPhone className="profile-info-icon" />
                Phone Number
              </span>
              <span
                className={`profile-info-value ${
                  !user.phone ? "profile-info-value--muted" : ""
                }`}
              >
                {user.phone || "Not added yet"}
              </span>
            </div>

            <div className="profile-info-item">
              <span className="profile-info-label">
                <FaShieldAlt className="profile-info-icon" />
                Account Role
              </span>
              <span className="profile-info-value profile-info-value--cap">
                {user.role}
              </span>
            </div>

            <div className="profile-info-item profile-info-item--full">
              <span className="profile-info-label">
                <FaMapMarkerAlt className="profile-info-icon" />
                Delivery Address
              </span>
              <span
                className={`profile-info-value ${
                  !user.address ? "profile-info-value--muted" : ""
                }`}
              >
                {user.address || "Not added yet"}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="profile-quick-links" aria-label="Quick actions">
        <Link to="/orders" className="profile-quick-link">
          <FaBoxOpen />
          <span>My Orders</span>
        </Link>
        <Link to="/cart" className="profile-quick-link">
          <FaShoppingCart />
          <span>View Cart</span>
        </Link>
        <Link to="/wishlist" className="profile-quick-link">
          <FaHeart />
          <span>My Wishlist</span>
        </Link>
        {user.role === "admin" && (
          <Link
            to="/admin"
            className="profile-quick-link profile-quick-link--admin"
          >
            <FaUserShield />
            <span>Admin Dashboard</span>
          </Link>
        )}
      </section>
    </div>
  );
}
