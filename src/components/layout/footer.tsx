export function Footer() {
  return (
    <footer className="border-t py-8 bg-background">
      <div className="container text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Utility Passport. All rights reserved.</p>
        <p className="mt-1">Empowering Real-World Utility with NFTs.</p>
      </div>
    </footer>
  );
}
