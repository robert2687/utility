import { NftCard } from '@/components/nft-card';
import type { Nft } from '@/types';
import { NftCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet as WalletIcon, Send, Download, PlusCircle } from 'lucide-react';
import Image from 'next/image';

const mockOwnedNfts: Nft[] = [
  { id: '101', name: 'My Exclusive Event Pass', description: 'Grants access to the annual Tech Summit.', category: NftCategory.EVENT_TICKET, imageUrl: 'https://placehold.co/300x200.png?w=1', price: 0.75, creatorAddress: '0xCreatorA', ownerAddress: '0xMyWallet', createdAt: new Date(), updatedAt: new Date() },
  { id: '102', name: 'Premium Content Subscription', description: '1-month access to premium articles and videos.', category: NftCategory.MEMBERSHIP, imageUrl: 'https://placehold.co/300x200.png?w=2', creatorAddress: '0xCreatorB', ownerAddress: '0xMyWallet', createdAt: new Date(), updatedAt: new Date() },
  { id: '103', name: 'Verified Skill Badge: Solidity', description: 'Proof of expertise in Solidity programming.', category: NftCategory.CERTIFICATE, imageUrl: 'https://placehold.co/300x200.png?w=3', creatorAddress: '0xCreatorC', ownerAddress: '0xMyWallet', createdAt: new Date(), updatedAt: new Date() },
];

const mockWalletBalance = 12.345; // ETH

export default function WalletPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 mb-2">
            <WalletIcon className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-4xl font-bold text-primary">My Wallet</h1>
        </div>
        <p className="text-lg text-muted-foreground">Manage your digital assets and transactions securely.</p>
      </div>

      <Card className="mb-8 shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Wallet Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg bg-secondary/30">
            <h3 className="text-sm font-medium text-muted-foreground">Wallet Address</h3>
            <p className="text-sm font-mono break-all text-foreground">0xMyWallet...Address123</p>
          </div>
          <div className="p-4 border rounded-lg bg-secondary/30">
            <h3 className="text-sm font-medium text-muted-foreground">Current Balance</h3>
            <p className="text-2xl font-bold text-primary">{mockWalletBalance.toFixed(3)} ETH</p>
          </div>
          <div className="p-4 border rounded-lg bg-secondary/30 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2 items-center justify-around">
            <Button variant="default" className="w-full sm:w-auto md:w-full lg:w-auto shadow-md"><Send className="mr-2 h-4 w-4" /> Send</Button>
            <Button variant="outline" className="w-full sm:w-auto md:w-full lg:w-auto shadow-md"><Download className="mr-2 h-4 w-4" /> Receive</Button>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="font-headline text-3xl font-semibold mb-6 text-primary">Your NFTs ({mockOwnedNfts.length})</h2>
        {mockOwnedNfts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockOwnedNfts.map((nft) => (
              <NftCard key={nft.id} nft={nft} />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12 shadow-md">
            <CardContent>
              <Image src="https://placehold.co/128x128.png" alt="Empty wallet illustration" data-ai-hint="empty box" width={128} height={128} className="mx-auto mb-4 opacity-50 rounded-lg" />
              <p className="text-xl text-muted-foreground font-semibold">Your wallet is empty.</p>
              <p className="text-md text-muted-foreground mt-2">Start by exploring the marketplace or creating your own NFT.</p>
              <Button asChild className="mt-6 shadow-md">
                <a href="/marketplace">
                  <PlusCircle className="mr-2 h-4 w-4" /> Explore Marketplace
                </a>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
