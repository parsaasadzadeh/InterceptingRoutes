"use client"
import { useRouter } from "next/navigation";
export default function Loginform({inModal = false}) {
    const router = useRouter()
    const handlesubmit = (e)=>{
        e.preventDefault()
        if(inModal){
            router.back()
        }
    }
  return (
    <div className="flex items-center justify-center min-h-screen">
      <form noValidate onSubmit={handlesubmit} className="bg-white p-6 rounded-2xl shadow-lg w-80 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Login
        </h2>

        <div className="flex flex-col">
          <label className="text-gray-600 mb-1">Email</label>
          <input
            type="email"
            className="border border-gray-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="your@email.com"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-gray-600 mb-1">Password</label>
          <input
            type="password"
            className="border border-gray-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
