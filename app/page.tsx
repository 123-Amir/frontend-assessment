import Navbar from "./components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#f9fafb] pt-20 pb-24 md:pt-32 md:pb-32 lg:pt-40 lg:pb-40">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-green-50 opacity-60 blur-3xl" />
          </div>

          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="animate-fade-in-up text-sm font-semibold text-gray-600 tracking-wide mb-6 opacity-0">
              Trusted by thousands of healthy families
            </p>

            <h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-8 opacity-0">
              The Safest Way to Shop for Groceries
            </h1>

            <p className="animate-fade-in-up delay-200 mx-auto max-w-2xl text-lg sm:text-xl text-gray-600 leading-[1.6] mb-12 opacity-0">
              Use the Olive Food Scanner App to instantly eliminate harmful ingredients and make confident choices for your family&apos;s health.
            </p>

            <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
              <Link
                href="/download-ios"
                className="group inline-flex items-center gap-2 rounded-full bg-[#16a34a] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-200 hover:bg-[#15803d] active:bg-[#166534] transition-all duration-200 hover:-translate-y-1 hover:shadow-green-300/50"
              >
                Download for iOS
              </Link>
              <Link
                href="#community"
                className="group inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 hover:-translate-y-1 shadow-sm hover:shadow-md"
              >
                Join the Olive Community
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Mobile Mockup Section */}
        <section className="relative bg-white py-24 md:py-32 lg:py-40 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl blur-3xl opacity-30 animate-pulse" />
            <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-80 bg-gradient-to-bl from-green-100 to-blue-50 rounded-2xl blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "1s" }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center items-center perspective">
              <div className="animate-fade-in-up opacity-0">
                {/* iPhone Mockup */}
                <div className="animate-float relative">
                  <div className="relative w-72 sm:w-80 md:w-96">
                    {/* Back glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-green-400 to-green-600 rounded-[50px] blur-2xl opacity-20 -z-10 scale-105" />

                    {/* Phone device */}
                    <div className="relative bg-black rounded-[50px] p-2 shadow-2xl">
                      {/* Screen notch */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-20" />

                      {/* Screen */}
                      <div className="relative bg-gradient-to-br from-green-50 via-white to-blue-50 rounded-[46px] overflow-hidden aspect-[9/19.5]">
                        {/* Status bar */}
                        <div className="flex justify-between items-center px-6 pt-3 pb-2 bg-white text-xs font-semibold text-gray-900">
                          <span>9:41</span>
                          <div className="flex gap-1">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
                            </svg>
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
                            </svg>
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                            </svg>
                          </div>
                        </div>

                        {/* App content */}
                        <div className="p-6 space-y-6">
                          {/* Header */}
                          <div className="space-y-2">
                            <div className="inline-flex items-center gap-1.5 bg-green-100 px-3 py-1 rounded-full">
                              <span className="w-2 h-2 rounded-full bg-green-600" />
                              <span className="text-xs font-semibold text-green-700">Safe</span>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Organic Milk</h2>
                            <p className="text-sm text-gray-500">Scanned just now</p>
                          </div>

                          {/* Ingredient list */}
                          <div className="space-y-3">
                            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Ingredients</p>
                            <div className="space-y-2">
                              {["Milk", "Vitamin D3", "Vitamin A"].map((item) => (
                                <div key={item} className="flex items-center gap-2">
                                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                  </div>
                                  <span className="text-sm text-gray-700">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Score */}
                          <div className="bg-green-50 rounded-lg p-4">
                            <div className="text-xs text-gray-600 mb-1">Health Score</div>
                            <div className="text-3xl font-bold text-green-600">95/100</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="relative bg-gradient-to-b from-white to-gray-50 py-20 md:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="animate-fade-in-up delay-100 text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 opacity-0">
              Ready to Shop Smarter?
            </h2>
            <p className="animate-fade-in-up delay-200 mx-auto max-w-xl text-lg text-gray-600 mb-10 opacity-0">
              Join thousands of families already using Olive to make healthier grocery choices.
            </p>
            <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
              <Link
                href="/download-ios"
                className="group inline-flex items-center gap-2 rounded-full bg-[#16a34a] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-green-200 hover:bg-[#15803d] active:bg-[#166534] transition-all duration-200 hover:-translate-y-1 hover:shadow-green-300/50"
              >
                Get Olive Now
              </Link>
              <Link
                href="#"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gray-300 bg-white px-8 py-4 text-base font-semibold text-gray-900 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <span className="text-lg font-bold text-[#16a34a]">Olive</span>
              <p className="mt-2 text-sm text-gray-600">The safest way to shop for groceries.</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-3 text-sm">
                {["Features", "Pricing", "Security", "Roadmap"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-3 text-sm">
                {["About", "Blog", "Careers", "Contact"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Legal</h3>
              <ul className="space-y-3 text-sm">
                {["Privacy", "Terms", "Cookies", "License"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Olive, Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {[
                { name: "Twitter", href: "#" },
                { name: "GitHub", href: "#" },
                { name: "LinkedIn", href: "#" },
              ].map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-sm">{social.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
