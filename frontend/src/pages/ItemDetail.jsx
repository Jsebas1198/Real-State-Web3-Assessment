import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Tag, DollarSign, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const res = await fetch(`http://localhost:4001/api/items/${id}`);
        
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('Item not found');
          }
          throw new Error(`Failed to fetch item: ${res.status}`);
        }
        
        const data = await res.json();
        setItem(data);
      } catch (err) {
        console.error('Error fetching item:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Skeleton className="h-10 w-32 mb-8" />
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-8"
          aria-label="Go back to items list"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Items
        </Button>
        
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center space-x-2 text-destructive">
              <AlertCircle className="h-6 w-6" />
              <CardTitle>Error Loading Item</CardTitle>
            </div>
            <CardDescription>
              {error || 'Item not found'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleBack} className="w-full">
              Return to Items List
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Button
        variant="ghost"
        onClick={handleBack}
        className="mb-8"
        aria-label="Go back to items list"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Items
      </Button>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <CardTitle className="text-3xl">{item.name}</CardTitle>
              <CardDescription>Item ID: {item.id}</CardDescription>
            </div>
            <Package className="h-12 w-12 text-muted-foreground flex-shrink-0 ml-4" aria-hidden="true" />
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Category Section */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
              <Tag className="h-4 w-4" aria-hidden="true" />
              <span>Category</span>
            </div>
            <Badge variant="secondary" className="text-base px-4 py-1">
              {item.category}
            </Badge>
          </div>

          {/* Price Section */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
              <DollarSign className="h-4 w-4" aria-hidden="true" />
              <span>Price</span>
            </div>
            <div className="text-4xl font-bold text-primary">
              ${item.price.toLocaleString()}
            </div>
          </div>

          {/* Additional Info */}
          <div className="rounded-lg bg-muted p-6 space-y-3">
            <h3 className="font-semibold">Item Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">ID:</span>
                <p className="font-medium">{item.id}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Category:</span>
                <p className="font-medium">{item.category}</p>
              </div>
              <div className="col-span-2">
                <span className="text-muted-foreground">Name:</span>
                <p className="font-medium">{item.name}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ItemDetail;
