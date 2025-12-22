// src/UserProfile.jsx

export default function UserProfile({ userData, theme = "light" }) {
  return (
    <div
      className={`p-6 rounded-xl shadow-md border transition-all
        ${theme === "dark"
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-gray-900 border-gray-200"}
      `}
    >
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>

      <img
        src={userData.avatarUrl}
        alt={userData.name}
        width={userData.imageSize}
        height={userData.imageSize}
        className="rounded-full mb-4 shadow-md"
      />

      <p className="text-lg">
        <span className="font-semibold">Name:</span> {userData.name}
      </p>

      <p className="text-lg">
        <span className="font-semibold">Email:</span> {userData.email}
      </p>
    </div>
  );
}