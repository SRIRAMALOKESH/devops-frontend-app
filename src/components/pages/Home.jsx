import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-5">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white p-20 text-center rounded-lg mb-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-3">Welcome to AI ChatBot</h1>
          <p className="text-lg mb-5">
            Your assistant powered by the latest AI technology. Start a chat today!
          </p>
          <Link to="/chat" className="bg-yellow-400 text-black px-6 py-3 rounded-lg text-lg font-medium hover:bg-yellow-500 transition">
            Start Chat
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-6">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">AI Powered</h3>
            <p className="text-gray-600">Get instant responses from an intelligent AI assistant.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Secure</h3>
            <p className="text-gray-600">Your data is protected with top-notch security features.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Fast & Efficient</h3>
            <p className="text-gray-600">Enjoy quick responses with efficient processing.</p>
          </div>
        </div>
      </section>

      {/* Explore GPTs Button */}
      <div className="text-center mb-10">
        <Link to="/explore" className="bg-green-500 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-green-600 transition">
          Explore GPTs
        </Link>
      </div>

      {/* Footer Section */}
      <footer className="text-center bg-gray-800 text-white p-5 rounded-lg">
        <p>&copy; Srirama Dhulipudi. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;