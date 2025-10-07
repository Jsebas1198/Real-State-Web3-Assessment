import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchItems = useCallback(async (page = 1, limit = 12, query = '') => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString()
      });
      
      if (query.trim()) {
        params.append('q', query.trim());
      }

      const res = await fetch(`http://localhost:4001/api/items?${params}`);
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      
      // Ensure we have valid data structure
      setItems(data.items || []);
      setPagination({
        totalItems: data.totalItems || 0,
        totalPages: data.totalPages || 0,
        currentPage: data.currentPage || 1,
        hasNextPage: data.hasNextPage || false,
        hasPrevPage: data.hasPrevPage || false
      });
    } catch (error) {
      console.error('Error fetching items:', error);
      setItems([]);
      setPagination({
        totalItems: 0,
        totalPages: 0,
        currentPage: 1,
        hasNextPage: false,
        hasPrevPage: false
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const searchItems = useCallback((query) => {
    setSearchQuery(query);
    fetchItems(1, 12, query); // Reset to page 1 when searching
  }, [fetchItems]);

  const changePage = useCallback((page) => {
    fetchItems(page, 12, searchQuery);
  }, [fetchItems, searchQuery]);

  return (
    <DataContext.Provider value={{ 
      items, 
      pagination, 
      loading, 
      searchQuery, 
      fetchItems, 
      searchItems, 
      changePage 
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);