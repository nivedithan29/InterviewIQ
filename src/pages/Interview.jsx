function Interview() {
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">

            <div className="bg-gray-900 p-10 rounded-2xl w-[700px]">

                <h1 className="text-3xl font-bold mb-6">
                    Java Interview
                </h1>

                <p className="text-xl mb-6">
                    Explain the difference between JDK, JRE, and JVM.
                </p>

                <textarea
                    className="w-full h-40 bg-black border border-gray-700 rounded-xl p-4 outline-none"
                    placeholder="Type your answer here..."
                />

                <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl">
                    Submit Answer
                </button>

            </div>

        </div>
    )
}

export default Interview