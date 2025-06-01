import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlusCircle, Store, Wallet, Percent, ShieldCheck, BrainCircuit, MessageCircle } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-background to-secondary/30">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-primary">
                Unlock the Future of Utility with NFTs
              </h1>
              <p className="text-lg text-foreground/80 md:text-xl">
                Create, manage, and trade digital assets representing real-world value and access. Securely. Seamlessly.
                Utility Passport is your gateway to tokenizing event tickets, memberships, fractional ownership, and more.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" asChild className="shadow-lg hover:shadow-primary/30 transition-shadow">
                  <Link href="/create">
                    <PlusCircle className="mr-2 h-5 w-5" /> Create Your First NFT
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="shadow-lg hover:shadow-accent/30 transition-shadow">
                  <Link href="/marketplace">
                    <Store className="mr-2 h-5 w-5" /> Explore Marketplace
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl group">
              <Image
                src="https://placehold.co/600x400.png"
                alt="Abstract representation of utility NFTs"
                data-ai-hint="create image for this app"
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
               <div className="absolute bottom-4 left-4 text-primary-foreground p-2 rounded">
                <h3 className="font-headline text-xl">Real-World Assets, Digitized</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
              Why Utility Passport?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
              We provide the tools and platform to seamlessly integrate NFTs into your business or personal use cases.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Easy NFT Creation", description: "User-friendly tools to mint utility NFTs with no coding required.", icon: <PlusCircle className="h-8 w-8 text-accent" /> },
              { title: "Secure Marketplace", description: "Trade NFTs in an integrated marketplace with robust search and filtering.", icon: <Store className="h-8 w-8 text-accent" /> },
              { title: "Real-World Verification", description: "Verify NFT-based access at physical locations using QR codes or NFC.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M3 5V3m0 2v2m0-2h2m14 0h2m0 0v2m0-2v-2m-2 0h-2m2 14v2m0 0h-2m0 0h-2m0 0v-2m-14 2v-2m0 0H3m0 0H1m18-2h2m-2 14v-2m2-14h-2m-14 2H3m16 14v-2m-14-2v2M7 7h10v10H7z"/><path d="M9 9v6h6"/></svg> },
              { title: "Mobile Wallet", description: "Securely store and manage your NFTs with our integrated mobile-friendly wallet.", icon: <Wallet className="h-8 w-8 text-accent" /> },
              { title: "AI Royalty Suggestions", description: "Optimize your NFT royalties with AI-powered recommendations.", icon: <Percent className="h-8 w-8 text-accent" /> },
              { title: "AI-Powered Explanations", description: "Provides clear, tailored explanations of complex crypto concepts, making difficult topics accessible.", icon: <BrainCircuit className="h-8 w-8 text-accent" /> },
              { title: "Interactive AI Tutor", description: "Facilitates round-the-clock Q&A sessions across a broad range of crypto topics, making learning adaptive and responsive.", icon: <MessageCircle className="h-8 w-8 text-accent" /> },
              { title: "Broad Compatibility", description: "Support for various NFT standards and potential multi-chain capabilities.", icon: <ShieldCheck className="h-8 w-8 text-accent" /> },
            ].map((feature) => (
              <div key={feature.title} className="p-6 bg-card rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold mb-2 text-primary">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Ready to Get Started?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-foreground/80">
            Join the forefront of utility NFTs. Create, trade, and experience the new digital economy.
          </p>
          <Button size="lg" asChild className="mt-8 shadow-lg hover:shadow-primary/30 transition-shadow">
            <Link href="/create">
              Start Minting Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
