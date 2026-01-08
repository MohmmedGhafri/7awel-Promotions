'use client';

import { useState } from 'react';
import { usePromotions, useToggleFavorite } from '../../hooks/usePromotions';
import { HeartIcon } from '@heroicons/react/24/outline';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Promotion } from '../../types';

export default function PromotionsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const { data, fetchNextPage, hasNextPage, isLoading, isError } = usePromotions(search, filter);
  const toggleFavoriteMutation = useToggleFavorite();

  const promotions = data?.pages.flatMap((page) => page.data.promotions) || [];
  const handleToggleFavorite = (promo: Promotion) => {
    console.log('promo',promo)
  toggleFavoriteMutation.mutate({
      id: promo.id,
      isFavorite: !promo.isFavorite, 
    });
  };

  if (isError) return <div>Error loading promotions.</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="mb-4 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search promotions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
        </select>
        <button onClick={() => setLayout(layout === 'grid' ? 'list' : 'grid')} className="p-2 bg-blue-500 text-white rounded">
          {layout === 'grid' ? 'Switch to List' : 'Switch to Grid'}
        </button>
      </div>

      {isLoading ? (
        <div className={layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-3 gap-4' : 'flex flex-col gap-4'}>
          {Array(10).fill(0).map((_, i) => (
            <Skeleton key={i} height={200} className="rounded" />
          ))}
        </div>
      ) : promotions.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl">No promotions found. Try adjusting your search or filters!</p>
        </div>
      ) : (
        <div className={layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-3 gap-4' : 'flex flex-col gap-4'}>
          {promotions.map((promo) => (
            <div key={promo.id} className="border p-4 rounded relative">
              <button
                onClick={() => handleToggleFavorite(promo)}
                className="absolute bottom-2 right-2"
              >
                <HeartIcon className={`h-6 w-6 ${promo.isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-500'}`} />
              </button>
              <img src={promo.thumbnailUrl} alt={promo.title} className="w-full h-50 object-cover mb-2" />
              <h2 className="font-bold">{promo.title.en}</h2>
              <p>{promo.description.en}</p>
            </div>
          ))}
        </div>
      )}

      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isLoading}
          className="mt-4 p-2 bg-green-500 text-white rounded mx-auto block"
        >
          {isLoading ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
}