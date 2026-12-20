import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      city: user.city || '',
    },
  });

  function startEditing() {
    setSavedMessage('');
    reset({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      city: user.city || '',
    });
    setIsEditing(true);
  }

  function onSubmit(data) {
    updateProfile(data);
    setIsEditing(false);
    setSavedMessage('Profile updated successfully!');
  }

  const firstLetter = user.name ? user.name[0].toUpperCase() : 'U';

  return (
    <section className="form-card">
      <div className="profile-header">
        <div className="avatar-circle">{firstLetter}</div>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
      </div>

      {savedMessage && <div className="alert alert-success">{savedMessage}</div>}

      {!isEditing ? (
        <div className="profile-details">
          <dl className="meta-grid">
            <div>
              <dt>Full Name</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{user.phone || 'Not added yet'}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{user.city || 'Not added yet'}</dd>
            </div>
          </dl>

          <button onClick={startEditing} className="btn btn-primary">
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="form-stack" noValidate>
          <div className="form-field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              {...register('name', {
                required: 'Full name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
              })}
            />
            {errors.name && <span className="field-error">{errors.name.message}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'Email is required',
                validate: (value) => value.includes('@') || 'Enter a valid email address',
              })}
            />
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" type="tel" placeholder="+971 50 123 4567" {...register('phone')} />
            </div>

            <div className="form-field">
              <label htmlFor="city">City (optional)</label>
              <input id="city" type="text" placeholder="Abu Dhabi" {...register('city')} />
            </div>
          </div>

          <div className="claim-actions">
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
