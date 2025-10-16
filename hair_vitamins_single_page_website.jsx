import React from "react";
import { motion } from "framer-motion";
import { Star, Check, Sparkles, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HairVitaminsSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg text-rose-700">
            <Sparkles className="h-6 w-6" /> SEVICH HAIR VITAMINS
          </div>
          <Button className="rounded-full bg-rose-600 hover:bg-rose-700 text-white">Shop Now</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-rose-100 to-rose-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-rose-700 mb-4">
              Repair & Revive Your Hair — Naturally
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              SEVICH Hair Oil Capsules are infused with Moroccan and Jojoba Oil to deeply nourish, smooth, and repair damaged hair. Whether you’re battling dryness, breakage, or dullness, one capsule a day for two weeks can transform your hair into stronger, shinier, and silkier locks.
            </p>
            <Button className="rounded-full bg-rose-600 hover:bg-rose-700 text-white"><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }}>
            <img src="/mnt/data/extreme-water-sport-surfing-girl-surfboard-beach-running-healthy-athletic-young-surfer-sexy-fi(6).jpg" alt="Healthy beach hair" className="rounded-2xl shadow-xl" />
          </motion.div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-rose-700 mb-4">Why Choose SEVICH?</h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            These popular vitamins, trusted across Indonesia and China, are the secret behind smooth, shiny, and healthy hair even in the harshest climates. While many experience their best hair only when traveling to warm and humid regions, SEVICH’s formula delivers that same hydration and resilience at home — the healthy glow now brought to the Nordics. Beat dry winter air and flaking with one capsule a day.
          </p>
          <div className="mt-10 grid md:grid-cols-3 gap-6 text-left">
            <Card className="rounded-2xl shadow-sm border-rose-100">
              <CardHeader><CardTitle>Vitamin E</CardTitle></CardHeader>
              <CardContent>Protects hair from oxidative stress and promotes a shiny, smooth appearance.</CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm border-rose-100">
              <CardHeader><CardTitle>Vitamin B5 (Panthenol)</CardTitle></CardHeader>
              <CardContent>Improves elasticity and prevents moisture loss in dry, brittle hair.</CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm border-rose-100">
              <CardHeader><CardTitle>Vitamin A & F</CardTitle></CardHeader>
              <CardContent>Encourages cell renewal and scalp health for stronger hair growth.</CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-16 bg-rose-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-rose-700 mb-10">Available Variants</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <img src="/mnt/data/9b2a6139-f8b3-477e-a606-2df36ca61e7e.png" alt="Sevich Hair Vitamin Variants" className="rounded-2xl shadow-md" />
            <video src="/mnt/data/openart-video_0db815e8_1760617926756.mp4" controls className="rounded-2xl shadow-md w-full"></video>
            <div className="flex flex-col justify-center text-gray-700 text-lg">
              <p>Each capsule is packed with essential oils and nutrients that revitalize your hair from root to tip. Choose your favorite variant to suit your specific hair needs — from Moist Repair to Color Protection.</p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-rose-600" /> Repairs split ends and breakage</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-rose-600" /> Hydrates and softens coarse hair</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-rose-600" /> Boosts natural shine and texture</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-rose-700 mb-8">Healthy Hair, Healthy Lifestyle</h2>
          <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8">Sea breeze, sun, or city winter — your hair can feel vacation‑ready every day. These are the vibes our community loves.</p>
          <div className="grid md:grid-cols-4 gap-4">
            <img src="/mnt/data/vacation-travel-surfer-woman-summer-beach-relax-surfboard-surfing-happy-beautiful-fit-bikini-r(3).jpg" alt="Beach lifestyle 1" className="rounded-xl shadow" />
            <img src="/mnt/data/surfer-girl-1-24143694.jpg" alt="Beach lifestyle 2" className="rounded-xl shadow" />
            <img src="/mnt/data/sexy-bikini-woman-girl-running-beach-28046244.jpg" alt="Beach lifestyle 3" className="rounded-xl shadow" />
            <img src="/mnt/data/extreme-water-sport-surfing-girl-surfboard-beach-running-healthy-athletic-young-surfer-sexy-fi(6).jpg" alt="Beach lifestyle 4" className="rounded-xl shadow" />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-rose-700 mb-6">Customer Reviews</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["My hair stopped flaking after just a week!","The capsules smell amazing and leave my hair silky!","Perfect for winter dryness, total game changer!"].map((quote,i)=> (
              <Card key={i} className="rounded-2xl border-rose-100 shadow-sm">
                <CardContent className="p-6">
                  <p className="italic mb-4 text-gray-700">“{quote}”</p>
                  <div className="flex justify-center gap-1 text-rose-600">
                    {Array.from({ length: 5 }).map((_,i)=>(<Star key={i} className="h-5 w-5 fill-current"/>))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-rose-600 to-rose-500 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Get the Healthiest Hair of Your Life</h2>
          <p className="text-rose-100 mb-6">Start your two‑week transformation today with SEVICH Hair Vitamins — one capsule a day keeps dryness away.</p>
          <Button className="bg-white text-rose-600 hover:bg-rose-100 rounded-full text-lg px-8 py-3">Shop Now</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-gray-600 bg-white border-t">
        © {new Date().getFullYear()} SEVICH — Hair Vitamins for Smooth, Shiny, Strong Hair.
      </footer>
    </div>
  );
}
