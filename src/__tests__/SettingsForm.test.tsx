import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SettingsForm } from '../components/SettingsForm';
import { describe, it, expect } from 'vitest';

describe('SettingsForm Component', () => {
  it('should render the form with all fields empty and Save button disabled initially', () => {
    render(<SettingsForm />);

    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('');
    expect(screen.getByLabelText(/New Password/i)).toHaveValue('');
    expect(screen.getByLabelText(/Confirm Password/i)).toHaveValue('');

    expect(screen.getByRole('button', { name: /Save Settings/i })).toBeDisabled();
  });

  it('should show validation errors when fields are touched (blurred) empty', () => {
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/New Password/i);

    // Blur name field
    fireEvent.blur(nameInput);
    expect(screen.getByText('Full Name is required.')).toBeInTheDocument();

    // Blur email field
    fireEvent.blur(emailInput);
    expect(screen.getByText('Email address is required.')).toBeInTheDocument();

    // Blur password field
    fireEvent.blur(passwordInput);
    expect(screen.getByText('Password is required.')).toBeInTheDocument();
  });

  it('should validate RFC email format', () => {
    render(<SettingsForm />);
    const emailInput = screen.getByLabelText(/Email Address/i);

    // Type invalid email and blur
    fireEvent.change(emailInput, { target: { value: 'plainaddress' } });
    fireEvent.blur(emailInput);
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();

    // Type valid email
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    expect(screen.queryByText('Please enter a valid email address.')).not.toBeInTheDocument();
  });

  it('should validate password strength requirements', () => {
    render(<SettingsForm />);
    const passwordInput = screen.getByLabelText(/New Password/i);

    // Short password
    fireEvent.change(passwordInput, { target: { value: 'Ab1' } });
    fireEvent.blur(passwordInput);
    expect(screen.getByText('Password must be at least 8 characters.')).toBeInTheDocument();

    // Missing uppercase
    fireEvent.change(passwordInput, { target: { value: 'lowercase1' } });
    expect(screen.getByText('Password must contain at least one uppercase letter.')).toBeInTheDocument();

    // Missing lowercase
    fireEvent.change(passwordInput, { target: { value: 'UPPERCASE1' } });
    expect(screen.getByText('Password must contain at least one lowercase letter.')).toBeInTheDocument();

    // Missing digit
    fireEvent.change(passwordInput, { target: { value: 'NoDigitsPwd' } });
    expect(screen.getByText('Password must contain at least one digit.')).toBeInTheDocument();

    // Valid strength
    fireEvent.change(passwordInput, { target: { value: 'StrongPwd1' } });
    expect(screen.queryByText(/Password must contain/i)).not.toBeInTheDocument();
    expect(screen.queryByText('Password must be at least 8 characters.')).not.toBeInTheDocument();
  });

  it('should validate that confirm password matches password', () => {
    render(<SettingsForm />);
    const passwordInput = screen.getByLabelText(/New Password/i);
    const confirmInput = screen.getByLabelText(/Confirm Password/i);

    fireEvent.change(passwordInput, { target: { value: 'StrongPwd1' } });
    fireEvent.change(confirmInput, { target: { value: 'DifferentPwd1' } });
    fireEvent.blur(confirmInput);

    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument();

    // Correct confirm password
    fireEvent.change(confirmInput, { target: { value: 'StrongPwd1' } });
    expect(screen.queryByText('Passwords do not match.')).not.toBeInTheDocument();
  });

  it('should enable Save button and show success notification upon valid submission', async () => {
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/New Password/i);
    const confirmInput = screen.getByLabelText(/Confirm Password/i);
    const saveButton = screen.getByRole('button', { name: /Save Settings/i });

    // Fill valid data
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'StrongPwd1' } });
    fireEvent.change(confirmInput, { target: { value: 'StrongPwd1' } });

    // Verify button is enabled
    expect(saveButton).not.toBeDisabled();

    // Submit
    fireEvent.click(saveButton);

    // Verify loading spinner is present
    expect(screen.getByRole('button', { name: /Save Settings/i })).toBeDisabled();

    // Wait for success alert
    await waitFor(() => {
      expect(screen.getByText('Settings saved successfully!')).toBeInTheDocument();
    }, { timeout: 1500 });
  });

  it('should reset form when cancel button is clicked', () => {
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const cancelButton = screen.getByRole('button', { name: /Cancel/i });

    // Fill data
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });

    // Blur fields to trigger errors/touched
    fireEvent.blur(nameInput);
    
    // Click Cancel
    fireEvent.click(cancelButton);

    // Verify values reset
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(screen.queryByText('Full Name is required.')).not.toBeInTheDocument();
  });
});
