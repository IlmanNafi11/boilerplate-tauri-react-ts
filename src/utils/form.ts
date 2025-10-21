export const sanitizeInput = (value: string): string => {
  return value.trim();
};

export const sanitizeEmail = (email: string): string => {
  return email.trim().toLowerCase();
};

export const hasFormErrors = (errors: Record<string, string | undefined>): boolean => {
  return Object.values(errors).some((error) => error !== undefined && error !== null);
};

export const clearFormErrors = (
  errors: Record<string, string | undefined>,
  fields: string[]
): Record<string, string | undefined> => {
  const newErrors = { ...errors };
  fields.forEach((field) => {
    delete newErrors[field];
  });
  return newErrors;
};

export const getErrorMessage = (
  error: unknown,
  fallbackMessage = "Terjadi kesalahan"
): string => {
  if (typeof error === "string") {
    return error;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    if ("message" in error) {
      return String(error.message);
    }
  }

  return fallbackMessage;
};

export const isFormDirty = <T extends Record<string, unknown>>(
  initialValues: T,
  currentValues: T
): boolean => {
  return JSON.stringify(initialValues) !== JSON.stringify(currentValues);
};

export const resetForm = <T extends Record<string, unknown>>(
  initialValues: T
): T => {
  return { ...initialValues };
};

export const validateFormData = <T extends Record<string, string>>(
  data: T,
  validators: Partial<Record<keyof T, (value: string) => string | null>>
): Record<keyof T, string | undefined> => {
  const errors: Record<keyof T, string | undefined> = {} as Record<keyof T, string | undefined>;

  (Object.keys(validators) as Array<keyof T>).forEach((key) => {
    const validator = validators[key];
    if (validator) {
      const error = validator(data[key]);
      if (error) {
        errors[key] = error;
      }
    }
  });

  return errors;
};
