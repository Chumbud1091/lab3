export default function Card({ title, children }) {
  return (
    <div className="card p-6 bg-white rounded-xl shadow-md border border-gray-200 w-full max-w-md">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <hr className="mb-4" />
      {children}
    </div>
  );
}
