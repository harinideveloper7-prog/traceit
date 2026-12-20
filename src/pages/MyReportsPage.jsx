import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportsContext';
import StatusBadge from '../components/StatusBadge';

export default function MyReportsPage() {
  const { user } = useAuth();
  const { items, updateClaimStatus } = useReports();

  const myReports = items.filter((item) => item.ownerId === user.id);
  const openCount = myReports.filter((item) => item.status === 'open').length;
  const claimedCount = myReports.filter((item) => item.status === 'claimed').length;

  let pendingClaimsCount = 0;
  myReports.forEach((item) => {
    item.claims.forEach((claim) => {
      if (claim.status === 'pending') {
        pendingClaimsCount = pendingClaimsCount + 1;
      }
    });
  });

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>My Reports</h1>
          <p className="muted">Track your submitted items and manage incoming claim requests.</p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report an Item
        </Link>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="muted">Total Reports</span>
          <strong>{myReports.length}</strong>
        </div>
        <div className="stat-card">
          <span className="muted">Open</span>
          <strong>{openCount}</strong>
        </div>
        <div className="stat-card">
          <span className="muted">Pending Claims</span>
          <strong>{pendingClaimsCount}</strong>
        </div>
        <div className="stat-card">
          <span className="muted">Resolved / Claimed</span>
          <strong>{claimedCount}</strong>
        </div>
      </div>

      {myReports.length === 0 ? (
        <div className="state-box">
          <p>You haven&apos;t submitted any lost or found reports yet.</p>
          <Link to="/report" className="btn btn-primary">
            Report Your First Item
          </Link>
        </div>
      ) : (
        <div className="reports-list">
          {myReports.map((item) => (
            <article key={item.id} className="report-panel">
              <div className="report-panel-top">
                <div>
                  <div className="details-header">
                    <StatusBadge status={item.type} />
                    <StatusBadge status={item.status} />
                    <span className="category-pill">{item.category}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="muted">
                    {item.location} · {item.date}
                  </p>
                </div>

                <Link to={`/items/${item.id}`} className="btn btn-secondary">
                  View Item
                </Link>
              </div>

              <div className="claims-section">
                <h4>Received Claim Requests ({item.claims.length})</h4>

                {item.claims.length === 0 ? (
                  <p className="muted">No claim requests received yet.</p>
                ) : (
                  <div className="claims-list">
                    {item.claims.map((claim) => (
                      <div key={claim.id} className="claim-row">
                        <div>
                          <div className="claim-row-header">
                            <strong>{claim.claimantName}</strong>
                            <StatusBadge status={claim.status} />
                            <span className="muted">{claim.createdAt}</span>
                          </div>
                          <p className="muted">{claim.message}</p>
                        </div>

                        {claim.status === 'pending' && item.status !== 'claimed' && (
                          <div className="claim-actions">
                            <button
                              onClick={() => updateClaimStatus(item.id, claim.id, 'accepted')}
                              className="btn btn-primary"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => updateClaimStatus(item.id, claim.id, 'rejected')}
                              className="btn btn-secondary"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
