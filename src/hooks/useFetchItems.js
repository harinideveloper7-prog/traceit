import { useEffect, useState } from 'react';

const SAMPLE_LOCATIONS = [
  'Central Library, 2nd Floor',
  'Main Metro Station',
  'City Park Coffee Kiosk',
  'Student Union Cafeteria',
  'Downtown Bus Terminal',
  'Westside Mall Food Court',
];

const SAMPLE_REPORTERS = ['Maya Chen', 'Liam Patel', 'Sofia Al-Mansoor'];

function mapCategory(apiCategory) {
  const cat = apiCategory.toLowerCase();
  if (cat.includes('phone') || cat.includes('laptop') || cat.includes('tech')) return 'Electronics';
  if (cat.includes('bag') || cat.includes('luggage')) return 'Bags';
  if (cat.includes('watch') || cat.includes('jewel') || cat.includes('glass')) return 'Accessories';
  return 'Personal Items';
}

export function useFetchItems() {
  const [fetchedItems, setFetchedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadItems() {
      try {
        setLoading(true);
        setError('');
        const res = await fetch('https://dummyjson.com/products?limit=12');
        if (!res.ok) throw new Error('Could not load sample items.');
        const data = await res.json();

        const mapped = data.products.map((item, idx) => ({
          id: `api-${item.id}`,
          title: item.title,
          type: idx % 2 === 0 ? 'found' : 'lost',
          category: mapCategory(item.category),
          location: SAMPLE_LOCATIONS[idx % SAMPLE_LOCATIONS.length],
          date: '2026-12-10',
          description: item.description,
          image: item.thumbnail,
          status: 'open',
          ownerId: `demo-user-${(idx % 3) + 1}`,
          ownerName: SAMPLE_REPORTERS[idx % SAMPLE_REPORTERS.length],
          claims: [],
        }));

        if (!ignore) setFetchedItems(mapped);
      } catch (err) {
        if (!ignore) setError(err.message || 'Something went wrong while fetching items.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadItems();
    return () => {
      ignore = true;
    };
  }, []);

  return { fetchedItems, loading, error };
}
