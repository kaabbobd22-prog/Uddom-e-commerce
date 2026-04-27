import { Link } from 'react-router-dom';

export default function Home() {
  // Mock Data for UI
  const categories = [
    { id: 1, name: 'Grocery', icon: '🛒' },
    { id: 2, name: 'Fashion', icon: '👕' },
    { id: 3, name: 'Electronics', icon: '📱' },
    { id: 4, name: 'Home & Living', icon: '🛋️' },
    { id: 5, name: 'Health', icon: '💊' },
    { id: 6, name: 'Sports', icon: '⚽' },
    { id: 7, name: 'Hardware', icon: '🔧' },
    { id: 8, name: 'Wholesale', icon: '📦' },
  ];

  // Added more products to fit the 3-column mobile grid beautifully (total 6 items)
  const trendingProducts = [
    { id: 1, name: 'Premium Wireless Headphones', price: 2500, wholesale: 2200, img: 'https://placehold.co/300x300/f8fafc/0f172a?text=Audio' },
    { id: 2, name: 'Organic Raw Honey (1kg)', price: 800, wholesale: 650, img: 'https://placehold.co/300x300/fffbeb/b45309?text=Honey' },
    { id: 3, name: 'Men\'s Casual Cotton T-Shirt', price: 350, wholesale: 250, img: 'https://placehold.co/300x300/f1f5f9/334155?text=Apparel' },
    { id: 4, name: 'Smart LED TV 43" 4K UHD', price: 28000, wholesale: 25000, img: 'https://placehold.co/300x300/000000/ffffff?text=Smart+TV' },
    { id: 5, name: 'Running Sneakers for Men', price: 1500, wholesale: 1200, img: 'https://placehold.co/300x300/eff6ff/1d4ed8?text=Sneakers' },
    { id: 6, name: 'Bluetooth Smartwatch Pro', price: 1200, wholesale: 950, img: 'https://placehold.co/300x300/fdf4ff/a21caf?text=Watch' },
  ];

  return (
    <div className="bg-gray-50 pb-10">
      
      {/* 1. Hero Banner Section */}
      <section className="container mx-auto px-4 py-4">
        <div className="relative w-full h-40 md:h-72 lg:h-96 rounded-xl overflow-hidden shadow-sm group">
          <img 
            src="https://placehold.co/1200x400/1e293b/ffffff?text=Huge+B2B+&+B2C+Mega+Sale\nUp+to+50%+Off" 
            alt="Hero Banner" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Top Right Sponsored Badge */}
          <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-black/60 backdrop-blur-sm text-white text-[9px] md:text-xs font-medium px-2 py-1 rounded">
            Sponsored
          </div>
        </div>
      </section>

      {/* 2. Categories (Horizontal scrollable on mobile) */}
      <section className="container mx-auto px-4 py-4">
        <h2 className="text-sm md:text-xl font-bold mb-3 text-gray-800">Explore Categories</h2>
        <div className="flex overflow-x-auto gap-2 md:gap-4 pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <Link 
              to={`/category/${cat.id}`} 
              key={cat.id} 
              className="flex flex-col items-center min-w-[64px] md:min-w-[120px] p-2 md:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition border border-gray-100 shrink-0"
            >
              <span className="text-xl md:text-4xl mb-1 md:mb-2">{cat.icon}</span>
              <span className="text-[9px] md:text-sm font-medium text-gray-700 text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Mid-page Realistic Banner */}
      <section className="container mx-auto px-4 py-4">
        <div className="relative w-full h-20 md:h-32 rounded-lg overflow-hidden shadow-sm">
          <img 
            src="https://placehold.co/1200x200/ffedd5/ea580c?text=Flash+Sale!+Buy+Bulk+&+Save+More" 
            alt="Promo Banner" 
            className="w-full h-full object-cover"
          />
          {/* Sponsored Tag */}
          <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur text-gray-600 text-[8px] md:text-xs px-1.5 py-0.5 rounded shadow-sm border border-gray-200">
            Sponsored
          </div>
        </div>
      </section>

      {/* 4. Trending Products (Mobile: 3 columns, Desktop: 5/6 columns) */}
      <section className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-sm md:text-xl font-bold text-gray-800">Trending Now</h2>
          <Link to="/search" className="text-[#ff5722] text-[10px] md:text-sm font-semibold hover:underline">View All</Link>
        </div>
        
        {/* Changed grid-cols-2 to grid-cols-3 for mobile, keeping gap small */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-4">
          {trendingProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition border border-gray-100 flex flex-col">
              
              {/* Product Image */}
              <div className="relative aspect-square bg-gray-100">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                <span className="absolute top-1 left-1 md:top-2 md:left-2 bg-red-500 text-white text-[8px] md:text-xs font-bold px-1.5 py-0.5 rounded shadow-sm">
                  Hot
                </span>
              </div>
              
              {/* Product Info (Compact for mobile 3-col layout) */}
              <div className="p-1.5 md:p-3 flex flex-col flex-grow">
                <h3 className="text-[9px] md:text-sm font-medium text-gray-800 line-clamp-2 mb-1 leading-tight">{product.name}</h3>
                
                <div className="mt-auto pt-1">
                  <p className="text-[#ff5722] font-bold text-xs md:text-lg">৳{product.price}</p>
                  
                  {/* Wholesale Tier Info */}
                  <div className="bg-orange-50 border border-orange-100 rounded p-1 mt-1 md:mt-2">
                    <p className="text-gray-600 text-[7px] md:text-xs flex flex-col md:flex-row md:justify-between leading-tight">
                      <span>Wholesale: <strong className="text-gray-800">৳{product.wholesale}</strong></span>
                      <span className="text-gray-400 mt-0.5 md:mt-0">Min: 10</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}