import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  ChevronRight,
  Sparkles,
  Heart,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Award,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";

const About = () => {
  return (
    <div className="bg-[#F8F1E2] min-h-screen">
      {/* Breadcrumbs */}
      <div className="border-b border-[#E7E0D2] bg-[#F4ECD8]/60">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-[#737D8C]">
            <Link to="/home" className="flex items-center gap-1 hover:text-[#173B24] transition">
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-[#E7E0D2]" />
            <span className="text-[#173B24] font-medium">About Us</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-b from-[#F4ECD8] to-[#F8F1E2] border-b border-[#E7E0D2] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B24]/10 text-[#173B24] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#173B24]/20">
            <Sparkles size={13} className="text-[#C29013]" />
            About SAHU JI PAPAD
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#173B24] leading-tight mb-5">
            Bringing the Taste of Tradition to Your Table
          </h1>
          <p className="text-base sm:text-lg text-[#202820]/80 leading-relaxed font-normal">
            Rooted in the love for traditional Indian food, our business is dedicated to bringing papad that adds a familiar, delightful touch to everyday dining.
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Image & Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#E7E0D2] shadow-2xl group bg-white">
                <img
                  src="https://images.unsplash.com/photo-1514944298352-7d2d3856b3b2?auto=format&fit=crop&w=1000&q=80"
                  alt="Traditional Sahu Ji Papad Craft"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-4 border border-[#F3C43D]/60 rounded-xl pointer-events-none"></div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#173B24]/95 backdrop-blur-sm text-[#F8F1E2] p-4 rounded-xl border border-[#F3C43D]/40 shadow-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={17} className="text-[#F3C43D] shrink-0" />
                    <span className="font-serif font-bold text-sm text-white">Baraipura, Vidisha (M.P.)</span>
                  </div>
                  <p className="text-xs text-[#F8F1E2]/80">Crafted with passion in the heart of Madhya Pradesh</p>
                </div>
              </div>
            </div>

            {/* Right Story Text */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C29013]">
                  Our Story & Conviction
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#173B24]">
                  Every Meal Deserves a Familiar, Delightful Touch
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#202820] leading-relaxed">
                At <strong>SAHU JI PAPAD</strong>, we believe that the simplest meals become special with the flavours we cherish. Rooted in the love for traditional Indian food, our business is dedicated to bringing papad that adds a familiar, delightful touch to everyday dining.
              </p>

              <p className="text-sm sm:text-base text-[#202820] leading-relaxed">
                Based in <strong>Baraipura, Vidisha, Madhya Pradesh</strong>, we are passionate about papad and the role it plays in Indian kitchens. Whether served alongside a home-cooked meal or enjoyed as a crispy snack, papad has a special place in our food culture.
              </p>

              {/* Range Showcase */}
              <div className="p-5 rounded-2xl bg-[#F0E6D2] border border-[#E7E0D2] shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-[#173B24] font-serif font-bold text-base">
                  <Award size={18} className="text-[#C29013]" />
                  <span>Our Signature Specialties</span>
                </div>
                <p className="text-sm text-[#202820] leading-relaxed">
                  Our range includes <strong>Moong Katran</strong> and <strong>Handmade Moong Papad</strong>, crafted for those who appreciate the timeless taste of traditional Indian papad.
                </p>
              </div>

              <p className="text-sm text-[#202820] leading-relaxed">
                We strive to make your shopping experience simple, convenient, and trustworthy — with clear product information and friendly customer support.
              </p>

              {/* Tagline Box */}
              <div className="pt-2">
                <div className="p-4 rounded-xl bg-[#173B24] text-[#F8F1E2] border border-[#F3C43D]/30 flex items-center gap-3">
                  <Heart size={20} className="text-[#F3C43D] shrink-0" />
                  <span className="font-serif font-semibold text-sm sm:text-base text-white">
                    SAHU JI PAPAD — A Taste of Tradition, Made for Every Meal.
                  </span>
                </div>
              </div>

              {/* CTA button */}
              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <Link
                  to="/products"
                  className="px-7 py-3 bg-[#173B24] hover:bg-[#112d1b] text-white text-sm font-semibold rounded-xl transition-all shadow-md flex items-center gap-2 group"
                >
                  <ShoppingBag size={16} className="text-[#F3C43D] group-hover:scale-110 transition-transform" />
                  <span>Browse Our Products</span>
                </Link>
                <a
                  href="tel:+919876543210"
                  className="px-6 py-3 border border-[#173B24] text-[#173B24] hover:bg-[#173B24] hover:text-white text-sm font-medium rounded-xl transition-colors flex items-center gap-2"
                >
                  <Phone size={15} />
                  <span>Talk with Us</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Feature Pillars */}
      <section className="py-14 bg-[#F2E8D4] border-t border-b border-[#E7E0D2]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C29013] block mb-2">
              WHY CHOOSE SAHU JI PAPAD
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#173B24]">
              Our Promise to Every Indian Kitchen
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#F8F1E2] p-6 rounded-2xl border border-[#E7E0D2] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#173B24] text-[#F3C43D] flex items-center justify-center font-bold">
                <Award size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#173B24]">Handmade Moong Papad</h4>
              <p className="text-xs text-[#202820]/80 leading-relaxed">
                Hand-kneaded and sun-dried to perfection, offering the authentic crunch that complements every homemade meal.
              </p>
            </div>

            <div className="bg-[#F8F1E2] p-6 rounded-2xl border border-[#E7E0D2] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#173B24] text-[#F3C43D] flex items-center justify-center font-bold">
                <Sparkles size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#173B24]">Delicious Moong Katran</h4>
              <p className="text-xs text-[#202820]/80 leading-relaxed">
                Crispy, thin savory bites packed with delicate spices, perfect for tea-time snacks and festive spreads.
              </p>
            </div>

            <div className="bg-[#F8F1E2] p-6 rounded-2xl border border-[#E7E0D2] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#173B24] text-[#F3C43D] flex items-center justify-center font-bold">
                <MapPin size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#173B24]">Based in Vidisha, M.P.</h4>
              <p className="text-xs text-[#202820]/80 leading-relaxed">
                Operating proudly from Baraipura, Vidisha, carrying forward genuine regional taste and honest values.
              </p>
            </div>

            <div className="bg-[#F8F1E2] p-6 rounded-2xl border border-[#E7E0D2] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#173B24] text-[#F3C43D] flex items-center justify-center font-bold">
                <ShieldCheck size={20} />
              </div>
              <h4 className="font-serif font-bold text-base text-[#173B24]">Trustworthy Shopping</h4>
              <p className="text-xs text-[#202820]/80 leading-relaxed">
                Clear product ingredients, honest pricing, fast delivery, and always-friendly customer assistance.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Location & Contact Callout */}
      <section className="py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="bg-[#173B24] rounded-2xl p-8 sm:p-12 text-[#F8F1E2] relative overflow-hidden border border-[#F3C43D]/30 shadow-xl">
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F3C43D] block">
                VISIT OR CONTACT US
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Experience the authentic taste of Vidisha
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F1E2]/80 leading-relaxed">
                We are always happy to connect with lovers of traditional Indian papad. Have a question about our products or want to place bulk orders? Reach out anytime!
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row gap-4 text-xs sm:text-sm text-[#F8F1E2]/90">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#F3C43D] shrink-0" />
                  <span>Baraipura, Vidisha, Madhya Pradesh</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-[#F3C43D] shrink-0" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-[#F3C43D] shrink-0" />
                  <span>care@sahujipapad.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
