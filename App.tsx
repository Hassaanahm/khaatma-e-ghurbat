
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StylistChat } from './components/StylistChat';
import { PRODUCTS } from './constants';
import { AppRoute, Product } from './types';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>(AppRoute.Home);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const navigate = (route: string) => {
    setCurrentRoute(route);
    window.scrollTo(0, 0);
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentRoute(AppRoute.Product);
    window.scrollTo(0, 0);
  };

  const renderHome = () => (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1573408302185-91275f921990?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Handmade Jewelry Hero"
          />
        </div>
        <div className="relative text-center text-white px-4 max-w-4xl flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-[#3a5a2d] flex items-center justify-center mb-8 shadow-2xl border-4 border-white/20">
            <img 
              src="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/house/materialsymbolsoutlined_24px.svg" 
              className="w-12 h-12 invert brightness-200" 
              alt="Logo Icon Large"
            />
          </div>
          <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
            Curating the Soul of <span className="italic text-[#3a5a2d]">Artisanal</span> Elegance
          </h1>
          <p className="text-lg md:text-xl font-light mb-10 tracking-wide text-stone-200">
            Khaatma-e-Ghurbat: Empowering artisans, finishing poverty through the beauty of craft.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigate(AppRoute.Catalog)}
              className="px-10 py-4 bg-[#3a5a2d] hover:bg-[#2e4723] text-white rounded-full text-sm font-semibold uppercase tracking-widest transition-all shadow-lg"
            >
              Discover the Collection
            </button>
            <button 
              onClick={() => navigate(AppRoute.Stylist)}
              className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md rounded-full text-sm font-semibold uppercase tracking-widest transition-all"
            >
              Ask Our AI Stylist
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4 border-l-4 border-[#3a5a2d] pl-6">
          <div>
            <span className="text-[#3a5a2d] font-bold tracking-[0.3em] uppercase text-[10px]">Curated Selection</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">Treasured Pieces</h2>
          </div>
          <button 
            onClick={() => navigate(AppRoute.Catalog)}
            className="text-stone-500 hover:text-[#3a5a2d] underline underline-offset-8 transition-colors text-sm uppercase tracking-widest font-semibold"
          >
            View all collections
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {PRODUCTS.slice(0, 3).map(product => (
            <div 
              key={product.id} 
              className="group cursor-pointer"
              onClick={() => openProduct(product)}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-3xl mb-6 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a5a2d]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-white text-xs font-bold uppercase tracking-widest border border-white/40 px-4 py-2 rounded-full backdrop-blur-sm">View Detail</span>
                </div>
              </div>
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-xl font-bold text-stone-800">{product.name}</h3>
                  <p className="text-stone-500 text-sm mt-1">{product.material}</p>
                </div>
                <span className="text-lg font-medium text-[#3a5a2d]">${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Snapshot */}
      <section className="bg-stone-900 py-24 relative overflow-hidden">
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-[#3a5a2d]/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="w-16 h-16 rounded-full bg-[#3a5a2d] flex items-center justify-center">
              <img 
                src="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/house/materialsymbolsoutlined_24px.svg" 
                className="w-8 h-8 invert brightness-200" 
                alt="Logo Small"
              />
            </div>
            <h2 className="text-4xl md:text-6xl text-white font-bold leading-tight">
              Our Vision: <span className="text-[#3a5a2d]">Finishing Poverty</span> through Craft
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed">
              In Urdu, "Khaatma-e-Ghurbat" translates to "The End of Poverty." We believe every artisan's work carries the dignity of their history. By providing a global stage, we turn craftsmanship into sustainable livelihoods.
              <br/><br/>
              When you wear our jewelry, you aren't just wearing an accessory; you're wearing a commitment to human dignity and timeless craft.
            </p>
            <button 
              onClick={() => navigate(AppRoute.About)}
              className="px-8 py-3 border border-[#3a5a2d] text-[#3a5a2d] font-bold rounded-full hover:bg-[#3a5a2d] hover:text-white transition-all uppercase text-xs tracking-widest"
            >
              Learn about our impact
            </button>
          </div>
          <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-stone-800">
            <img 
              src="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=1200" 
              alt="Artisan at work"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>
      </section>
    </div>
  );

  const renderCatalog = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 animate-in slide-in-from-bottom-4 duration-700">
      <div className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-5xl font-bold mb-4">The Catalog</h2>
          <p className="text-stone-500">Thoughtfully crafted pieces for every chapter of your journey.</p>
        </div>
        <div className="flex gap-2">
           {['Necklace', 'Ring', 'Bracelet', 'Earrings'].map(cat => (
             <button key={cat} className="px-4 py-2 border border-stone-200 rounded-full text-xs uppercase tracking-widest hover:border-[#3a5a2d] hover:text-[#3a5a2d] transition-all">
               {cat}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {PRODUCTS.map(product => (
          <div 
            key={product.id} 
            className="group cursor-pointer"
            onClick={() => openProduct(product)}
          >
            <div className="aspect-square overflow-hidden rounded-2xl mb-6 bg-stone-100 relative shadow-sm group-hover:shadow-md transition-shadow">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#3a5a2d] text-white px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold">
                {product.category}
              </div>
            </div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-[#3a5a2d] transition-colors">{product.name}</h3>
            <p className="text-stone-500 text-sm">{product.material}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[#3a5a2d] font-bold text-lg">${product.price}</span>
              <button className="bg-stone-100 p-2 rounded-full text-stone-400 group-hover:bg-[#3a5a2d] group-hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProductDetail = () => {
    if (!selectedProduct) return renderCatalog();
    return (
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 animate-in fade-in duration-500">
        <button 
          onClick={() => navigate(AppRoute.Catalog)}
          className="flex items-center text-stone-500 hover:text-[#3a5a2d] mb-12 group transition-colors uppercase text-xs tracking-widest font-bold"
        >
          <svg className="mr-2 group-hover:-translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Back to catalog
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-stone-100 shadow-xl border border-stone-100">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-stone-100 border border-stone-50">
                  <img src={`https://picsum.photos/seed/${selectedProduct.id}${i}/400/400`} alt={`Detail ${i}`} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer" />
                </div>
              ))}
            </div>
          </div>

          <div className="sticky top-32 space-y-10">
            <div>
              <span className="text-[#3a5a2d] uppercase tracking-[0.4em] text-[10px] font-black">{selectedProduct.category}</span>
              <h2 className="text-5xl font-bold mt-2 text-stone-900 leading-tight">{selectedProduct.name}</h2>
              <div className="flex items-center mt-6 space-x-3">
                <span className="text-4xl font-light text-[#3a5a2d]">${selectedProduct.price}</span>
                <span className="bg-stone-100 text-stone-500 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">In Stock</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-black text-stone-800 uppercase text-[10px] tracking-widest flex items-center">
                <span className="w-6 h-[1px] bg-[#3a5a2d] mr-3"></span>
                Description
              </h3>
              <p className="text-stone-600 leading-relaxed text-xl italic font-serif">
                "{selectedProduct.description}"
              </p>
            </div>

            <div className="p-8 bg-[#3a5a2d]/5 border border-[#3a5a2d]/10 rounded-3xl space-y-5">
              <div className="flex justify-between items-center text-sm border-b border-stone-200/50 pb-3">
                <span className="text-stone-500 uppercase tracking-widest text-[10px] font-bold">Craftsmanship</span>
                <span className="font-semibold text-stone-900">{selectedProduct.material}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-stone-500 uppercase tracking-widest text-[10px] font-bold">Ethical Commitment</span>
                <span className="font-semibold text-[#3a5a2d]">Direct Artisan Fair Pay</span>
              </div>
            </div>

            <div className="flex flex-col space-y-4 pt-4">
              <button className="w-full py-6 bg-stone-900 hover:bg-[#3a5a2d] text-white rounded-full font-bold uppercase tracking-[0.2em] shadow-xl transition-all active:scale-95 text-xs">
                Add to Cart
              </button>
              <button className="w-full py-6 border border-stone-200 hover:border-[#3a5a2d] hover:text-[#3a5a2d] rounded-full font-bold uppercase tracking-[0.2em] transition-all text-xs">
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAbout = () => (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 animate-in fade-in duration-700">
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="w-20 h-20 rounded-full bg-[#3a5a2d] flex items-center justify-center mb-8 shadow-lg">
          <img 
            src="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/house/materialsymbolsoutlined_24px.svg" 
            className="w-10 h-10 invert brightness-200" 
            alt="About Icon"
          />
        </div>
        <h2 className="text-6xl font-bold mb-4">The Promise of <span className="italic text-[#3a5a2d]">Khaatma</span>.</h2>
        <p className="text-stone-400 uppercase tracking-[0.3em] text-[10px] font-bold">Ending cycle of poverty through artistry</p>
      </div>
      
      <div className="aspect-video rounded-[50px] overflow-hidden mb-16 shadow-2xl border-4 border-white">
        <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=1200" alt="Workplace" className="w-full h-full object-cover" />
      </div>

      <div className="space-y-12 text-2xl leading-relaxed text-stone-700 font-light font-serif">
        <p>
          At <strong className="text-[#3a5a2d] font-bold">khaatma-e-Ghurbat</strong>, we see jewelry as more than decoration. We see it as a vehicle for systemic change. The name is our manifesto: we strive for the end of economic hardship in the communities that inspire us.
        </p>
        <div className="relative p-16 bg-[#3a5a2d] rounded-[60px] shadow-2xl overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <img src="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/house/materialsymbolsoutlined_24px.svg" className="w-48 h-48 invert" alt="BG Logo" />
          </div>
          <div className="relative italic text-white text-3xl text-center leading-relaxed">
            "We do not just sell jewelry; we sell hope, we sell heritage, and we sell a future where artistry is the ultimate empowerment."
          </div>
        </div>
        <p>
          By bridging the gap between local master craftspeople and the global market, we ensure that every ounce of gold and every polished stone represents a fair wage and a thriving community.
        </p>
      </div>
    </div>
  );

  const renderStylist = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 flex flex-col items-center">
      <div className="text-center mb-12 space-y-4 max-w-2xl flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-[#3a5a2d]/10 flex items-center justify-center mb-4">
           <svg className="text-[#3a5a2d]" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M21 17v4"/><path d="M19 19h4"/></svg>
        </div>
        <h2 className="text-5xl font-bold">Your Personal Stylist</h2>
        <p className="text-stone-500">Curated advice powered by Gemini AI. Discover pieces that speak to your story and your style.</p>
      </div>
      <StylistChat />
    </div>
  );

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.Catalog: return renderCatalog();
      case AppRoute.Product: return renderProductDetail();
      case AppRoute.About: return renderAbout();
      case AppRoute.Stylist: return renderStylist();
      case AppRoute.Home:
      default: return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar onNavigate={navigate} />
      
      <main>
        {renderContent()}
      </main>

      <footer className="bg-stone-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1 flex flex-col space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-[#3a5a2d] flex items-center justify-center shrink-0">
                <img 
                  src="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/house/materialsymbolsoutlined_24px.svg" 
                  className="w-10 h-10 invert brightness-200" 
                  alt="Footer Logo"
                />
              </div>
              <h3 className="text-2xl font-black tracking-tighter">KHAATMA-E-GHURBAT</h3>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
              Handcrafting elegance that empowers. We source directly from artisans to create a sustainable future through the beauty of traditional jewelry.
            </p>
            <div className="flex space-x-6">
               <a href="#" className="text-stone-500 hover:text-white transition-colors">Instagram</a>
               <a href="#" className="text-stone-500 hover:text-white transition-colors">Pinterest</a>
               <a href="#" className="text-stone-500 hover:text-white transition-colors">Vogue</a>
            </div>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-8 text-[#3a5a2d]">Shop Collections</h4>
            <ul className="space-y-4 text-sm text-stone-400">
              <li><button onClick={() => navigate(AppRoute.Catalog)} className="hover:text-white transition-colors">Heritage Necklaces</button></li>
              <li><button onClick={() => navigate(AppRoute.Catalog)} className="hover:text-white transition-colors">Artisan Rings</button></li>
              <li><button onClick={() => navigate(AppRoute.Catalog)} className="hover:text-white transition-colors">Nomad Bracelets</button></li>
              <li><button onClick={() => navigate(AppRoute.Catalog)} className="hover:text-white transition-colors">The Emerald Drop</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-8 text-[#3a5a2d]">The Mission</h4>
            <ul className="space-y-4 text-sm text-stone-400">
              <li><button onClick={() => navigate(AppRoute.About)} className="hover:text-white transition-colors">Our Impact Report</button></li>
              <li><a href="#" className="hover:text-white transition-colors">Artisan Spotlight</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ethical Sourcing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Workshop Locations</a></li>
            </ul>
          </div>
          <div className="flex flex-col space-y-8">
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-8 text-[#3a5a2d]">Join the Circle</h4>
              <p className="text-stone-400 text-xs mb-6">Receive stories from the workshops and early access to drops.</p>
              <div className="flex bg-white/5 rounded-full p-1 border border-white/10 focus-within:border-[#3a5a2d] transition-all">
                <input type="email" placeholder="Your email" className="bg-transparent border-none px-4 py-2 text-sm w-full outline-none text-white" />
                <button className="bg-[#3a5a2d] text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#2e4723] transition-colors shadow-lg">Join</button>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-stone-500 text-[9px] uppercase tracking-[0.4em]">© 2024 khaatma-e-Ghurbat Artisans. All rights reserved.</p>
          <div className="flex space-x-10 text-[9px] uppercase tracking-widest font-bold text-stone-500">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Craft</a>
             <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
