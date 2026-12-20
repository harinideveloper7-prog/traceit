import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    setAuthError('');
    const result = login(data);

    if (!result.success) {
      setAuthError(result.message);
      return;
    }

    navigate('/');
  }

  return (
    <section className="auth-card">
      <h1>Welcome back</h1>
      <p className="muted">Log in to manage your reports and claims.</p>

      {authError && <div className="alert alert-error">{authError}</div>}

      <form onSubmit={handleSubmit(onSubmit)} className="form-stack" noValidate>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="alex@example.com"
            {...register('email', {
              required: 'Email is required',
              validate: (value) => value.includes('@') || 'Enter a valid email address',
            })}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>

        <div className="form-field">
          <div className="label-row">
            <label htmlFor="password">Password</label>
            <Link to="/forgot-password" className="link-primary">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Log In
        </button>
      </form>

      <p className="auth-switch">
        New to TraceIt? <Link to="/register">Create an account</Link>
      </p>
    </section>
  );
}
