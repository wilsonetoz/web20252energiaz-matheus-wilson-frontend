export default function Input({
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="flex flex-col w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <input
        className={`border p-2 rounded-lg focus:outline-green-600 ${className}`}
        {...props}
      />

      {error && (
        <span className="text-red-600 text-xs mt-1">{error}</span>
      )}
    </div>
  );
}
