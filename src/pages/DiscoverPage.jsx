import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReports } from '../context/ReportsContext';
import ItemCard from '../components/ItemCard';

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Bags', 'Personal Items', 'Documents', 'Keys'];

export default function DiscoverPage() {
  const { items, loading, error } = useReports();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredItems = items.filter((item) => {
    const query = search.trim().toLowerCase();

    if (query !== '') {
      const inTitle = item.title.toLowerCase().includes(query);
      const inLocation = item.location.toLowerCase().includes(query);
      const inDescription = item.description.toLowerCase().includes(query);
      if (!inTitle && !inLocation && !inDescription) {
        return false;
      }
    }

    if (category !== 'All' && item.category !== category) {
      return false;
    }

    if (typeFilter !== 'all' && item.type !== typeFilter) {
      return false;
    }

    return true;
  });

  function resetFilters() {
    setSearch('');
    setCategory('All');
    setTypeFilter('all');
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Discover Lost &amp; Found</h1>
          <p className="muted">Browse reported items or submit a claim if you recognize yours.</p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report an Item
        </Link>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          placeholder="Search by item name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="filter-search"
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>

        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="all">Lost &amp; Found</option>
          <option value="lost">Lost Only</option>
          <option value="found">Found Only</option>
        </select>
      </div>

      {loading && <div className="state-box">Loading reported items...</div>}

      {!loading && error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && filteredItems.length === 0 && (
        <div className="state-box">
          <p>No items match your current filters.</p>
          <button onClick={resetFilters} className="btn btn-secondary">
            Reset Filters
          </button>
        </div>
      )}

      {!loading && !error && filteredItems.length > 0 && (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
