export enum NftCategory {
  EVENT_TICKET = "Event Ticket",
  MEMBERSHIP = "Membership",
  FRACTIONAL_ASSET = "Fractional Asset",
  CERTIFICATE = "Certificate",
  ACCESS_PASS = "Access Pass",
  LOYALTY_REWARD = "Loyalty Reward",
  OTHER = "Other",
}

export interface Nft {
  id: string;
  name: string;
  description: string;
  category: NftCategory;
  imageUrl: string;
  price?: number; // Optional, as some NFTs might not be for sale directly or price is dynamic
  creatorAddress: string; // Wallet address of the creator
  ownerAddress?: string; // Wallet address of the current owner
  supply?: number;
  royaltyPercentage?: number; // e.g., 5 for 5%
  attributes?: Array<{ trait_type: string; value: string | number }>;
  createdAt: Date;
  updatedAt: Date;
}
