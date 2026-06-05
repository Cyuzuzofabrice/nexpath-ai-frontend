export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-primary-200 dark:border-primary-800 rounded-full" />
        <div className="w-12 h-12 border-4 border-transparent border-t-primary-600 rounded-full animate-spin absolute inset-0" />
      </div>
      <p className="text-gray-500 dark:text-gray-400 font-medium">{text}</p>
    </div>
  );
}
