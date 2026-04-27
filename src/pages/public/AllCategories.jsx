import { Link } from 'react-router-dom';

export default function AllCategories() {
  // Mock Data for All Categories Directory
  const categoryDirectory = [
    {
      id: 1,
      title: "Grocery & Staples",
      icon: "🛒",
      img: "https://placehold.co/400x150/ecfdf5/047857?text=Grocery",
      subcategories: ["Rice & Grains", "Cooking Oil", "Spices", "Snacks & Biscuits", "Fresh Fruits", "Meat & Fish"]
    },
    {
      id: 2,
      title: "Electronics & Gadgets",
      icon: "📱",
      img: "https://placehold.co/400x150/eff6ff/1d4ed8?text=Electronics",
      subcategories: ["Smartphones", "Laptops & Computers", "Audio & Headphones", "Smart Watches", "Cameras", "Accessories"]
    },
    {
      id: 3,
      title: "Men's Fashion",
      icon: "👔",
      img: "https://placehold.co/400x150/f8fafc/334155?text=Men+Fashion",
      subcategories: ["T-Shirts & Polos", "Shirts", "Jeans & Pants", "Traditional Wear", "Shoes & Sneakers", "Watches & Belts"]
    },
    {
      id: 4,
      title: "Women's Fashion",
      icon: "👗",
      img: "https://placehold.co/400x150/fdf4ff/86198f?text=Women+Fashion",
      subcategories: ["Sarees", "Salwar Kameez", "Western Wear", "Jewellery", "Bags & Purses", "Footwear"]
    },
    {
      id: 5,
      title: "Home & Living",
      icon: "🛋️",
      img: "https://placehold.co/400x150/fffbeb/b45309?text=Home+Living",
      subcategories: ["Furniture", "Bedding & Bath", "Home Decor", "Lighting", "Storage & Organisation"]
    },
    {
      id: 6,
      title: "Health & Beauty",
      icon: "💄",
      img: "https://placehold.co/400x150/fef2f2/b91c1c?text=Health+Beauty",
      subcategories: ["Skincare", "Haircare", "Makeup", "Fragrances", "Men's Grooming", "Vitamins & Supplements"]
    },
    {
      id: 7,
      title: "Industrial & B2B",
      icon: "🏗️",
      img: "https://placehold.co/400x150/f3f4f6/374151?text=Industrial+B2B",
      subcategories: ["Raw Materials", "Machinery & Tools", "Packaging Supplies", "Safety Equipment", "Office Supplies"]
    },
    {
      id: 8,
      title: "Sports & Outdoor",
      icon: "⚽",
      img: "https://placehold.co/400x150/ecfccb/3f6212?text=Sports",
      subcategories: ["Fitness Equipment", "Team Sports", "Cycling", "Camping & Hiking", "Sportswear"]
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-16 pt-6 md:pt-10">
      
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Page Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">All Categories</h1>
          <p className="text-sm md:text-base text-gray-500">
            Explore thousands of products across {categoryDirectory.length} major categories
          </p>
        </div>

        {/* Top Ad Banner */}
        <div className="relative w-full h-24 md:h-32 rounded-xl overflow-hidden shadow-sm mb-10 border border-gray-200">
          <img 
            src="https://placehold.co/1200x200/fff7ed/ea580c?text=Discover+New+Arrivals+&+Wholesale+Deals+Every+Day" 
            alt="Categories Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 bg-white/80 backdrop-blur text-gray-600 text-[9px] md:text-xs px-2 py-0.5 rounded shadow-sm border border-gray-200">
            Sponsored
          </div>
        </div>

        {/* Category Grid Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {categoryDirectory.map((category) => (
            <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group flex flex-col">
              
              {/* Category Cover Image */}
              <div className="h-24 md:h-32 overflow-hidden relative">
                <img 
                  src={category.img} 
                  alt={category.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition"></div>
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <span className="text-2xl md:text-3xl drop-shadow-md">{category.icon}</span>
                  <h2 className="text-white font-bold text-base md:text-lg drop-shadow-md">{category.title}</h2>
                </div>
              </div>

              {/* Subcategories List */}
              <div className="p-4 md:p-6 flex-grow flex flex-col">
                <ul className="space-y-2.5 mb-4">
                  {category.subcategories.map((sub, idx) => (
                    <li key={idx}>
                      <Link 
                        to={`/subcategory/${idx}`} 
                        className="text-xs md:text-sm text-gray-600 hover:text-[#ff5722] hover:underline flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        {sub}
                      </Link>
                    </li>
                  ))}
                </ul>
                
                {/* View All Button */}
                <div className="mt-auto pt-4 border-t border-gray-50">
                  <Link 
                    to={`/category/${category.id}`} 
                    className="text-[#ff5722] text-xs md:text-sm font-semibold hover:text-[#e64a19] flex items-center gap-1"
                  >
                    View Full Category <span>→</span>
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}