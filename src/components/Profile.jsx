export default function Profile() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center">
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.L9B1n8lj7aocldq2QeKEtgHaHa?pid=Api&P=0&h=180"
          alt="profile"
          className="rounded-full mx-auto mb-4"
        />
        <h3 className="text-xl font-semibold">Salma Siddique</h3>
        <p className="text-gray-500 mb-3">sallokhan959@gmail.com</p>
        <p className="text-gray-600 text-sm">
          Hi, I’m Salma 👋 a passionate React developer learning frontend.
        </p>
      </div>
    </div>
  );
}
