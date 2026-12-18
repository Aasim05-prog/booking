import { useRef, type ChangeEvent, type FormEvent } from "react";
import { motion } from "motion/react";
import { AlertTriangleIcon, PlusIcon, UserAvatarIcon } from "./Icons";
import { ModalShell } from "./ModalShell";

export interface ProfileFormValues {
  firstName: string;
  lastName: string;
  username: string;
}

interface ProfileCompletionModalProps {
  values: ProfileFormValues;
  avatarUrl: string | null;
  photoError?: string | null;
  usernameError?: string | null;
  onChange: (next: ProfileFormValues) => void;
  onPhotoError?: (message: string | null) => void;
  onClearUsernameError?: () => void;
  onPickPhoto: (fileDataUrl: string) => void;
  onComplete: () => void;
  onClose: () => void;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg"]);
const USERNAME_SUGGESTIONS = ["aanya.kapoor", "aanya_k", "itsaanya"] as const;

export function ProfileCompletionModal({
  values,
  avatarUrl,
  photoError = null,
  usernameError = null,
  onChange,
  onPhotoError,
  onClearUsernameError,
  onPickPhoto,
  onComplete,
  onClose,
}: ProfileCompletionModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isFormFilled =
    values.firstName.trim().length > 0 &&
    values.lastName.trim().length > 0 &&
    values.username.trim().length > 0;

  const hasPhoto = Boolean(avatarUrl);
  const hasPhotoError = Boolean(photoError);
  const hasUsernameError = Boolean(usernameError);
  const canContinue = isFormFilled && !hasPhotoError;
  const previewUsername = values.username.trim() || "username";

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      onPhotoError?.("Invalid file type. Please use a PNG or JPG image.");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      onPhotoError?.(
        "This file is too large. Please use a PNG or JPG under 5MB.",
      );
      return;
    }

    onPhotoError?.(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onPickPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canContinue) return;
    onComplete();
  };

  const buttonBg = !isFormFilled
    ? "#e4e4e7"
    : hasPhotoError
      ? "#8e8e98"
      : hasPhoto
        ? "#5b25f5"
        : "#18181b";

  const buttonText = !isFormFilled ? "#a1a1aa" : "#ffffff";
  const buttonHoverBg = hasPhoto ? "#4c1cd9" : "#27272a";

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="profile-completion-title"
      className="pt-8 text-center"
    >
      <h2
        id="profile-completion-title"
        className="text-[18px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Complete your profile
      </h2>
      <p className="mt-1 text-[12.5px] text-[#71717a]">
        This is how fans will see you.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload profile photo"
      />

      {/* Avatar Upload / Preview */}
      <div className="mt-5 flex flex-col items-center">
        {avatarUrl ? (
          <>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`w-[68px] h-[68px] rounded-full overflow-hidden border cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#18181b]/20 ${
                hasPhotoError ? "border-[#b91c1c] border-[1.5px]" : "border-[#e4e4e7]"
              }`}
              aria-label="Replace profile photo"
            >
              <img
                src={avatarUrl}
                alt={`${values.firstName || "Creator"} avatar`}
                className="w-full h-full object-cover"
              />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 text-[11.5px] font-medium text-[#52525b] underline underline-offset-2 hover:text-[#18181b] transition-colors cursor-pointer"
            >
              Replace Photo
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload profile photo"
            className={`relative w-[68px] h-[68px] rounded-full bg-[#dcdcdc] hover:bg-[#d2d2d5] transition-colors flex items-center justify-center cursor-pointer ${
              hasPhotoError ? "border-[1.5px] border-[#b91c1c]" : ""
            }`}
          >
            <UserAvatarIcon className="w-7 h-7 text-[#52525b]" />
            <span className="absolute -bottom-0.5 -right-0.5 w-[22px] h-[22px] rounded-full bg-[#18181b] text-white border-2 border-white flex items-center justify-center">
              <PlusIcon className="w-2.5 h-2.5" />
            </span>
          </button>
        )}

        {hasPhotoError && (
          <p
            role="alert"
            className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#b91c1c]"
          >
            <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{photoError}</span>
          </p>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-5 text-left">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="profile-first-name"
              className="block text-[11.5px] font-medium text-[#52525b] mb-1.5"
            >
              First Name
            </label>
            <input
              id="profile-first-name"
              type="text"
              value={values.firstName}
              onChange={(e) => onChange({ ...values, firstName: e.target.value })}
              placeholder="First name"
              className="w-full h-[40px] px-3 rounded-[8px] border border-[#e4e4e7] bg-white text-[13px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none focus:border-[#18181b] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="profile-last-name"
              className="block text-[11.5px] font-medium text-[#52525b] mb-1.5"
            >
              Last Name
            </label>
            <input
              id="profile-last-name"
              type="text"
              value={values.lastName}
              onChange={(e) => onChange({ ...values, lastName: e.target.value })}
              placeholder="Last name"
              className="w-full h-[40px] px-3 rounded-[8px] border border-[#e4e4e7] bg-white text-[13px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none focus:border-[#18181b] transition-colors"
            />
          </div>
        </div>

        <div className="mt-3.5">
          <label
            htmlFor="profile-username"
            className="block text-[11.5px] font-medium text-[#52525b] mb-1.5"
          >
            Username
          </label>
          <input
            id="profile-username"
            type="text"
            value={values.username}
            onChange={(e) => {
              onChange({
                ...values,
                username: e.target.value.replace(/\s+/g, "").toLowerCase(),
              });
              onClearUsernameError?.();
            }}
            placeholder="Choose a username"
            aria-invalid={hasUsernameError || undefined}
            className={`w-full h-[40px] px-3 rounded-[8px] border bg-white text-[13px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none transition-colors ${
              hasUsernameError
                ? "border-[#b91c1c] focus:border-[#b91c1c]"
                : "border-[#e4e4e7] focus:border-[#18181b]"
            }`}
          />

          {hasUsernameError && (
            <div className="mt-2 space-y-1.5">
              <p
                role="alert"
                className="flex items-center gap-1.5 text-[11px] text-[#b91c1c]"
              >
                <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{usernameError}</span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[#71717a]">
                <span>Try:</span>
                {USERNAME_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      onChange({ ...values, username: suggestion });
                      onClearUsernameError?.();
                    }}
                    className="rounded-full bg-[#f4f4f5] hover:bg-[#e4e4e7] px-2.5 py-0.5 text-[#3f3f46] font-medium transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="mt-3.5 text-center text-[11.5px] text-[#8a8a90]">
          creators.app/{previewUsername}
        </p>

        <motion.button
          type="submit"
          disabled={!canContinue}
          animate={{
            backgroundColor: buttonBg,
            color: buttonText,
          }}
          whileHover={
            canContinue ? { backgroundColor: buttonHoverBg } : undefined
          }
          whileTap={canContinue ? { scale: 0.99 } : undefined}
          transition={{ duration: 0.18 }}
          className={`mt-4 w-full h-[42px] rounded-[8px] text-[13px] font-medium flex items-center justify-center ${
            canContinue ? "cursor-pointer" : "cursor-not-allowed"
          }`}
        >
          Continue
        </motion.button>
      </form>
    </ModalShell>
  );
}
