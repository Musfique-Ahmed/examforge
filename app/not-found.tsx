import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center space-y-4 max-w-md">
        <p className="text-6xl font-serif font-semibold tracking-tight text-muted-foreground">
          404
        </p>
        <h1 className="text-2xl font-serif font-semibold">
          Page not found
        </h1>
        <p className="text-sm text-muted-foreground">
          We couldn't find what you were looking for. It may have been moved or
          doesn't exist.
        </p>
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}