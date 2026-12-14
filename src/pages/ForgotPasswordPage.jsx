// 5. Reset password for an existing mock account
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const newPasswordValue = watch('newPassword');

  function onSubmit(data) {
    setErrorMsg('');
    setSuccessMsg('');
    const result = resetPassword({
      email: data.email,
      newPassword: data.newPassword,
    });

    if (!result.success) {
      setErrorMsg(result.message);
      return;
    }

    setSuccessMsg('Password updated! You can now log in with your new password.');
    reset();
  }

  return (
    <section className="auth-card">
      <h1>Reset your password</h1>
      <p className="muted">Enter your registered email and choose a new password.</p>

      {errorMsg && <div className="alert alert-error">{errorMsg}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <form onSubmit={handleSubmit(onSubmit)} className="form-stack" noValidate>
        <div className="form-field">
          <label htmlFor="email">Registered Email</label>
          <input
            id="email"
            type="email"
            placeholder="alex@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="newPassword">New Password</label>
          <input
            id="newPassword"
            type="password"
            placeholder="At least 6 characters"
            {...register('newPassword', {
              required: 'New password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            })}
          />
          {errors.newPassword && <span className="field-error">{errors.newPassword.message}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="confirmPassword">Confirm New Password</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Re-enter your new password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === newPasswordValue || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && (
            <span className="field-error">{errors.confirmPassword.message}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Reset Password
        </button>
      </form>

      <p className="auth-switch">
        Remembered it? <Link to="/login">Back to Log In</Link>
      </p>
    </section>
  );
}