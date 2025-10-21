export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): string | null => {
  if (password.length < 8) {
    return "Password minimal 8 karakter";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password harus mengandung minimal 1 huruf besar";
  }

  if (!/[a-z]/.test(password)) {
    return "Password harus mengandung minimal 1 huruf kecil";
  }

  if (!/[0-9]/.test(password)) {
    return "Password harus mengandung minimal 1 angka";
  }

  return null;
};

export const validateRequired = (value: string, fieldName: string): string | null => {
  if (!value || value.trim() === "") {
    return `${fieldName} tidak boleh kosong`;
  }
  return null;
};

export const validateFullName = (name: string): string | null => {
  if (!name || name.trim() === "") {
    return "Nama lengkap tidak boleh kosong";
  }

  if (name.trim().length < 3) {
    return "Nama lengkap minimal 3 karakter";
  }

  return null;
};

export const validatePhone = (phone: string): string | null => {
  if (!phone) return null;

  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phone.replace(/[\s-]/g, ""))) {
    return "Nomor telepon tidak valid";
  }

  return null;
};

export const validatePostalCode = (postalCode: string): string | null => {
  if (!postalCode) return null;

  const postalCodeRegex = /^[0-9]{5}$/;
  if (!postalCodeRegex.test(postalCode)) {
    return "Kode pos harus 5 digit";
  }

  return null;
};

export const validateDateOfBirth = (dateString: string): string | null => {
  if (!dateString) return null;

  const date = new Date(dateString);
  const now = new Date();

  if (isNaN(date.getTime())) {
    return "Format tanggal tidak valid";
  }

  if (date > now) {
    return "Tanggal lahir tidak boleh di masa depan";
  }

  const age = now.getFullYear() - date.getFullYear();
  if (age > 150) {
    return "Tanggal lahir tidak valid";
  }

  return null;
};
