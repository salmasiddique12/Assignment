import { Link } from "react-router-dom";
import ProfileButton from "./ProfileButton";

export default function Landing() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold mb-2">Welcome to PopX</h2>
        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <Link to="/signup">
          <button className="w-full bg-purple-600 text-white py-2 rounded-lg mb-3 hover:bg-purple-700">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 mb-3">
            Already Registered? Login
          </button>
        </Link>

        {/* Profile Button */}
        <ProfileButton />
      </div>
    </div>
  );
}
