import React, { useState } from 'react';
import { Search, Filter, Star, Download, Heart, Tag } from 'lucide-react';

const MarketplaceView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'banking', label: 'Banking & Finance' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'components', label: 'UI Components' },
    { id: 'templates', label: 'Templates' },
    { id: '3d-assets', label: '3D Assets' }
  ];

  const marketplaceItems = [
    {
      id: 1,
      name: 'Banking Dashboard Template',
      description: 'Modern banking dashboard with cards, transactions, and analytics',
      category: 'banking',
      price: '$29',
      rating: 4.8,
      downloads: 1240,
      image: '/api/placeholder/300/200',
      tags: ['template', 'dashboard', 'banking'],
      featured: true
    },
    {
      id: 2,
      name: 'E-commerce Product Cards',
      description: 'Sleek product card components with hover effects',
      category: 'ecommerce',
      price: '$15',
      rating: 4.9,
      downloads: 2100,
      image: '/api/placeholder/300/200',
      tags: ['component', 'product', 'card']
    },
    {
      id: 3,
      name: 'Mobile Phone 3D Model',
      description: 'High-quality 3D phone model for AR previews',
      category: '3d-assets',
      price: '$12',
      rating: 4.7,
      downloads: 850,
      image: '/api/placeholder/300/200',
      tags: ['3d', 'phone', 'ar']
    },
    {
      id: 4,
      name: 'Payment Flow UI Kit',
      description: 'Complete payment flow with security features',
      category: 'banking',
      price: '$35',
      rating: 4.9,
      downloads: 1890,
      image: '/api/placeholder/300/200',
      tags: ['ui-kit', 'payment', 'security'],
      featured: true
    },
    {
      id: 5,
      name: 'Shopping Cart Components',
      description: 'Animated shopping cart with checkout flow',
      category: 'ecommerce',
      price: '$18',
      rating: 4.6,
      downloads: 1650,
      image: '/api/placeholder/300/200',
      tags: ['component', 'cart', 'checkout']
    },
    {
      id: 6,
      name: 'Button Component Library',
      description: 'Comprehensive button styles and states',
      category: 'components',
      price: 'Free',
      rating: 4.8,
      downloads: 3200,
      image: '/api/placeholder/300/200',
      tags: ['component', 'button', 'free']
    }
  ];

  const filteredItems = marketplaceItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const MarketplaceItem = ({ item }) => (
    <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden hover:bg-white/20 transition-all duration-200 group">
      <div className="relative aspect-video bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
        {item.featured && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            Featured
          </div>
        )}
        <div className="absolute top-3 right-3 p-2 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
          <Heart className="w-4 h-4 text-white" />
        </div>
        <div className="text-white/50 text-sm">Preview Image</div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-white text-sm line-clamp-1">{item.name}</h3>
          <div className="text-lg font-bold text-white ml-2">{item.price}</div>
        </div>
        
        <p className="text-white/70 text-xs mb-3 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-white/70 text-xs">{item.rating}</span>
            <span className="text-white/50 text-xs">({item.downloads})</span>
          </div>
          
          <div className="flex items-center space-x-1 text-white/50">
            <Download className="w-3 h-3" />
            <span className="text-xs">{item.downloads}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {item.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="bg-white/10 text-white/70 text-xs px-2 py-1 rounded">
              {tag}
            </span>
          ))}
          {item.tags.length > 2 && (
            <span className="text-white/50 text-xs">+{item.tags.length - 2}</span>
          )}
        </div>
        
        <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium py-2 rounded-lg hover:shadow-lg transition-all duration-200 text-sm">
          {item.price === 'Free' ? 'Download' : 'Purchase'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
            Design Marketplace
          </h1>
          <p className="text-white/70 text-lg">
            Discover premium design assets, templates, and 3D models for your projects
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
              <input
                type="text"
                placeholder="Search designs, components, templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Featured Items</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {marketplaceItems.filter(item => item.featured).map((item) => (
              <div key={item.id} className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden hover:bg-white/20 transition-all duration-200 group">
                <div className="lg:flex">
                  <div className="lg:w-1/2 aspect-video lg:aspect-auto bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center relative">
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      Featured
                    </div>
                    <div className="text-white/50">Preview Image</div>
                  </div>
                  <div className="lg:w-1/2 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bold text-white text-lg">{item.name}</h3>
                      <div className="text-2xl font-bold text-white">{item.price}</div>
                    </div>
                    <p className="text-white/70 mb-4">{item.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-white/70">{item.rating}</span>
                        <span className="text-white/50">({item.downloads} downloads)</span>
                      </div>
                    </div>
                    <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium py-3 rounded-lg hover:shadow-lg transition-all duration-200">
                      Purchase Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Items */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {selectedCategory === 'all' ? 'All Items' : categories.find(c => c.id === selectedCategory)?.label}
            </h2>
            <div className="flex items-center space-x-2 text-white/70">
              <Filter className="w-4 h-4" />
              <span className="text-sm">{filteredItems.length} items</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <MarketplaceItem key={item.id} item={item} />
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-white/50 text-lg mb-4">No items found</div>
              <p className="text-white/70">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketplaceView;