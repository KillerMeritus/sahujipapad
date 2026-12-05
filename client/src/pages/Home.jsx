import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { axiosInstance } from "../axiosCalls/axios";
import ProductCard from "../components/ProductCard";
import moongPhoto from "../assets/home-moong-papad.webp";
import papadPhoto from "../assets/home-aloo-papad.webp";
import sabudanaPhoto from "../assets/home-sabudana.webp";
import chipsPhoto from "../assets/home-corn-chips.webp";
import fryumsPhoto from "../assets/home-fryums.webp";

const collections = [
  {
    name: "Papad",
    photo: papadPhoto,
    categories: ["Papad", "Moong Papad", "Urad Special", "Chana Masala", "Khatta Meetha", "Bikaneri Crunchy"],
  },
  { name: "Sabudana", photo: sabudanaPhoto, categories: ["Sabudana"] },
  { name: "Chips", photo: chipsPhoto, categories: ["Chips"] },
  { name: "Fryums", photo: fryumsPhoto, categories: ["Fryums"] },
];

function Home() {
  const [customer, setCustomer] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productError, setProductError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    axiosInstance.get("/products", { signal })
      .then(({ data }) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => {
        if (!signal.aborted) setProductError(true);
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    if (localStorage.getItem("token")) {
      axiosInstance.get("/customers/me", { signal })
        .then(({ data }) => setCustomer(data.customer))
        .catch((error) => {
          if (error.response?.status === 401) localStorage.removeItem("token");
        });
    }

    return () => controller.abort();
  }, []);

  const featuredProducts = collections.flatMap(({ categories }) => {
    const matches = products.filter((product) => categories.includes(product.category));
    const product = matches.find(({ stock }) => stock > 0) ?? matches[0];
    return product ? [product] : [];
  });

  return (
    <div className="bg-[#FFFCF5] text-[#202820]">
      {customer && (
        <div className="border-b border-[#E7E0D2]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-xs sm:px-8">
            <p>Namaste, <strong>{customer.fullName}</strong>!</p>
            <Link to="/orders" className="font-semibold text-[#173B24] hover:underline">My Orders</Link>
          </div>
        </div>
      )}

      <section className="bg-[#173B24] text-[#FFFCF5]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-2 lg:gap-16 lg:py-16">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3C43D]">
              <MapPin aria-hidden="true" size={15} />
              Vidisha, Madhya Pradesh
            </p>
            <h1 className="mt-4 text-[clamp(2.5rem,5.6vw,5rem)] font-bold leading-[1.04] tracking-tight">
              Papad, chips <span className="text-[#F3C43D]">&amp; fryums</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F8F1E2] sm:text-base">
              Find classic moong papad, sabudana chips and colourful fryums from Sahu Ji Papad.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                to="/products"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F3C43D] px-5 py-3 text-sm font-bold text-[#173B24] transition-colors hover:bg-[#FFDB71]"
              >
                Browse products <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link to="/about" className="py-2 text-sm font-semibold underline decoration-[#F3C43D]/65 underline-offset-4">
                Our story
              </Link>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl bg-[#FAF2E8] ring-1 ring-[#F3C43D]/35 md:ml-auto md:mr-0">
            <img
              src={moongPhoto}
              alt="A stack of thin moong papads with visible spice flecks"
              width="960"
              height="960"
              fetchPriority="high"
              className="block h-auto w-full"
            />
            <figcaption className="border-t border-[#E7E0D2] px-4 py-2.5 text-sm font-semibold text-[#173B24]">
              Moong Papad
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="collections-heading" className="border-b border-[#E7E0D2] bg-[#F8F1E2]">
        <div className="mx-auto max-w-[1280px] px-5 py-9 sm:px-8 sm:py-11">
          <h2 id="collections-heading" className="text-2xl font-bold text-[#173B24] sm:text-3xl">Shop by category</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {collections.map(({ name, photo }) => (
              <Link
                key={name}
                to={`/products?category=${encodeURIComponent(name)}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E7E0D2] bg-[#FFFCF5] transition-colors hover:border-[#8F742F] sm:flex-row sm:items-center"
              >
                <img src={photo} alt="" width="320" height="320" loading="lazy" className="aspect-square w-full object-contain sm:w-24" />
                <span className="flex flex-1 items-center justify-between gap-1 px-3 py-3 font-serif text-base font-bold text-[#173B24] sm:px-4">
                  {name}
                  <ArrowRight aria-hidden="true" size={16} className="shrink-0 text-[#82620D]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 id="featured-heading" className="text-2xl font-bold text-[#173B24] sm:text-4xl">Featured products</h2>
          <Link to="/products" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#173B24] hover:underline">
            View all products <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        {loading ? (
          <p role="status" className="py-6 text-sm text-[#58574D]">Loading products…</p>
        ) : productError ? (
          <p role="status" className="py-6 text-sm text-[#58574D]">Featured products couldn’t load. Open the catalog to try again.</p>
        ) : featuredProducts.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        ) : (
          <p className="py-6 text-sm text-[#58574D]">Browse the catalog for the full range.</p>
        )}
      </section>

      <section id="about-us" aria-labelledby="story-heading" className="scroll-mt-32 border-t border-[#E7E0D2] bg-[#F8F1E2]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-5 px-5 py-9 sm:px-8 sm:py-11">
          <div>
            <h2 id="story-heading" className="text-2xl font-bold text-[#173B24] sm:text-3xl">From Baraipura, Vidisha</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#58574D]">
              Sahu Ji Papad brings familiar Indian favourites like moong papad and katran to everyday meals.
            </p>
          </div>
          <Link to="/about" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#173B24] px-4 py-2.5 text-sm font-semibold text-[#173B24] transition-colors hover:bg-[#173B24] hover:text-white">
            About Sahu Ji Papad <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
