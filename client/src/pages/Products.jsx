import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ChevronRight,
  Home,
  Sparkles,
  RotateCcw,
  PackageOpen,
} from "lucide-react";
import { axiosInstance } from "../axiosCalls/axios";
import ProductCard from "../components/ProductCard";

const CATEGORIES = [
  "All Collections",
  "Moong Papad",
  "Urad Special",
  "Chana Masala",
  "Khatta Meetha",
  "Bikaneri Crunchy",
  "Traditional Combos",
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial values from URL query parameters
  const initialCategory = searchParams.get("category") || "All Collections";
  const initialSearch = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("");

  // Sync state if URL search parameters change externally (e.g., from Nav or Home clicks)
  useEffect(() => {
    const urlCategory = searchParams.get("category");
    const urlSearch = searchParams.get("search");

    if (urlCategory) {
      setCategory(urlCategory);
    } else if (!category) {
      setCategory("All Collections");
    }

    if (urlSearch !== null && urlSearch !== undefined) {
      setSearch(urlSearch);
    }
  }, [searchParams]);

  // Fetch products based on search, category & sort
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};

        if (search.trim()) {
          params.search = search.trim();
        }

        if (category && category !== "All Collections") {
          params.category = category;
        }

        if (sort) {
          params.sort = sort;
        }

        const res = await axiosInstance.get("/products", { params });
        setProducts(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, sort]);

  // Handle category chip click & update URL params
  const handleSelectCategory = (cat) => {
    setCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat === "All Collections") {
      newParams.delete("category");
    } else {
      newParams.set("category", cat);
    }
    setSearchParams(newParams);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    const newParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      newParams.set("search", value.trim());
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  // Clear all filters
  const handleResetFilters = () => {
    setSearch("");
    setCategory("All Collections");
    setSort("");
    setSearchParams({});
  };

  return (
    <div className="bg-[#F8F1E2] min-h-screen text-[#202820]">
      {/* =========================================================================
          PAGE HEADER & BREADCRUMB
          ========================================================================= */}
      <div className="bg-[#FFFCF5] border-b border-[#E7E0D2] py-8 sm:py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-[#737D8C] mb-4">
            <Link
              to="/home"
              className="flex items-center gap-1 hover:text-[#173B24] transition-colors"
            >
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-[#E7E0D2]" />
            <Link
              to="/products"
              onClick={() => handleSelectCategory("All Collections")}
              className={`hover:text-[#173B24] transition-colors ${
                category === "All Collections" ? "text-[#173B24] font-semibold" : ""
              }`}
            >
              Products
            </Link>
            {category && category !== "All Collections" && (
              <>
                <ChevronRight size={13} className="text-[#E7E0D2]" />
                <span className="text-[#173B24] font-semibold">{category}</span>
              </>
            )}
          </nav>

          {/* Heading with Brand Badge */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B24]/5 border border-[#173B24]/15 text-[#173B24] text-[11px] font-semibold tracking-wider uppercase mb-2">
                <Sparkles size={12} className="text-[#C29013]" />
                <span>Handcrafted Rajasthani Papad Catalogue</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#173B24]">
                Authentic Papad Collections
              </h1>
              <p className="text-xs sm:text-sm text-[#737D8C] mt-1.5 max-w-2xl">
                Explore our full range of 100% natural, sun-dried papads made with heirloom Bikaneri recipes and stone-ground spices.
              </p>
            </div>

            {/* Showing Products Count */}
            <div className="text-xs font-medium text-[#737D8C] shrink-0">
              Showing <span className="font-bold text-[#173B24]">{products.length}</span>{" "}
              {products.length === 1 ? "Variety" : "Varieties"}
            </div>
          </div>

          {/* Search, Category Filter Chips & Sort Controls */}
          <div className="mt-8 space-y-4">
            {/* Top Bar: Search Input & Sort Dropdown */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search by flavour, dal, or spice name..."
                  value={search}
                  onChange={handleSearchChange}
                  className="w-full pl-9 pr-4 py-2.5 bg-[#F8F1E2] border border-[#E7E0D2] rounded-xl text-xs sm:text-sm text-[#202820] placeholder-[#737D8C] focus:outline-hidden focus:border-[#173B24] focus:ring-1 focus:ring-[#173B24]"
                />
                <Search
                  size={16}
                  className="absolute left-3 top-3 text-[#737D8C] pointer-events-none"
                />
                {search && (
                  <button
                    onClick={() => handleSearchChange({ target: { value: "" } })}
                    className="absolute right-3 top-2.5 text-xs text-[#737D8C] hover:text-[#202820]"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <div className="relative shrink-0">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="appearance-none bg-[#F8F1E2] border border-[#E7E0D2] rounded-xl px-4 py-2.5 pr-8 text-xs sm:text-sm text-[#202820] font-medium focus:outline-hidden focus:border-[#173B24] cursor-pointer"
                  >
                    <option value="">Featured Sort</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                  <SlidersHorizontal
                    size={14}
                    className="absolute right-3 top-3.5 text-[#737D8C] pointer-events-none"
                  />
                </div>

                {/* Reset button if any filter applied */}
                {(search || (category && category !== "All Collections") || sort) && (
                  <button
                    onClick={handleResetFilters}
                    className="px-3 py-2.5 rounded-xl border border-[#E7E0D2] bg-[#F8F1E2] hover:bg-[#E7E0D2] text-[#737D8C] hover:text-[#173B24] text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                    title="Reset all filters"
                  >
                    <RotateCcw size={13} />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleSelectCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 shrink-0 ${
                      isSelected
                        ? "bg-[#173B24] text-[#F3C43D] shadow-xs"
                        : "bg-[#F8F1E2] text-[#202820] border border-[#E7E0D2] hover:border-[#173B24] hover:text-[#173B24]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          PRODUCT GRID SECTION
          - Responsive: 2 cols on mobile, 3 on tablet, 3-4 on desktop
          ========================================================================= */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-3 border-[#173B24] border-t-[#F3C43D] rounded-full animate-spin"></div>
            <p className="mt-4 font-serif text-base text-[#173B24]">
              Loading Sahu Ji Papad products...
            </p>
          </div>
        ) : products.length === 0 ? (
          /* Empty State */
          <div className="bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] p-10 sm:p-14 text-center max-w-lg mx-auto shadow-xs">
            <div className="w-16 h-16 rounded-full bg-[#F8F1E2] border border-[#E7E0D2] flex items-center justify-center mx-auto text-[#737D8C] mb-4">
              <PackageOpen size={30} />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#173B24]">
              No Products Found
            </h3>
            <p className="text-xs sm:text-sm text-[#737D8C] mt-2 leading-relaxed">
              We couldn't find any items matching your current search or category filter. Try clearing filters or searching another keyword.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 px-5 py-2.5 bg-[#173B24] text-[#F3C43D] hover:bg-[#112d1b] rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-2 shadow-xs"
            >
              <RotateCcw size={13} />
              <span>View All Products</span>
            </button>
          </div>
        ) : (
          /* Responsive Product Grid: 2 per row mobile, 3 tablet, 4 desktop */
          <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-6 md:grid-cols-3 xl:grid-cols-4 stagger-children">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;