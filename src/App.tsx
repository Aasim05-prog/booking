import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { SAMPLE_PORTRAIT_DATA_URL } from "./assets/samplePortrait";
import {
  AvailabilityPage,
  type AvailabilityModalPreset,
} from "./components/AvailabilityPage";
import {
  BookingsDashboardPage,
  type BookingsCallVariant,
} from "./components/BookingsDashboardPage";
import { BookingsIntroPage } from "./components/BookingsIntroPage";
import { type CallNotificationVariant } from "./components/CallNotificationToast";
import { CheckInboxModal } from "./components/CheckInboxModal";
import { CreatePasswordModal } from "./components/CreatePasswordModal";
import { CreatorAuthModal, type AuthMethod } from "./components/CreatorAuthModal";
import { CropPhotoModal } from "./components/CropPhotoModal";
import { DashboardHomePage } from "./components/DashboardHomePage";
import { EnterPasswordModal } from "./components/EnterPasswordModal";
import { LandingPage } from "./components/LandingPage";
import { OtpVerificationModal } from "./components/OtpVerificationModal";
import {
  ProfileCompletionModal,
  type ProfileFormValues,
} from "./components/ProfileCompletionModal";
import { ResetPasswordModal } from "./components/ResetPasswordModal";
import { UploadFailedModal } from "./components/UploadFailedModal";
import { WebsitePreviewPage } from "./components/WebsitePreviewPage";

type ActiveStep =
  | "landing"
  | "auth"
  | "otp"
  | "password"
  | "create-password"
  | "reset-password"
  | "check-inbox"
  | "profile"
  | "crop"
  | "upload-failed"
  | "website-preview"
  | "bookings-intro"
  | "availability"
  | "bookings-dashboard"
  | "dashboard-home";

type FramePresetId =
  | "landing"
  | "3a-empty"
  | "3a-filled"
  | "3a-invalid"
  | "3a-phone-empty"
  | "3a-phone-filled"
  | "3e-otp-empty"
  | "3e-otp-filled"
  | "3e-otp-error"
  | "3b-empty"
  | "3b-filled"
  | "3b-error"
  | "3c-empty"
  | "3c-filled"
  | "3c-weak"
  | "3b-rec-1"
  | "3b-rec-2"
  | "3f-empty"
  | "3f-filled"
  | "3f-taken"
  | "3f-err-required"
  | "3f-err-size"
  | "3f-crop"
  | "3f-upload-failed"
  | "3f-photo"
  | "3g-preview"
  | "c0-bookings"
  | "c5-availability"
  | "c25-add-hours"
  | "c26-copy"
  | "c26b-match"
  | "c27-unavail"
  | "c40-saving"
  | "c40b-saved"
  | "c41-leave"
  | "c42-tab"
  | "c1-fans"
  | "c1-8min"
  | "c1-live"
  | "c23-details"
  | "c36-decline"
  | "c1-declined"
  | "c1-cancel-all"
  | "c51-notify-10m"
  | "c51b-notify-live";

const FRAME_TABS: ReadonlyArray<{ id: FramePresetId; label: string }> = [
  { id: "landing", label: "Landing" },
  { id: "3a-empty", label: "3a Email" },
  { id: "3a-filled", label: "3a Active" },
  { id: "3a-invalid", label: "3a Invalid" },
  { id: "3a-phone-empty", label: "3a Phone" },
  { id: "3a-phone-filled", label: "3a Phone Active" },
  { id: "3e-otp-empty", label: "3e OTP" },
  { id: "3e-otp-filled", label: "3e OTP Active" },
  { id: "3e-otp-error", label: "3e OTP Error" },
  { id: "3b-empty", label: "3b Login" },
  { id: "3b-filled", label: "3b Active" },
  { id: "3b-error", label: "3b Error" },
  { id: "3c-empty", label: "3c Signup" },
  { id: "3c-filled", label: "3c Active" },
  { id: "3c-weak", label: "3c Weak" },
  { id: "3b-rec-1", label: "3b Reset" },
  { id: "3b-rec-2", label: "3b Inbox" },
  { id: "3f-empty", label: "3f Profile" },
  { id: "3f-filled", label: "3f Active" },
  { id: "3f-taken", label: "3f Taken" },
  { id: "3f-err-required", label: "3f Photo Req" },
  { id: "3f-err-size", label: "3f Too Large" },
  { id: "3f-crop", label: "3f Crop" },
  { id: "3f-upload-failed", label: "3f Upload Fail" },
  { id: "3f-photo", label: "3f PRO-002" },
  { id: "3g-preview", label: "3g Website" },
  { id: "c0-bookings", label: "C0 Bookings" },
  { id: "c5-availability", label: "C5 Availability" },
  { id: "c25-add-hours", label: "C25 Add Hours" },
  { id: "c26-copy", label: "C26 Copy" },
  { id: "c26b-match", label: "C26b Match" },
  { id: "c27-unavail", label: "C27 Unavail" },
  { id: "c40-saving", label: "C40 Saving" },
  { id: "c40b-saved", label: "C40b Saved" },
  { id: "c41-leave", label: "C41 Leave" },
  { id: "c42-tab", label: "C42 Switch Tab" },
  { id: "c1-fans", label: "C1 Fans" },
  { id: "c1-8min", label: "C1 8 min" },
  { id: "c1-live", label: "C1 Live" },
  { id: "c23-details", label: "C23 Details" },
  { id: "c36-decline", label: "C36 Decline" },
  { id: "c1-declined", label: "C1 Declined" },
  { id: "c1-cancel-all", label: "C1 Cancel All" },
  { id: "c51-notify-10m", label: "C51 10 min" },
  { id: "c51b-notify-live", label: "C51b Live" },
];

const EMPTY_PROFILE: ProfileFormValues = {
  firstName: "",
  lastName: "",
  username: "",
};

const FILLED_PROFILE: ProfileFormValues = {
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
};

const EMPTY_OTP = ["", "", "", "", "", ""];
const FILLED_OTP = ["4", "8", "2", "9", "1", "6"];
const INVALID_EMAIL_ERROR = "Please enter a valid email address.";
const INCORRECT_OTP_ERROR = "That code didn't match. Try again.";
const USERNAME_TAKEN_ERROR = "This username is already taken.";
const PHOTO_REQUIRED_ERROR = "A profile photo is required";
const FILE_TOO_LARGE_ERROR =
  "This file is too large. Please use a PNG or JPG under 5MB.";
const INCORRECT_PASSWORD_ERROR = "Incorrect password. Try again or reset it.";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function App() {
  const [step, setStep] = useState<ActiveStep>("landing");
  const [authMethod, setAuthMethod] = useState<AuthMethod>("email");
  const [authInput, setAuthInput] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [otpDigits, setOtpDigits] = useState<string[]>(EMPTY_OTP);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [profile, setProfile] = useState<ProfileFormValues>(EMPTY_PROFILE);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [pendingCropSrc, setPendingCropSrc] = useState<string>(
    SAMPLE_PORTRAIT_DATA_URL,
  );
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [availabilitySaved, setAvailabilitySaved] = useState(false);
  const [availabilitySaveMode, setAvailabilitySaveMode] = useState<
    "idle" | "saving" | "saved"
  >("idle");
  const [availabilityInlineEdit, setAvailabilityInlineEdit] = useState(false);
  const [availabilityModalPreset, setAvailabilityModalPreset] =
    useState<AvailabilityModalPreset>("none");
  const [bookingsVariant, setBookingsVariant] =
    useState<BookingsCallVariant>("starts-8m");
  const [notificationVariant, setNotificationVariant] =
    useState<CallNotificationVariant>("upcoming-10m");

  const getActiveFrameId = (): FramePresetId => {
    switch (step) {
      case "landing":
        return "landing";
      case "auth":
        if (authError) return "3a-invalid";
        if (authMethod === "mobile") {
          return authInput.trim().length > 0 ? "3a-phone-filled" : "3a-phone-empty";
        }
        return authInput.trim().length > 0 ? "3a-filled" : "3a-empty";
      case "otp":
        if (otpError) return "3e-otp-error";
        return otpDigits.every((d) => /^\d$/.test(d))
          ? "3e-otp-filled"
          : "3e-otp-empty";
      case "password":
        if (passwordError) return "3b-error";
        return passwordInput.length > 0 ? "3b-filled" : "3b-empty";
      case "create-password":
        if (!newPasswordInput) return "3c-empty";
        return newPasswordInput.length >= 8 &&
          /[A-Za-z]/.test(newPasswordInput) &&
          /\d/.test(newPasswordInput) &&
          /[^A-Za-z0-9]/.test(newPasswordInput)
          ? "3c-filled"
          : "3c-weak";
      case "reset-password":
        return "3b-rec-1";
      case "check-inbox":
        return "3b-rec-2";
      case "crop":
        return "3f-crop";
      case "upload-failed":
        return "3f-upload-failed";
      case "website-preview":
        return "3g-preview";
      case "bookings-intro":
        return "c0-bookings";
      case "dashboard-home":
        return notificationVariant === "live-now"
          ? "c51b-notify-live"
          : "c51-notify-10m";
      case "availability":
        if (availabilityModalPreset !== "none") return availabilityModalPreset;
        if (availabilityInlineEdit) return "c25-add-hours";
        if (availabilitySaveMode === "saving") return "c40-saving";
        if (availabilitySaveMode === "saved") return "c40b-saved";
        return "c5-availability";
      case "bookings-dashboard":
        if (bookingsVariant === "fans-2h") return "c1-fans";
        if (bookingsVariant === "live-now") return "c1-live";
        if (bookingsVariant === "c23-details") return "c23-details";
        if (bookingsVariant === "c36-decline") return "c36-decline";
        if (bookingsVariant === "c1-declined") return "c1-declined";
        if (bookingsVariant === "c1-cancel-all") return "c1-cancel-all";
        return "c1-8min";
      case "profile": {
        if (usernameError) return "3f-taken";
        if (photoError === PHOTO_REQUIRED_ERROR) return "3f-err-required";
        if (photoError) return "3f-err-size";
        if (avatarUrl) return "3f-photo";
        const isFilled =
          profile.firstName.trim().length > 0 &&
          profile.lastName.trim().length > 0 &&
          profile.username.trim().length > 0;
        return isFilled ? "3f-filled" : "3f-empty";
      }
    }
  };

  const selectPreset = (preset: FramePresetId) => {
    switch (preset) {
      case "landing":
        setStep("landing");
        break;
      case "3a-empty":
        setAuthMethod("email");
        setAuthInput("");
        setAuthError(null);
        setStep("auth");
        break;
      case "3a-filled":
        setAuthMethod("email");
        setAuthInput("aanya@example.com");
        setAuthError(null);
        setStep("auth");
        break;
      case "3a-invalid":
        setAuthMethod("email");
        setAuthInput("aanya.kapoor");
        setAuthError(INVALID_EMAIL_ERROR);
        setStep("auth");
        break;
      case "3a-phone-empty":
        setAuthMethod("mobile");
        setAuthInput("");
        setAuthError(null);
        setStep("auth");
        break;
      case "3a-phone-filled":
        setAuthMethod("mobile");
        setAuthInput("+91 98765 43210");
        setAuthError(null);
        setStep("auth");
        break;
      case "3e-otp-empty":
        setAuthMethod("mobile");
        setAuthInput((prev) => prev || "+91 98765 43210");
        setOtpDigits(EMPTY_OTP);
        setOtpError(null);
        setStep("otp");
        break;
      case "3e-otp-filled":
        setAuthMethod("mobile");
        setAuthInput((prev) => prev || "+91 98765 43210");
        setOtpDigits(FILLED_OTP);
        setOtpError(null);
        setStep("otp");
        break;
      case "3e-otp-error":
        setAuthMethod("mobile");
        setAuthInput((prev) => prev || "+91 98765 43210");
        setOtpDigits(FILLED_OTP);
        setOtpError(INCORRECT_OTP_ERROR);
        setStep("otp");
        break;
      case "3b-empty":
        setAuthMethod("email");
        setAuthInput("aanya@example.com");
        setPasswordInput("");
        setPasswordError(null);
        setStep("password");
        break;
      case "3b-filled":
        setAuthMethod("email");
        setAuthInput("aanya@example.com");
        setPasswordInput("••••••••");
        setPasswordError(null);
        setStep("password");
        break;
      case "3b-error":
        setAuthMethod("email");
        setAuthInput("aanya@example.com");
        setPasswordInput("••••••••");
        setPasswordError(INCORRECT_PASSWORD_ERROR);
        setStep("password");
        break;
      case "3c-empty":
        setAuthMethod("email");
        setAuthInput("new.creator@example.com");
        setNewPasswordInput("");
        setStep("create-password");
        break;
      case "3c-filled":
        setAuthMethod("email");
        setAuthInput("new.creator@example.com");
        setNewPasswordInput("Aanya@2026");
        setStep("create-password");
        break;
      case "3c-weak":
        setAuthMethod("email");
        setAuthInput("new.creator@example.com");
        setNewPasswordInput("weak123");
        setStep("create-password");
        break;
      case "3b-rec-1":
        setAuthMethod("email");
        setAuthInput("aanya@example.com");
        setStep("reset-password");
        break;
      case "3b-rec-2":
        setAuthMethod("email");
        setAuthInput("aanya@example.com");
        setStep("check-inbox");
        break;
      case "3f-empty":
        setProfile(EMPTY_PROFILE);
        setPhotoError(null);
        setUsernameError(null);
        setAvatarUrl(null);
        setStep("profile");
        break;
      case "3f-filled":
        setProfile(FILLED_PROFILE);
        setPhotoError(null);
        setUsernameError(null);
        setAvatarUrl(null);
        setStep("profile");
        break;
      case "3f-taken":
        setProfile(FILLED_PROFILE);
        setPhotoError(null);
        setUsernameError(USERNAME_TAKEN_ERROR);
        setAvatarUrl(null);
        setStep("profile");
        break;
      case "3f-err-required":
        setProfile(FILLED_PROFILE);
        setAvatarUrl(null);
        setUsernameError(null);
        setPhotoError(PHOTO_REQUIRED_ERROR);
        setStep("profile");
        break;
      case "3f-err-size":
        setProfile(FILLED_PROFILE);
        setAvatarUrl(null);
        setUsernameError(null);
        setPhotoError(FILE_TOO_LARGE_ERROR);
        setStep("profile");
        break;
      case "3f-crop":
        setProfile((prev) => (prev.firstName ? prev : FILLED_PROFILE));
        setPhotoError(null);
        setUsernameError(null);
        setPendingCropSrc(SAMPLE_PORTRAIT_DATA_URL);
        setStep("crop");
        break;
      case "3f-upload-failed":
        setProfile((prev) => (prev.firstName ? prev : FILLED_PROFILE));
        setStep("upload-failed");
        break;
      case "3f-photo":
        setProfile(FILLED_PROFILE);
        setPhotoError(null);
        setUsernameError(null);
        setAvatarUrl(SAMPLE_PORTRAIT_DATA_URL);
        setStep("profile");
        break;
      case "3g-preview":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setStep("website-preview");
        break;
      case "c0-bookings":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setStep("bookings-intro");
        break;
      case "c5-availability":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setAvailabilitySaveMode("idle");
        setAvailabilityInlineEdit(false);
        setAvailabilityModalPreset("none");
        setStep("availability");
        break;
      case "c25-add-hours":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setAvailabilitySaveMode("idle");
        setAvailabilityInlineEdit(true);
        setAvailabilityModalPreset("none");
        setStep("availability");
        break;
      case "c26-copy":
      case "c26b-match":
      case "c27-unavail":
      case "c41-leave":
      case "c42-tab":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setAvailabilitySaveMode("idle");
        setAvailabilityInlineEdit(false);
        setAvailabilityModalPreset(preset);
        setStep("availability");
        break;
      case "c40-saving":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setAvailabilitySaveMode("saving");
        setAvailabilityInlineEdit(false);
        setAvailabilityModalPreset("none");
        setStep("availability");
        break;
      case "c40b-saved":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setAvailabilitySaveMode("saved");
        setAvailabilityInlineEdit(false);
        setAvailabilityModalPreset("none");
        setStep("availability");
        break;
      case "c1-fans":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("fans-2h");
        setStep("bookings-dashboard");
        break;
      case "c1-8min":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("starts-8m");
        setStep("bookings-dashboard");
        break;
      case "c1-live":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("live-now");
        setStep("bookings-dashboard");
        break;
      case "c23-details":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("c23-details");
        setStep("bookings-dashboard");
        break;
      case "c36-decline":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("c36-decline");
        setStep("bookings-dashboard");
        break;
      case "c1-declined":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("c1-declined");
        setStep("bookings-dashboard");
        break;
      case "c1-cancel-all":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setBookingsVariant("c1-cancel-all");
        setStep("bookings-dashboard");
        break;
      case "c51-notify-10m":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setNotificationVariant("upcoming-10m");
        setStep("dashboard-home");
        break;
      case "c51b-notify-live":
        setProfile((prev) => (prev.username ? prev : FILLED_PROFILE));
        setNotificationVariant("live-now");
        setStep("dashboard-home");
        break;
    }
  };

  const activeFrame = getActiveFrameId();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white">
        {step === "website-preview" ? (
          <WebsitePreviewPage
            username={profile.username || "aanya"}
            fullName={
              profile.firstName
                ? `${profile.firstName} ${profile.lastName}`.trim()
                : "Maya Chen"
            }
            avatarUrl={avatarUrl}
            onCompleteWebsite={() => setStep("bookings-intro")}
            onSkipToDashboard={() => setStep("bookings-intro")}
          />
        ) : step === "bookings-intro" ? (
          <BookingsIntroPage
            username={profile.username || "aanya"}
            availabilitySaved={availabilitySaved}
            onSetupBookings={() => {
              setAvailabilitySaveMode("idle");
              setAvailabilityInlineEdit(false);
              setAvailabilityModalPreset("none");
              setStep("availability");
            }}
            onOpenWebsitePreview={() => setStep("website-preview")}
          />
        ) : step === "availability" ? (
          <AvailabilityPage
            username={profile.username || "aanya"}
            initialSaveState={availabilitySaveMode}
            initialInlineEdit={availabilityInlineEdit}
            initialModalPreset={availabilityModalPreset}
            onBackToBookings={() => {
              setAvailabilityModalPreset("none");
              setStep(
                availabilitySaved ? "bookings-dashboard" : "bookings-intro",
              );
            }}
            onOpenWebsitePreview={() => setStep("website-preview")}
            onAvailabilitySaved={() => {
              setAvailabilitySaved(true);
              setAvailabilitySaveMode("saved");
              setAvailabilityInlineEdit(false);
              setAvailabilityModalPreset("none");
            }}
          />
        ) : step === "bookings-dashboard" ? (
          <BookingsDashboardPage
            username={profile.username || "aanya"}
            callVariant={bookingsVariant}
            onManageAvailability={() => {
              setAvailabilitySaveMode("idle");
              setAvailabilityInlineEdit(false);
              setAvailabilityModalPreset("none");
              setStep("availability");
            }}
            onOpenWebsitePreview={() => setStep("website-preview")}
          />
        ) : step === "dashboard-home" ? (
          <DashboardHomePage
            firstName={profile.firstName || "Aanya"}
            username={profile.username || "aanya"}
            notificationVariant={notificationVariant}
            onOpenWebsitePreview={() => setStep("website-preview")}
            onOpenBookings={() => {
              setBookingsVariant("starts-8m");
              setStep("bookings-dashboard");
            }}
            onJoinCall={(variant) => {
              setBookingsVariant(
                variant === "live-now" ? "live-now" : "starts-8m",
              );
              setStep("bookings-dashboard");
            }}
          />
        ) : (
          <>
            {/* Page 1: Landing Page — Lo-Fi (Dummy) */}
            <LandingPage
              isModalOpen={step !== "landing"}
              onOpenAuth={() => {
                setAuthMethod("email");
                setAuthInput("");
                setAuthError(null);
                setStep("auth");
              }}
            />

            {/* Modal Flow */}
            <AnimatePresence mode="wait">
              {step === "auth" && (
                <CreatorAuthModal
                  key="step-auth"
                  authMethod={authMethod}
                  inputValue={authInput}
                  errorMessage={authError}
                  onAuthMethodChange={setAuthMethod}
                  onInputChange={setAuthInput}
                  onClearError={() => setAuthError(null)}
                  onContinue={() => {
                    if (authMethod === "mobile") {
                      setOtpDigits(EMPTY_OTP);
                      setOtpError(null);
                      setStep("otp");
                      return;
                    }
                    const trimmed = authInput.trim();
                    if (!EMAIL_REGEX.test(trimmed)) {
                      setAuthError(INVALID_EMAIL_ERROR);
                      return;
                    }
                    setAuthError(null);
                    if (trimmed.toLowerCase().includes("new")) {
                      setNewPasswordInput("");
                      setStep("create-password");
                    } else {
                      setPasswordInput("");
                      setPasswordError(null);
                      setStep("password");
                    }
                  }}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "otp" && (
                <OtpVerificationModal
                  key="step-otp"
                  phoneNumber={authInput}
                  digits={otpDigits}
                  errorMessage={otpError}
                  onDigitsChange={setOtpDigits}
                  onClearError={() => setOtpError(null)}
                  onBack={() => setStep("auth")}
                  onVerify={() => {
                    if (otpDigits.join("") === "000000") {
                      setOtpError(INCORRECT_OTP_ERROR);
                      return;
                    }
                    setOtpError(null);
                    setPhotoError(null);
                    setUsernameError(null);
                    setStep("profile");
                  }}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "password" && (
                <EnterPasswordModal
                  key="step-password"
                  email={authInput}
                  password={passwordInput}
                  errorMessage={passwordError}
                  onPasswordChange={setPasswordInput}
                  onClearError={() => setPasswordError(null)}
                  onBack={() => setStep("auth")}
                  onForgotPassword={() => setStep("reset-password")}
                  onLogin={() => {
                    if (passwordInput.trim().toLowerCase() === "wrong") {
                      setPasswordError(INCORRECT_PASSWORD_ERROR);
                      return;
                    }
                    setPasswordError(null);
                    setPhotoError(null);
                    setUsernameError(null);
                    setStep("profile");
                  }}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "create-password" && (
                <CreatePasswordModal
                  key="step-create-password"
                  email={authInput}
                  password={newPasswordInput}
                  forceShowWeakError={activeFrame === "3c-weak"}
                  onPasswordChange={setNewPasswordInput}
                  onBack={() => setStep("auth")}
                  onCreateAccount={() => {
                    setPhotoError(null);
                    setUsernameError(null);
                    setStep("profile");
                  }}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "reset-password" && (
                <ResetPasswordModal
                  key="step-reset-password"
                  email={authInput}
                  onBack={() => setStep("password")}
                  onEditEmail={() => setStep("auth")}
                  onSendResetLink={() => setStep("check-inbox")}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "check-inbox" && (
                <CheckInboxModal
                  key="step-check-inbox"
                  email={authInput}
                  onBack={() => setStep("reset-password")}
                  onBackToLogin={() => setStep("password")}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "profile" && (
                <ProfileCompletionModal
                  key="step-profile"
                  values={profile}
                  avatarUrl={avatarUrl}
                  photoError={photoError}
                  usernameError={usernameError}
                  onChange={setProfile}
                  onPhotoError={setPhotoError}
                  onClearUsernameError={() => setUsernameError(null)}
                  onPickPhoto={(dataUrl) => {
                    setPendingCropSrc(dataUrl);
                    setStep("crop");
                  }}
                  onComplete={() => {
                    if (profile.username.trim().toLowerCase() === "taken") {
                      setUsernameError(USERNAME_TAKEN_ERROR);
                      return;
                    }
                    setUsernameError(null);
                    setStep("website-preview");
                  }}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "crop" && (
                <CropPhotoModal
                  key="step-crop"
                  imageSrc={pendingCropSrc}
                  onCancel={() => setStep("profile")}
                  onSave={(croppedUrl) => {
                    setAvatarUrl(croppedUrl);
                    setPhotoError(null);
                    setStep("profile");
                  }}
                  onClose={() => setStep("landing")}
                />
              )}

              {step === "upload-failed" && (
                <UploadFailedModal
                  key="step-upload-failed"
                  onCancel={() => setStep("profile")}
                  onTryAgain={() => {
                    setPendingCropSrc(SAMPLE_PORTRAIT_DATA_URL);
                    setStep("crop");
                  }}
                  onClose={() => setStep("landing")}
                />
              )}
            </AnimatePresence>
          </>
        )}

        {/* Figma Frame Switcher Bar */}
        <div
          className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)] overflow-x-auto flex items-center gap-1 rounded-full border border-neutral-200 bg-white/95 p-1 shadow-lg backdrop-blur-sm"
          aria-label="Figma page switcher"
        >
          {FRAME_TABS.map((tab) => {
            const isActive = activeFrame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectPreset(tab.id)}
                className={`whitespace-nowrap px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#18181b] text-white"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
