import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportsContext';

const CATEGORIES = ['Electronics', 'Accessories', 'Bags', 'Personal Items', 'Documents', 'Keys'];

export default function ReportItemPage() {
  const { user } = useAuth();
  const { addReport } = useReports();
  const [createdItem, setCreatedItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: 'lost',
      category: 'Electronics',
      date: new Date().toISOString().split('T')[0],
    },
  });

  function onSubmit(data) {
    const newReport = addReport(data, user);
    setCreatedItem(newReport);
    reset({
      title: '',
      type: 'lost',
      category: 'Electronics',
      location: '',
      date: new Date().toISOString().split('T')[0],
      description: '',
      image: '',
    });
  }

  return (
    <section className="form-card">
      <h1>Report an Item</h1>
      <p className="muted">Share details so the community can help reconnect it with its owner.</p>

      {createdItem && (
        <div className="alert alert-success">
          Report submitted for <strong>{createdItem.title}</strong>!{' '}
          <Link to={`/items/${createdItem.id}`} className="link-primary">
            View Item
          </Link>{' '}
          or{' '}
          <Link to="/" className="link-primary">
            Back to Discover
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="form-stack" noValidate>
        <div className="form-field">
          <label htmlFor="title">Item Name</label>
          <input
            id="title"
            type="text"
            placeholder="e.g., Black Leather Wallet"
            {...register('title', {
              required: 'Item name is required',
              minLength: { value: 3, message: 'Enter at least 3 characters' },
            })}
          />
          {errors.title && <span className="field-error">{errors.title.message}</span>}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="type">Report Type</label>
            <select id="type" {...register('type', { required: 'Select Lost or Found' })}>
              <option value="lost">Lost Item</option>
              <option value="found">Found Item</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="category">Category</label>
            <select id="category" {...register('category', { required: 'Category is required' })}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              placeholder="e.g., Central Library, 2nd Floor"
              {...register('location', { required: 'Location is required' })}
            />
            {errors.location && <span className="field-error">{errors.location.message}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              {...register('date', { required: 'Date is required' })}
            />
            {errors.date && <span className="field-error">{errors.date.message}</span>}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            placeholder="Include color, brand, or unique details..."
            {...register('description', {
              required: 'Description is required',
              minLength: { value: 10, message: 'Add at least 10 characters of detail' },
            })}
          />
          {errors.description && <span className="field-error">{errors.description.message}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="image">Image URL (optional)</label>
          <input
            id="image"
            type="url"
            placeholder="https://example.com/photo.jpg"
            {...register('image')}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Report
        </button>
      </form>
    </section>
  );
}