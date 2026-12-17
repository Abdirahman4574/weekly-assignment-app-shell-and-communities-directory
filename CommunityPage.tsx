import { Link, useParams } from 'react-router-dom';
import { communities } from '../components/community-data';

export function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const community = communities.find((item) => item.id === id);

  if (!community) {
    return (
      <div className="page-container detail-page">
        <Link className="back-link" to="/communities">← Back to communities</Link>
        <section className="empty-state detail-empty-state">
          <div className="empty-state__icon" aria-hidden="true">?</div>
          <h1>Community not found</h1>
          <p>The community may have moved, or the link may be incorrect.</p>
          <Link className="button button-primary button-inline" to="/communities">
            Browse communities
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container detail-page">
      <Link className="back-link" to="/communities">← All communities</Link>
      <section className="community-detail-hero">
        <div className={`community-avatar community-avatar--large avatar-${community.accent}`} aria-hidden="true">
          {community.initials}
        </div>
        <div className="detail-heading">
          <span className="section-kicker">{community.category}</span>
          <h1>{community.name}</h1>
          <p className="community-location">{community.location}</p>
          <div className="detail-meta">
            <span><strong>{community.members.toLocaleString()}</strong> members</span>
            <span>{community.tags.join(' · ')}</span>
          </div>
        </div>
      </section>

      <div className="detail-content-grid">
        <article className="detail-panel">
          <span className="section-kicker">ABOUT THIS COMMUNITY</span>
          <h2>A place to connect and grow</h2>
          <p>{community.description}</p>
          <p>
            This page is the starting point for the community experience. Future
            updates can add membership actions, discussions, events, and community
            administration tools.
          </p>
        </article>
        <aside className="detail-panel detail-panel--aside">
          <span className="section-kicker">COMMUNITY SNAPSHOT</span>
          <div className="snapshot-stat">
            <strong>{community.members.toLocaleString()}</strong>
            <span>Members</span>
          </div>
          <div className="snapshot-divider" />
          <div className="snapshot-row">
            <span>Category</span><strong>{community.category}</strong>
          </div>
          <div className="snapshot-row">
            <span>Location</span><strong>{community.location}</strong>
          </div>
          <button className="button button-primary button-full" type="button" disabled>
            Join community <span className="coming-soon">Coming soon</span>
          </button>
        </aside>
      </div>
    </div>
  );
}
