import Link from "next/link";
import NotFoundEvent from "@/components/analytics/NotFoundEvent";

export function NotFoundContent() {
  return (
    <>
      <NotFoundEvent />
      <main id="main-content" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist.
          </p>
          <Link 
            href="/" 
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors inline-block"
          >
            Go Home
          </Link>
        </div>
      </main>
    </>
  );
}
