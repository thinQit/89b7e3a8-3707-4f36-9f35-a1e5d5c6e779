import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background text-foreground px-6">
      <h1 className="text-4xl md:text-5xl font-bold">Page not found</h1>
      <p className="text-muted-foreground text-center max-w-xl">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <Button asChild className="transition-all duration-200 hover:scale-105">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
