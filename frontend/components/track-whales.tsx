export default function TrackWhales() {
  const transactions = [
    { name: "Brandon Jackberg", amount: "+$50,000", avatar: "BJ" },
    { name: "Jasmine Jordan", amount: "+$85,000", avatar: "JJ" },
    { name: "Chris Emeka", amount: "+$2,000", avatar: "CE" },
    { name: "Jasmine Jordan", amount: "+$85,000", avatar: "JJ" },
    { name: "Cheng Wei", amount: "+$24,000", avatar: "CW" },
  ]

  return (
    <section className="bg-[#1a1a1a] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Transactions */}
          <div>
            <h3 className="text-white text-xl font-medium mb-6">Transactions</h3>
            <div className="space-y-4">
              {transactions.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">{transaction.avatar}</span>
                    </div>
                    <span className="text-white font-medium">{transaction.name}</span>
                  </div>
                  <span className="text-green-400 font-medium">{transaction.amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Content */}
          <div>
            <h2 className="text-white text-5xl font-medium mb-6 leading-tight">Track Whales</h2>
            <p className="text-gray-400 text-lg mb-6">
              Dive into Aikiko, where you can track crypto whales and gain unparalleled market insights.
            </p>
            <p className="text-gray-400 text-lg">
              Explore Aikiko's advanced features and discover how you can leverage whale movements for
              strategic advantage.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
