export default function TrustedBy() {
  const companies = [
    { name: "Logosystem", logo: "L" },
    { name: "Logosystem", logo: "L" },
    { name: "Logosystem", logo: "L" },
    { name: "Logosystem", logo: "L" },
    { name: "Logosystem", logo: "L" },
  ]

  return (
    <section className="bg-[#1a1a1a] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-white text-4xl font-medium mb-4">Trusted By</h2>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Leading crypto investors trust Aikiko for accurate, real-time whale activity data and analysis.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">{company.logo}</span>
              </div>
              <span className="text-gray-400 text-lg">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
