import { useNavigate } from "react-router-dom";

export default function ProfileButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/profile")}
      className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow hover:bg-purple-700 transition"
    >
      Go to Profile
    </button>
  );
}
