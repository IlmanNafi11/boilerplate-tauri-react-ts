export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  FULLNAME_MIN_LENGTH: 3,
  PHONE_MIN_LENGTH: 10,
  PHONE_MAX_LENGTH: 15,
  POSTAL_CODE_LENGTH: 5,
  MAX_AGE: 150,
};

export const GENDER_OPTIONS = [
  { value: "male", label: "Laki-laki" },
  { value: "female", label: "Perempuan" },
  { value: "other", label: "Lainnya" },
];

export const ERROR_MESSAGES = {
  REQUIRED_FIELD: "Field ini wajib diisi",
  INVALID_EMAIL: "Format email tidak valid",
  PASSWORD_TOO_SHORT: "Password minimal 8 karakter",
  PASSWORD_REQUIRES_UPPERCASE: "Password harus mengandung minimal 1 huruf besar",
  PASSWORD_REQUIRES_LOWERCASE: "Password harus mengandung minimal 1 huruf kecil",
  PASSWORD_REQUIRES_NUMBER: "Password harus mengandung minimal 1 angka",
  FULLNAME_TOO_SHORT: "Nama lengkap minimal 3 karakter",
  INVALID_PHONE: "Nomor telepon tidak valid",
  INVALID_POSTAL_CODE: "Kode pos harus 5 digit",
  INVALID_DATE: "Format tanggal tidak valid",
  DATE_IN_FUTURE: "Tanggal lahir tidak boleh di masa depan",
  INVALID_AGE: "Tanggal lahir tidak valid",
  REGISTRATION_FAILED: "Registrasi gagal, silakan coba lagi",
  NETWORK_ERROR: "Terjadi kesalahan jaringan",
  UNKNOWN_ERROR: "Terjadi kesalahan yang tidak diketahui",
};

export const SUCCESS_MESSAGES = {
  REGISTRATION_SUCCESS: "Registrasi berhasil!",
  PROFILE_UPDATED: "Profil berhasil diperbarui",
  USER_CREATED: "Pengguna berhasil dibuat",
  USER_UPDATED: "Pengguna berhasil diperbarui",
  USER_DELETED: "Pengguna berhasil dihapus",
};

export const ROUTES = {
  HOME: "/",
  REGISTER: "/register",
  LOGIN: "/login",
  PROFILE: "/profile",
  USER_MANAGEMENT: "/user-management",
};
