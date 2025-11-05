export default function InfoBadge({ label, value, icon }) {
  return (
    <div className="flex flex-col items-center justify-center bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all duration-200 text-center">
      {icon && <div className="text-blue-500 mb-2 text-2xl">{icon}</div>}
      <span className="text-gray-600 text-sm font-medium">{label}</span>
      <span className="text-xl text-gray-900 mt-1 font-semibold">{value}</span>
    </div>
  );
}
