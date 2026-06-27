const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description:
        "Sign up and securely access your personalized investment dashboard within minutes.",
    },
    {
      number: "02",
      title: "Build Your Portfolio",
      description:
        "Add stocks, track holdings, and organize investments in one central location.",
    },
    {
      number: "03",
      title: "Monitor Market Activity",
      description:
        "Stay updated with watchlists, price movements, and market trends in real time.",
    },
    {
      number: "04",
      title: "Gain Actionable Insights",
      description:
        "Use analytics and performance reports to understand your portfolio and make informed decisions.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
            How It Works
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900">
            Start Investing Smarter with TradeHub
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600">
            TradeHub simplifies portfolio management by combining
            portfolio tracking, watchlists, and analytics into a
            single modern platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:border-blue-500 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-lg font-bold mb-6">
                {step.number}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {step.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;