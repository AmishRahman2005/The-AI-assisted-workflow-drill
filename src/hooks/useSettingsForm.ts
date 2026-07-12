import { useState, useMemo } from 'react';

export interface SettingsFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const useSettingsForm = (onSaveSuccess?: () => void) => {
  const [formData, setFormData] = useState<SettingsFormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [touched, setTouched] = useState<Record<keyof SettingsFormData, boolean>>({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
    visible: boolean;
  }>({
    message: '',
    type: 'success',
    visible: false,
  });

  // Dynamic Validation Errors (derived state to avoid synchronization bugs)
  const errors = useMemo(() => {
    const errs: Partial<Record<keyof SettingsFormData, string>> = {};

    // Full Name
    if (!formData.fullName.trim()) {
      errs.fullName = 'Full Name is required.';
    }

    // Email (RFC-compliant regex)
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }

    // Password strength check
    if (!formData.password) {
      errs.password = 'Password is required.';
    } else {
      if (formData.password.length < 8) {
        errs.password = 'Password must be at least 8 characters.';
      } else if (!/[A-Z]/.test(formData.password)) {
        errs.password = 'Password must contain at least one uppercase letter.';
      } else if (!/[a-z]/.test(formData.password)) {
        errs.password = 'Password must contain at least one lowercase letter.';
      } else if (!/[0-9]/.test(formData.password)) {
        errs.password = 'Password must contain at least one digit.';
      }
    }

    // Confirm Password
    if (formData.confirmPassword !== formData.password) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    return errs;
  }, [formData]);

  const isSaveDisabled = useMemo(() => {
    return Object.keys(errors).length > 0;
  }, [errors]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (field: keyof SettingsFormData) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({
      message,
      type,
      visible: true,
    });
  };

  const dismissNotification = () => {
    setNotification((prev) => ({
      ...prev,
      visible: false,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched on submit attempt
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    if (isSaveDisabled) {
      showNotification('Please resolve validation errors before saving.', 'error');
      return;
    }

    setIsLoading(true);
    dismissNotification();

    try {
      // Simulate API saving settings
      await new Promise((resolve) => setTimeout(resolve, 800));
      showNotification('Settings saved successfully!', 'success');
      onSaveSuccess?.();
    } catch {
      showNotification('Failed to save settings. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    setTouched({
      fullName: false,
      email: false,
      password: false,
      confirmPassword: false,
    });
    dismissNotification();
  };

  return {
    formData,
    touched,
    errors,
    isSaveDisabled,
    isLoading,
    notification,
    handleChange,
    handleBlur,
    handleSubmit,
    handleCancel,
    dismissNotification,
  };
};
