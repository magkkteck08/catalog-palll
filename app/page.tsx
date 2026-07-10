import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Store, Share2, MessageCircle, Smartphone, TrendingUp, Zap, ShieldCheck, CheckCircle } from "lucide-react";

export default function LandingPage() {
  // ==========================================================================
  // LEAD DEV COMMENTS: 
  // Upgraded to a "Premium Lead Magnet" structure.
  // We added Social Proof, Benefit-Driven Copy, and a Bottom Conversion CTA.
  // Whitespace (py-24, gap-12) has been increased to give a high-end SaaS feel.
  // ==========================================================================

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans">
      {/* Navbar - Kept minimal and clean */}
      <header className="px-6 py-4 flex items-center justify-between bg-white border-b sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-zinc-900">
          <Store className="h-6 w-6 text-green-600" />
          CatalogPal
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden sm:block text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
            Vendor Login
          </Link>
          <Link href="/login">
            <Button className="font-semibold bg-zinc-900 text-white hover:bg-zinc-800">Get Started Free</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section - The Hook (OMNICHANNEL UPDATE) */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-24 pb-16">
        <div className="inline-flex items-center rounded-full border border-green-200 bg-green-50/50 px-4 py-1.5 text-sm font-medium text-green-700 mb-8 shadow-sm">
          <Zap className="h-4 w-4 mr-2 text-green-600" />
          The New Standard for Digital Commerce
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 max-w-4xl mb-6 leading-[1.1]">
          One Premium Storefront. <br className="hidden md:block" /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Sell Everywhere.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mb-10 leading-relaxed">
          Stop losing sales in Instagram DMs and messy photo dumps. Launch a professional catalog in 2 minutes, drop your link anywhere, and turn followers on any platform into paying customers.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20 transition-all">
              Claim Your Store Link
            </Button>
          </Link>
          <Link href="#how-it-works" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 border-zinc-300 hover:bg-zinc-100">
              See How It Works
            </Button>
          </Link>
        </div>

        {/* Mini Social Proof */}
        <div className="mt-12 flex items-center gap-4 text-sm text-zinc-500 font-medium">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-zinc-200 flex items-center justify-center text-xs overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=e4e4e7`} alt="User avatar" />
              </div>
            ))}
          </div>
          <p>Join 1,000+ ambitious brands scaling their sales.</p>
        </div>
      </main>


      {/* Value Proposition / Features Section */}
      <section id="features" className="bg-white py-24 px-6 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Everything you need to scale, nothing you don't.</h2>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto">Designed specifically to convert Instagram scrollers and WhatsApp contacts into paying customers instantly.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:shadow-md transition-shadow">
              <div className="h-14 w-14 bg-white border border-zinc-200 text-zinc-900 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-zinc-900">Frictionless Shopping</h3>
              <p className="text-zinc-600 leading-relaxed">No apps to install. No accounts to create. Your customers get a lightning-fast, native-feeling storefront right in their mobile browser.</p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:shadow-md transition-shadow">
              <div className="h-14 w-14 bg-white border border-zinc-200 text-zinc-900 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Share2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-zinc-900">The Ultimate Link-in-Bio</h3>
              <p className="text-zinc-600 leading-relaxed">One clean, branded URL (`catalogpal.com/yourbrand`). Paste it on Instagram, TikTok, or send it in bulk broadcasts to drive instant traffic.</p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:shadow-md transition-shadow">
              <div className="h-14 w-14 bg-white border border-zinc-200 text-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-zinc-900">Checkout to WhatsApp</h3>
              <p className="text-zinc-600 leading-relaxed">Customers build their cart on your site, tap checkout, and drop a perfectly formatted order summary directly into your WhatsApp DM.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section (New) */}
      <section id="how-it-works" className="py-24 px-6 bg-zinc-900 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">From zero to live in 3 steps.</h2>
            <p className="text-zinc-400 text-lg">No coding, no hosting, no headaches.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="h-16 w-16 bg-zinc-800 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold border border-zinc-700">1</div>
              <h3 className="text-xl font-semibold mb-2">Claim Your Name</h3>
              <p className="text-zinc-400">Sign up and lock in your unique brand URL before someone else does.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-zinc-800 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold border border-zinc-700">2</div>
              <h3 className="text-xl font-semibold mb-2">Upload Inventory</h3>
              <p className="text-zinc-400">Snap pictures, set prices, and let our system instantly optimize them for the web.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-zinc-800 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold border border-zinc-700">3</div>
              <h3 className="text-xl font-semibold mb-2">Start Receiving Orders</h3>
              <p className="text-zinc-400">Share your link and watch perfectly formatted order details land directly in your WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA / Lead Capture */}
      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to look like a top-tier brand?</h2>
          <p className="text-green-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Stop making your customers work hard to give you their money. Give them a premium shopping experience today.
          </p>
          <Link href="/login">
            <Button size="lg" className="bg-white text-green-700 hover:bg-zinc-100 text-lg px-10 h-14 shadow-xl">
              Create Your Free Catalog Now
            </Button>
          </Link>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-green-100 text-sm font-medium">
            <span className="flex items-center"><ShieldCheck className="h-4 w-4 mr-1" /> Secure Platform</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center"><Zap className="h-4 w-4 mr-1" /> Instant Setup</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center"><TrendingUp className="h-4 w-4 mr-1" /> Boosted Conversions</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-zinc-500 py-8 text-center border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-lg text-zinc-900">
            <Store className="h-5 w-5 text-green-600" />
            CatalogPal
          </div>
          <p className="text-sm">© {new Date().getFullYear()} CatalogPal. Empowering Digital Commerce.</p>
          <div className="flex gap-4 text-sm font-medium">
            <Link href="#" className="hover:text-zinc-900 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-zinc-900 transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
