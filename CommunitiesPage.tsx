import { FormEvent, useMemo, useState } from 'react';
import { CommunityCard } from '../components/CommunityCard';
import { communities } from '../components/community-data';

export function CommunitiesPage() {
  const [draftSearch, setDraftSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCommunities = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return communities;

    return communities.filter((community) => {
      const searchableText = [
        community.name,
        community.location,
        community.category,
        community.description,
        ...community.tags,
      ].join(' ').toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchTerm]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchTerm(draftSearch);
  }

  function clearSearch() {
    setDraftSearch('');
    setSearchTerm('');
  }

  return (
    <div className="page-container">
      <section className="directory-hero">
        <div className="hero-copy">
          <span className="section-kicker">DISCOVER YOUR COMMUNITY</span>
          <h1>Find your people.<br /><span>Find your place.</span></h1>
          <p>
            Explore groups built around shared interests, local ideas, and the things
            that bring people together.
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-sun">✳</div>
          <div className="hero-pill hero-pill-one">learn together</div>
          <div className="hero-pill hero-pill-two">grow together</div>
          <div className="hero-pill hero-pill-three">belong</div>
        </div>
      </section>

      <section className="directory-section" aria-labelledby="directory-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker">THE DIRECTORY</span>
            <h2 id="directory-title">Communities to explore</h2>
            <p>Start with a topic, a location, or an interest.</p>
          </div>
          <span className="result-total">{filteredCommunities.length} communities</span>
        </div>

        <form className="search-form" onSubmit={handleSearch} role="search">
          <label className="search-field">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <span className="sr-only">Search communities</span>
            <input
              type="search"
              value={draftSearch}
              onChange={(event) => setDraftSearch(event.target.value)}
              placeholder="Search by name, place, or interest..."
            />
          </label>
          <button className="button button-primary" type="submit">Search</button>
          {searchTerm && (
            <button className="button button-quiet" type="button" onClick={clearSearch}>
              Clear
            </button>
          )}
        </form>

        {filteredCommunities.length > 0 ? (
          <div className="community-grid">
            {filteredCommunities.map((community) => (
              <CommunityCard key={community.id} community={community} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon" aria-hidden="true">⌕</div>
            <h3>No communities found</h3>
            <p>Try a different keyword or clear your search to see every community.</p>
            <button className="button button-secondary" type="button" onClick={clearSearch}>
              View all communities
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
