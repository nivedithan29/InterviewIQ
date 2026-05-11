import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">

            {/* Navbar */}
            <nav className="flex justify-between items-center px-10 py-6">
                <h1 className="text-3xl font-bold">
                    Interview<span className="text-blue-500">IQ</span>
                </h1>

                <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                    Login
                </button>
            </nav>

            {/* Hero Section */}
            <div className="flex flex-col items-center justify-center text-center mt-32 px-4 relative">

                <div className="w-72 h-72 bg-blue-500/20 blur-3xl rounded-full absolute"></div>

                <h2 className="text-6xl font-bold leading-tight max-w-4xl">
                    Crack Interviews with
                    <span className="text-blue-500"> AI-Powered </span>
                    Mock Sessions
                </h2>

                <p className="text-gray-400 text-lg mt-6 max-w-2xl">
                    Practice technical and HR interviews, get instant AI feedback,
                    and improve your confidence before real interviews.
                </p>

                <div className="mt-10 flex gap-4">

                    <Link
                        to="/interview"
                        className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold transition"
                    >
                        Start Interview
                    </Link>

                    <button className="border border-gray-600 hover:border-blue-500 px-8 py-4 rounded-xl text-lg transition">
                        Learn More
                    </button>

                </div>
            </div>

            {/* Features Section */}
            <div className="grid md:grid-cols-3 gap-6 px-10 py-24">

                <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
                    <h3 className="text-2xl font-bold mb-4">
                        AI Mock Interviews
                    </h3>

                    <p className="text-gray-400">
                        Practice realistic technical and HR interviews powered by AI.
                    </p>
                </div>

                <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
                    <h3 className="text-2xl font-bold mb-4">
                        Instant Feedback
                    </h3>

                    <p className="text-gray-400">
                        Get detailed feedback, scores, and improvement suggestions instantly.
                    </p>
                </div>

                <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
                    <h3 className="text-2xl font-bold mb-4">
                        Track Progress
                    </h3>

                    <p className="text-gray-400">
                        Monitor your interview performance and improve over time.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default Home