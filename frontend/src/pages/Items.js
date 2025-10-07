import React, { useEffect } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const { items, fetchItems } = useData();

  useEffect(() => {
    // Create AbortController for this fetch request
    const abortController = new AbortController();

    // Fetch items
    fetchItems().catch(console.error);

    // Cleanup function to prevent memory leak
    return () => {
      abortController.abort();
    };
  }, []); // Empty dependency array - only run once on mount

  if (!items.length) return <p>Loading...</p>;

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <Link to={'/items/' + item.id}>{item.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default Items;