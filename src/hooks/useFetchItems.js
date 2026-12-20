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

function getCategory(apiCategory) {
  const text = apiCategory.toLowerCase();

  if (text.includes('phone') || text.includes('laptop') || text.includes('tech')) {
    return 'Electronics';
  }
  if (text.includes('bag') || text.includes('luggage')) {
    return 'Bags';
  }
  if (text.includes('watch') || text.includes('jewel') || text.includes('glass')) {
    return 'Accessories';
  }
  return 'Personal Items';
}

export function useFetchItems() {
  const [fetchedItems, setFetchedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadItems() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('https://dummyjson.com/products?limit=12');
        if (!response.ok) {
          throw new Error('Could not load sample items.');
        }

        const data = await response.json();

        const formattedItems = data.products.map((product, index) => {
          return {
            id: 'api-' + product.id,
            title: product.title,
            type: index % 2 === 0 ? 'found' : 'lost',
            category: getCategory(product.category),
            location: SAMPLE_LOCATIONS[index % SAMPLE_LOCATIONS.length],
            date: '2026-12-10',
            description: product.description,
            image: product.thumbnail,
            status: 'open',
            ownerId: 'demo-user-' + ((index % 3) + 1),
            ownerName: SAMPLE_REPORTERS[index % SAMPLE_REPORTERS.length],
            claims: [],
          };
        });

        setFetchedItems(formattedItems);
      } catch (err) {
        setError(err.message || 'Something went wrong while fetching items.');
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  return { fetchedItems, loading, error };
}
