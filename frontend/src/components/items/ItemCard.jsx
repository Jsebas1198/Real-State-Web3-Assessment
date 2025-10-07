import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Tag, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

export function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="block">
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg line-clamp-1">{item.name}</CardTitle>
            <Package className="h-5 w-5 text-muted-foreground flex-shrink-0 ml-2" aria-hidden="true" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <Tag className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Badge variant="secondary" className="font-normal">
              {item.category}
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="text-2xl font-bold text-primary">
              ${item.price.toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ItemCardSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="h-6 w-3/4 bg-muted animate-pulse rounded" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="h-6 w-1/2 bg-muted animate-pulse rounded" />
        <div className="h-8 w-1/3 bg-muted animate-pulse rounded" />
      </CardContent>
    </Card>
  );
}
