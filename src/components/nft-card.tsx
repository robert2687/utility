import Image from 'next/image';
import type { Nft } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tag, DollarSign, Eye } from 'lucide-react';

interface NftCardProps {
  nft: Nft;
}

export function NftCard({ nft }: NftCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
          <Image
            src={nft.imageUrl || "https://placehold.co/300x200.png"}
            alt={nft.name}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="digital art"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-1 truncate text-primary">{nft.name}</CardTitle>
        <Badge variant="secondary" className="mb-2 text-xs">
          <Tag className="mr-1 h-3 w-3" />
          {nft.category}
        </Badge>
        <CardDescription className="text-sm text-muted-foreground line-clamp-2">
          {nft.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 border-t flex flex-col sm:flex-row justify-between items-center gap-2">
        {nft.price && (
          <div className="text-lg font-semibold text-foreground flex items-center">
            <DollarSign className="h-5 w-5 mr-1 text-primary" />
            {nft.price.toFixed(2)}
            <span className="text-xs text-muted-foreground ml-1">ETH</span>
          </div>
        )}
        <Button variant="default" size="sm" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-shadow">
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
