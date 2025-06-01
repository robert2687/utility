"use client";

import { useState } from 'react';
import { NftCard } from '@/components/nft-card';
import type { Nft } from '@/types';
import { NftCategory } from '@/types';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, FilterX, Store } from 'lucide-react';

const mockNfts: Nft[] = [
  { id: '1', name: 'Genesis Concert Ticket', description: 'Access to the VIP section for the Genesis band concert.', category: NftCategory.EVENT_TICKET, imageUrl: 'https://placehold.co/300x200.png?a=1', price: 0.5, creatorAddress: '0x123', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'concert ticket' },
  { id: '2', name: 'Art Club Membership', description: 'Exclusive membership to the Digital Art Club for 1 year.', category: NftCategory.MEMBERSHIP, imageUrl: 'https://placehold.co/300x200.png?a=2', price: 1.2, creatorAddress: '0x456', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'membership card' },
  { id: '3', name: 'Pixel Property Share', description: '1/1000th fractional ownership of a famous digital artwork.', category: NftCategory.FRACTIONAL_ASSET, imageUrl: 'https://placehold.co/300x200.png?a=3', price: 0.1, creatorAddress: '0x789', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'digital artwork' },
  { id: '4', name: 'Coding Bootcamp Certificate', description: 'Verified certificate of completion for Advanced Web3 Development.', category: NftCategory.CERTIFICATE, imageUrl: 'https://placehold.co/300x200.png?a=4', creatorAddress: '0xabc', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'certificate document' },
  { id: '5', name: 'Dev Conference Backstage Pass', description: 'All-access pass to the Web3 Dev Conference, including backstage areas.', category: NftCategory.ACCESS_PASS, imageUrl: 'https://placehold.co/300x200.png?a=5', price: 2.0, creatorAddress: '0xdef', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'event pass' },
  { id: '6', name: 'Loyalty Reward: Golden Coffee', description: 'A tradable NFT reward for loyal customers of "The Coffee House".', category: NftCategory.LOYALTY_REWARD, imageUrl: 'https://placehold.co/300x200.png?a=6', price: 0.05, creatorAddress: '0xghi', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'reward token' },
  { id: '7', name: 'Alpha Testers Pass', description: 'Exclusive access to alpha testing for the new "Utility OS".', category: NftCategory.ACCESS_PASS, imageUrl: 'https://placehold.co/300x200.png?a=7', creatorAddress: '0xjkl', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'software access' },
  { id: '8', name: 'Limited Edition Art Print', description: 'A rare digital art print by a renowned artist, limited supply.', category: NftCategory.FRACTIONAL_ASSET, imageUrl: 'https://placehold.co/300x200.png?a=8', price: 5.0, creatorAddress: '0xmno', createdAt: new Date(), updatedAt: new Date(), dataAihint: 'art print' },
];

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<NftCategory | 'all'>('all');

  const filteredNfts = mockNfts.filter(nft => {
    const nameMatch = nft.name.toLowerCase().includes(searchTerm.toLowerCase());
    const categoryMatch = selectedCategory === 'all' || nft.category === selectedCategory;
    return nameMatch && categoryMatch;
  });

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 mb-2">
            <Store className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-4xl font-bold text-primary">NFT Marketplace</h1>
        </div>
        <p className="text-lg text-muted-foreground">Discover, buy, and sell unique utility NFTs.</p>
      </div>

      <div className="mb-8 p-6 bg-card rounded-xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-1">
            <label htmlFor="search" className="block text-sm font-medium text-foreground mb-1">Search NFTs</label>
            <div className="relative">
              <Input
                id="search"
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          <div className="md:col-span-1">
            <label htmlFor="category" className="block text-sm font-medium text-foreground mb-1">Filter by Category</label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => setSelectedCategory(value as NftCategory | 'all')}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {Object.values(NftCategory).map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
           <div className="md:col-span-1">
            <Button onClick={handleClearFilters} variant="outline" className="w-full">
              <FilterX className="mr-2 h-4 w-4" /> Clear Filters
            </Button>
          </div>
        </div>
      </div>

      {filteredNfts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredNfts.map((nft) => (
            <NftCard key={nft.id} nft={nft} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground font-semibold">No NFTs found matching your criteria.</p>
          <p className="text-md text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
