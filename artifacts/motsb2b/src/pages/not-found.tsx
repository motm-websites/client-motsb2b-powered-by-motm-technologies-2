import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-slate-50">
      <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">404 - Page Not Found</h1>
      <p className="text-slate-600 mb-8 max-w-md mx-auto">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link href="/" className="px-6 py-3 bg-slate-900 text-white font-medium rounded-md hover:bg-slate-800 transition-colors">
        Return Home
      </Link>
    </div>
  );
}
