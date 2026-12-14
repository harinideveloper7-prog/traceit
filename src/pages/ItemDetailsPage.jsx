import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportsContext';
import StatusBadge from '../components/StatusBadge';
export default function ItemDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { items, loading, submitClaim } = useReports();

  const [claimMessage, setClaimMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [claimSuccess, setClaimSuccess] = useState(false);

  if (loading && items.length === 0) {
    return <div className="state-box">Loading item details...</div>;
  }

  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return (
      <div className="state-box">
        <p>Item not found.</p>
        <Link to="/" className="btn btn-secondary">
          ← Back to Discover
        </Link>
      </div>
    );
  }

  const isOwner = user && user.id === item.ownerId;
  const alreadyClaimedByUser = user && item.claims.some((c) => c.claimantId === user.id);
  const badgeStatus = item.status === 'claimed' ? 'claimed' : item.type;

  function handleClaimSubmit(e) {
    e.preventDefault();
    if (claimMessage.trim().length < 10) {
      setFormError('Please provide at least 10 characters explaining how you can identify this item.');
      return;
    }

    setFormError('');
    submitClaim(item.id, claimMessage.trim(), user);
    setClaimMessage('');
    setClaimSuccess(true);
  }

  return (
    <section>
      <Link to="/" className="back-link">
        ← Back to Discover
      </Link>

      <div className="details-layout">
        {/* Left column: Full item details */}
        <article className="details-card">
          <div className="details-image-wrap">
            <img src={item.image} alt={item.title} />
          </div>

          <div className="details-header">
            <StatusBadge status={badgeStatus} />
            <span className="category-pill">{item.category}</span>
          </div>

          <h1>{item.title}</h1>
          <p className="details-description">{item.description}</p>

          <dl className="meta-grid">
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{item.date}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>{item.ownerName}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{item.status === 'claimed' ? 'Claimed / Resolved' : 'Open'}</dd>
            </div>
          </dl>
        </article>

        {/* Right column: Claim Request panel */}
        <aside className="details-card claim-panel">
          <h2>Claim Request</h2>

          {claimSuccess && (
            <div className="alert alert-success">
              Your claim request has been submitted! The reporter will review it.
            </div>
          )}

          {item.status === 'claimed' ? (
            <p className="muted">This item has already been claimed and resolved.</p>
          ) : item.type !== 'found' ? (
            <p className="muted">
              This is a <strong>Lost</strong> item report. Claim requests can only be submitted for{' '}
              <strong>Found</strong> items.
            </p>
          ) : !user ? (
            <div className="claim-notice">
              <p className="muted">You need to be logged in to submit a claim request.</p>
              <Link to="/login" className="btn btn-primary">
                Log In to Claim
              </Link>
            </div>
          ) : isOwner ? (
            <div className="claim-notice">
              <p className="muted">
                You reported this item, so you cannot submit a claim on your own report.
              </p>
              <Link to="/my-reports" className="btn btn-secondary">
                Manage in My Reports
              </Link>
            </div>
          ) : alreadyClaimedByUser ? (
            <p className="muted">You have already submitted a claim request for this item.</p>
          ) : (
            <form onSubmit={handleClaimSubmit} className="form-stack">
              <p className="muted">
                Describe unique details (serial number, stickers, contents) to verify ownership.
              </p>

              <div className="form-field">
                <label htmlFor="claimMessage">Proof of Ownership</label>
                <textarea
                  id="claimMessage"
                  rows="4"
                  placeholder="Describe identifying details..."
                  value={claimMessage}
                  onChange={(e) => setClaimMessage(e.target.value)}
                />
                {formError && <span className="field-error">{formError}</span>}
              </div>

              <button type="submit" className="btn btn-primary">
                Submit Claim Request
              </button>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}