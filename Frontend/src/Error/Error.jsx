export default function Error({ 
  status = 404, 
  message = "The page you're looking for doesn't exist." 
}) {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 px-6">
      <div className="text-center">
        
        <h1 className="text-9xl font-extrabold text-red-600 drop-shadow-lg">
          {status}
        </h1>

        <p className="text-2xl font-semibold text-gray-800 mt-4">
          Oops! Something went wrong.
        </p>

        <p className="text-gray-500 mt-2 max-w-md mx-auto">
          {message}
        </p>

        <div className="mt-6 flex items-center justify-center gap-4">
          <a
            href="/"
            className="px-6 py-3 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition-all duration-300"
          >
            Go Home
          </a>

          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 border border-gray-400 text-gray-700 rounded-lg hover:bg-gray-100 transition-all duration-300"
          >
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
