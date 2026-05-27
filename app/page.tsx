export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          AI-Powered CTR Prediction
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Predict YouTube Thumbnail
          <span className="text-[#58a6ff]"> Performance</span> Before Upload
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your thumbnail and get an instant AI-powered click-through rate prediction. Analyze faces, text contrast, colors, and composition against millions of successful thumbnails.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Predicting – $11/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See How It Works
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">94%</div>
            <div className="text-sm text-[#8b949e] mt-1">Prediction Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">2s</div>
            <div className="text-sm text-[#8b949e] mt-1">Analysis Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">12+</div>
            <div className="text-sm text-[#8b949e] mt-1">Visual Signals</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Upload Thumbnail", desc: "Drop your thumbnail image into the analyzer. Supports JPG, PNG, and WebP formats." },
            { step: "2", title: "AI Analysis", desc: "Our model scans faces, text contrast, color psychology, and composition patterns." },
            { step: "3", title: "Get CTR Score", desc: "Receive a predicted CTR score with actionable suggestions to improve performance." }
          ].map((item) => (
            <div key={item.step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="w-10 h-10 bg-[#58a6ff]/10 text-[#58a6ff] rounded-lg flex items-center justify-center font-bold text-lg mb-4">
                {item.step}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-[#8b949e] text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$11</div>
          <div className="text-[#8b949e] mb-8">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited thumbnail analyses",
              "CTR score with confidence range",
              "12+ visual signal breakdown",
              "Improvement suggestions",
              "Performance history tracking",
              "Bulk upload support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How accurate are the CTR predictions?",
              a: "Our model achieves ~94% accuracy by training on patterns from millions of YouTube thumbnails across all major niches. Predictions include a confidence range so you know how reliable each score is."
            },
            {
              q: "What visual elements does the AI analyze?",
              a: "The AI evaluates 12+ signals including face presence and emotion, text readability and contrast, color saturation, composition balance, background complexity, and niche-specific patterns."
            },
            {
              q: "Can I test thumbnails before my video is published?",
              a: "Yes — that's exactly what ThumbnailCTR is built for. Upload any image at any stage of production and get predictions instantly, so you can iterate before going live."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} ThumbnailCTR. All rights reserved.</p>
      </footer>
    </main>
  );
}
