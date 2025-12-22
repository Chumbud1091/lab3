export default function Panel({ title, children, isActive, onShow }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      {isActive ? (
        <div className="mb-3">{children}</div>
      ) : null}

      {!isActive && (
        <button
          onClick={onShow}
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Show
        </button>
      )}
    </div>
  );
}