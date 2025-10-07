import React, { useEffect, useState, useRef } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';

const Row = React.memo(({ index, style, data }) => {
  const item = data[index];
  
  return (
    <div style={style}>
      <div 
        style={{ 
          padding: '15px', 
          border: '1px solid #eee', 
          marginBottom: '10px',
          marginLeft: '10px',
          marginRight: '10px',
          borderRadius: '4px',
          backgroundColor: '#f9f9f9',
          transition: 'background-color 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#f0f8ff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#f9f9f9';
        }}
      >
        <Link 
          to={'/items/' + item.id}
          style={{ 
            textDecoration: 'none', 
            color: '#007bff',
            fontSize: '18px',
            fontWeight: 'bold'
          }}
        >
          {item.name}
        </Link>
        <div style={{ marginTop: '5px', color: '#666' }}>
          <span style={{ marginRight: '15px' }}>Category: {item.category}</span>
          <span>Price: ${item.price}</span>
        </div>
      </div>
    </div>
  );
});

function Items() {
  const { items, pagination, loading, searchQuery, fetchItems, searchItems, changePage } = useData();
  const [searchInput, setSearchInput] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    // Fetch initial items on mount
    fetchItems(1, 10, '');
  }, [fetchItems]);

  // Scroll to top when items change (pagination or search)
  useEffect(() => {
    if (listRef.current && items.length > 0) {
      listRef.current.scrollToItem(0, 'start');
    }
  }, [items]);

  const handleSearch = (e) => {
    e.preventDefault();
    searchItems(searchInput);
  };

  const handleSearchInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handlePageChange = (page) => {
    changePage(page);
  };

  // Virtualization configuration
  const ITEM_HEIGHT = 95; // Fixed height for each row (including margins)
  const LIST_HEIGHT = 600; // Height of the scrollable container
  const LIST_WIDTH = 780; // Width of the list

  const renderPagination = () => {
    if (pagination.totalPages <= 1) return null;

    const pages = [];
    const { currentPage, totalPages } = pagination;

    // Previous button
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={!pagination.hasPrevPage}
        style={{
          padding: '8px 12px',
          margin: '0 2px',
          border: '1px solid #ccc',
          backgroundColor: pagination.hasPrevPage ? '#fff' : '#f5f5f5',
          cursor: pagination.hasPrevPage ? 'pointer' : 'not-allowed',
          borderRadius: '4px'
        }}
      >
        Previous
      </button>
    );

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pages.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            style={{
              padding: '8px 12px',
              margin: '0 2px',
              border: '1px solid #ccc',
              backgroundColor: i === currentPage ? '#007bff' : '#fff',
              color: i === currentPage ? '#fff' : '#000',
              cursor: 'pointer',
              borderRadius: '4px'
            }}
          >
            {i}
          </button>
        );
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        pages.push(
          <span key={`ellipsis-${i}`} style={{ padding: '8px 4px' }}>
            ...
          </span>
        );
      }
    }

    // Next button
    pages.push(
      <button
        key="next"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={!pagination.hasNextPage}
        style={{
          padding: '8px 12px',
          margin: '0 2px',
          border: '1px solid #ccc',
          backgroundColor: pagination.hasNextPage ? '#fff' : '#f5f5f5',
          cursor: pagination.hasNextPage ? 'pointer' : 'not-allowed',
          borderRadius: '4px'
        }}
      >
        Next
      </button>
    );

    return <div style={{ marginTop: '20px', textAlign: 'center' }}>{pages}</div>;
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Items</h1>
      
      {/* Search Form */}
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            value={searchInput}
            onChange={handleSearchInputChange}
            placeholder="Search items by name..."
            style={{
              flex: 1,
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Search
          </button>
        </div>
      </form>

      {/* Search Results Info */}
      {searchQuery && (
        <div style={{ marginBottom: '20px', color: '#666' }}>
          <p>
            Search results for "{searchQuery}": {pagination.totalItems} item(s) found
          </p>
          <button
            onClick={() => {
              setSearchInput('');
              searchItems('');
            }}
            style={{
              padding: '5px 10px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && <p>Loading...</p>}

      {/* Items List - Virtualized with react-window */}
      {!loading && (
        <>
          {items.length === 0 ? (
            <p>No items found.</p>
          ) : (
            <>
              {/* Virtualized List Container */}
              <div style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                backgroundColor: '#fff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                margin: '0 auto'
              }}>
                <List
                  ref={listRef}
                  height={LIST_HEIGHT}
                  itemCount={items.length}
                  itemSize={ITEM_HEIGHT}
                  width={LIST_WIDTH}
                  itemData={items}
                  overscanCount={3}
                >
                  {Row}
                </List>
              </div>

              {/* Pagination Info */}
              <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
                <p>
                  Showing {items.length} of {pagination.totalItems} items 
                  (Page {pagination.currentPage} of {pagination.totalPages})
                </p>
                <p style={{ fontSize: '14px', marginTop: '5px', color: '#888' }}>
                  💡 <strong>Virtualized:</strong> Only ~{Math.ceil(LIST_HEIGHT / ITEM_HEIGHT)} items rendered at once for optimal performance
                </p>
              </div>

              {/* Pagination Controls */}
              {renderPagination()}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Items;