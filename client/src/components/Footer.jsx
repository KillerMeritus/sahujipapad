import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  HeartHandshake,
  MessageCircle,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#173B24] text-[#F8F1E2] border-t border-[#1f4a2f] mt-auto">
      {/* Upper Features Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-[#F3C43D]/30 flex items-center justify-center text-[#F3C43D] shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-semibold text-white">100% Pure & Desi</p>
              <p className="text-xs text-[#F8F1E2]/70">No artificial flavors or colors</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-[#F3C43D]/30 flex items-center justify-center text-[#F3C43D] shrink-0">
              <Truck size={20} />
            </div>
            <div>
              <p className="font-semibold text-white">Safe Air-Tight Packing</p>
              <p className="text-xs text-[#F8F1E2]/70">Zero breakage guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-[#F3C43D]/30 flex items-center justify-center text-[#F3C43D] shrink-0">
              <HeartHandshake size={20} />
            </div>
            <div>
              <p className="font-semibold text-white">40+ Years Legacy</p>
              <p className="text-xs text-[#F8F1E2]/70">Trusted Indian households</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-[#F3C43D]/30 flex items-center justify-center text-[#F3C43D] shrink-0">
              <MessageCircle size={20} />
            </div>
            <div>
              <p className="font-semibold text-white">WhatsApp Support</p>
              <p className="text-xs text-[#F8F1E2]/70">Quick order assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-[1380px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div>
              <span className="font-serif text-2xl font-bold tracking-wide text-white block">
                SAHU JI <span className="text-[#F3C43D]">PAPAD</span>
              </span>
              <span className="text-xs tracking-wider uppercase text-[#F3C43D]/90 block mt-1">
                Pure Taste • Royal Crunch • Authentic Desi
              </span>
            </div>
            <p className="text-xs text-[#F8F1E2]/80 leading-relaxed">
              Bringing royal Bikaneri and Marwari culinary tradition right to
              your dining table. Handcrafted with traditional stone-ground spices
              and natural sun-drying.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-[#F3C43D] border border-[#F3C43D]/30">
                FSSAI Certified Authentic Food Brand
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F3C43D]"></span>
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F8F1E2]/80">
              <li>
                <Link to="/home" className="hover:text-[#F3C43D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#F3C43D] transition-colors">
                  All Papad Collections
                </Link>
              </li>
              <li>
                <a href="#categories" className="hover:text-[#F3C43D] transition-colors">
                  Shop by Variety
                </a>
              </li>
              <li>
                <a href="#about-us" className="hover:text-[#F3C43D] transition-colors">
                  Our Traditional Heritage
                </a>
              </li>
              <li>
                <Link to="/orders" className="hover:text-[#F3C43D] transition-colors">
                  Track My Order
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#F3C43D] transition-colors">
                  My Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Support */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F3C43D]"></span>
              Customer Care
            </h4>
            <ul className="space-y-3 text-xs text-[#F8F1E2]/80">
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-[#F3C43D] shrink-0 mt-0.5" />
                <span>+91 98765 43210 / +91 91234 56789</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle size={15} className="text-[#F3C43D] shrink-0" />
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F3C43D] transition-colors underline underline-offset-2"
                >
                  WhatsApp: +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#F3C43D] shrink-0" />
                <span>care@sahujipapad.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#F3C43D] shrink-0 mt-0.5" />
                <span>Station Road, Heritage Food Market, Bikaner, Rajasthan 334001</span>
              </li>
              <li className="flex items-center gap-2.5 text-[#F8F1E2]/60">
                <Clock size={15} className="shrink-0" />
                <span>Mon – Sat: 9:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & Trust */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F3C43D]"></span>
              Policies & Assurances
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F8F1E2]/80">
              <li>
                <span className="text-[#F3C43D]">✓</span> 100% Vegetarian & Sattvic
              </li>
              <li>
                <span className="text-[#F3C43D]">✓</span> Air-tight Corrugated Shipping
              </li>
              <li>
                <span className="text-[#F3C43D]">✓</span> Free Delivery on orders ₹499+
              </li>
              <li>
                <span className="text-[#F3C43D]">✓</span> Secure Online Payments & UPI
              </li>
              <li className="pt-2 text-[11px] text-[#F8F1E2]/60">
                Terms of Service • Privacy Policy • Shipping & Refund Policy
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 py-5 bg-[#0f2717] text-xs text-[#F8F1E2]/70">
        <div className="max-w-[1380px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">SAHU JI PAPAD</span>. All rights reserved. Handcrafted with pride in India.
          </p>
          <p className="flex items-center gap-3 text-[11px]">
            <span>Net Banking</span>
            <span>•</span>
            <span>UPI / QR</span>
            <span>•</span>
            <span>Cards</span>
            <span>•</span>
            <span>Cash on Delivery</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
