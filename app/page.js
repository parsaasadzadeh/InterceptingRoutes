import Link from "next/link";
export default function Home() {
  return (
    <div >
      <header className="w-full pt-8">
        <h1 className="text-white font-extrabold text-3xl md:text-5xl text-center drop-shadow-lg">
          Intercepting Routes and Parallel Routes
        </h1>
      </header>

      <main className="px-6 md:px-12 lg:px-24 mt-12">
        <div className="max-w-xl">
          <div className="bg-white/6 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-left text-white shadow-xl">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              Hello, I'm Parsa Asadzadeh.
            </h2>
            <p className="text-sm md:text-base mb-5 opacity-90">
              This is one of my projects. Explore routes and layout — clean, smooth and responsive.
            </p>

            <div className="flex gap-4">
              <Link
                href="/home"
                className="inline-block px-4 py-2 rounded-md font-medium border border-white/30 hover:bg-white/10 transition"
              >
                Home
              </Link>
              <Link
                href={"/login"}
                className="inline-block px-4 py-2 rounded-md font-medium bg-white/10 hover:bg-white/20 transition"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
