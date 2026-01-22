export default function Button({
  children,
  color = "green",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "rounded-lg font-medium transition px-4 py-2 text-white";

  const colors = {
    green: "bg-green-600 hover:bg-green-700",
    red: "bg-red-600 hover:bg-red-700",
    yellow: "bg-yellow-500 hover:bg-yellow-600",
    blue: "bg-blue-600 hover:bg-blue-700",
    gray: "bg-gray-600 hover:bg-gray-700",
  };

  const sizes = {
    sm: "text-sm px-3 py-1",
    md: "text-md px-4 py-2",
    lg: "text-lg px-5 py-3",
  };

  return (
    <button
      className={`${base} ${colors[color]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
