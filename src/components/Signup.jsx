export default function Signup() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Create your PopX account</h2>

        <input type="text" placeholder="Full Name"
          className="w-full border p-2 rounded-lg mb-3" />
        <input type="text" placeholder="Phone Number"
          className="w-full border p-2 rounded-lg mb-3" />
        <input type="email" placeholder="Email address"
          className="w-full border p-2 rounded-lg mb-3" />
        <input type="password" placeholder="Password"
          className="w-full border p-2 rounded-lg mb-3" />
        <input type="text" placeholder="Company Name"
          className="w-full border p-2 rounded-lg mb-3" />

        <p className="text-gray-700 mb-2">Are you an Agency?</p>
        <div className="flex gap-4 mb-4">
          <label className="flex items-center gap-2">
            <input type="radio" name="agency" /> Yes
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="agency" /> No
          </label>
        </div>

        <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
          Create Account
        </button>
      </div>
    </div>
  );
}
