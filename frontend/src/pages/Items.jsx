import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useData } from '../state/DataContext';
import { SearchBar } from '../components/items/SearchBar';
import { ItemCard, ItemCardSkeleton } from '../components/items/ItemCard';
import { Pagination } from '../components/items/Pagination';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

function Items() {
  const { items, pagination, loading, searchQuery, fetchItems, searchItems, changePage } = useData();
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const loadInitialData = async () => {
      await fetchItems(1, 12, '');
      setInitialLoading(false);
    };
    loadInitialData();
  }, [fetchItems]);

  const handleSearch = (query) => {
    searchItems(query);
  };

  const handlePageChange = (page) => {
    changePage(page);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="space-y-8">
        {/* Header Section */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Items</h1>
          <p className="text-lg text-muted-foreground">
            Browse and search through our collection of {pagination.totalItems} items
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center">
          <SearchBar onSearch={handleSearch} defaultValue={searchQuery} />
        </div>

        {/* Results Info */}
        {searchQuery && !loading && (
          <div className="text-sm text-muted-foreground" role="status" aria-live="polite">
            {pagination.totalItems > 0 ? (
              <>Found <span className="font-semibold text-foreground">{pagination.totalItems}</span> {pagination.totalItems === 1 ? 'item' : 'items'} matching "{searchQuery}"</>
            ) : (
              <>No items found matching "{searchQuery}"</>
            )}
          </div>
        )}

        {/* Items Grid */}
        {initialLoading ? (
          // Initial Loading State
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, idx) => (
              <ItemCardSkeleton key={idx} />
            ))}
          </div>
        ) : items.length === 0 ? (
          // Empty State
          <Card className="text-center py-12">
            <CardHeader>
              <CardTitle>No items found</CardTitle>
              <CardDescription>
                {searchQuery ? 
                  'Try adjusting your search terms' : 
                  'There are no items available at the moment'}
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          // Items Grid with Loading Overlay
          <div className="relative">
            {loading && (
              <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                <div className="flex items-center space-x-2 bg-background px-4 py-3 rounded-md shadow-lg">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  <span className="font-medium">Loading...</span>
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center pt-4">
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              hasNextPage={pagination.hasNextPage}
              hasPrevPage={pagination.hasPrevPage}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Items;
