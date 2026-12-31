// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600 mx-auto"></div>

        <h2 className="mt-4 text-xl font-semibold">Loading Pixora...</h2>

        <p className="mt-2 text-gray-500">
          Please wait while we load your content.
        </p>
      </div>
    </div>
  );
}
