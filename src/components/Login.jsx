export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Sign in to your PopX account</h2>
        <input
          type="email"
          placeholder="Enter email address"
          className="w-full border border-gray-300 p-2 rounded-lg mb-3 focus:ring-2 focus:ring-purple-600 outline-none"
        />
        <input
          type="password"
          placeholder="Enter password"
          className="w-full border border-gray-300 p-2 rounded-lg mb-4 focus:ring-2 focus:ring-purple-600 outline-none"
        />
        <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
          Login
        </button>
      </div>
    </div>
  );
}
