import React from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Notification } from './ui/Notification';
import { useSettingsForm, type SettingsFormData } from '../hooks/useSettingsForm';

export const SettingsForm: React.FC = () => {
  const {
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
  } = useSettingsForm();

  const getError = (field: keyof SettingsFormData) => {
    return touched[field] ? errors[field] : undefined;
  };

  return (
    <Card className="max-w-md mx-auto">
      <div className="flex flex-col gap-5">
        {/* Header */}
        <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Settings
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Manage your account settings and update your security password.
          </p>
        </div>

        {/* Success / Error Notification */}
        <Notification
          message={notification.message}
          type={notification.type}
          isVisible={notification.visible}
          onClose={dismissNotification}
        />

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <fieldset className="flex flex-col gap-4" disabled={isLoading}>
            {/* Full Name */}
            <Input
              label="Full Name"
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={() => handleBlur('fullName')}
              error={getError('fullName')}
              placeholder="Full name"
              required
            />

            {/* Email Address */}
            <Input
              label="Email Address"
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={() => handleBlur('email')}
              error={getError('email')}
              placeholder="you@example.com"
              required
            />

            {/* Password */}
            <div>
              <Input
                label="New Password"
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={() => handleBlur('password')}
                error={getError('password')}
                placeholder="New password"
                required
              />
              {!errors.password && (
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 select-none">
                  Must be &ge; 8 characters with at least one uppercase, lowercase, and digit.
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <Input
              label="Confirm Password"
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={() => handleBlur('confirmPassword')}
              error={getError('confirmPassword')}
              placeholder="Confirm new password"
              required
            />
          </fieldset>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 mt-1">
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
              disabled={isLoading}
              className="px-3"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSaveDisabled}
              isLoading={isLoading}
              className="px-4"
            >
              Save Settings
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
};
