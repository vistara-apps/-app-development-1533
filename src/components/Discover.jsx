import React, { useState } from 'react';
import NFTCard from './NFTCard';
import FilterDropdown from './FilterDropdown';
import TagPill from './TagPill';
import { Filter, Grid, List } from 'lucide-react';

const Discover = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: 'all',
    chain: 'all',
    category: 'all'
  });

  // Mock NFT data
  const nfts = [
    {
      id: 1,
      name: "Ethereal Landscapes #001",
      image: "https://images.unsplash.com/photo-1558470598-a5dda9640f68?w=400&h=400&fit=crop",
      price: "3.2 ETH",
      collection: "Ethereal Landscapes",
      creator: "NatureCrypto",
      chain: "Ethereum"
    },
    {
      id: 2,
      name: "Neon City #2847",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop",
      price: "1.5 ETH",
      collection: "Neon Cities",
      creator: "CyberArtist",
      chain: "Base"
    },
    {
      id: 3,
      name: "Abstract Mind #567",
      image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=400&h=400&fit=crop",
      price: "0.8 ETH",
      collection: "Abstract Minds",
      creator: "ThoughtfulAI",
      chain: "Polygon"
    },
    {
      id: 4,
      name: "Digital Portrait #123",
      image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=400&fit=crop",
      price: "2.1 ETH",
      collection: "Digital Portraits",
      creator: "PortraitMaster",
      chain: "Ethereum"
    },
    {
      id: 5,
      name: "Cosmic Dreams #999",
      image: "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&h=400&fit=crop",
      price: "4.7 ETH",
      collection: "Cosmic Dreams",
      creator: "SpaceArtist",
      chain: "Base"
    },
    {
      id: 6,
      name: "Glitch Art #456",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
      price: "1.2 ETH",
      collection: "Glitch Collection",
      creator: "GlitchMaster",
      chain: "Polygon"
    }
  ];

  const categories = ['AI Art', 'Photography', 'Digital Art', 'Collectibles', 'Music', 'Virtual Worlds'];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
            Discover NFTs
          </h1>
          <p className="text-text-secondary">
            Explore thousands of unique digital assets from creators worldwide.
          </p>
        </div>
        
        {/* View Controls */}
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Category Tags */}
      <div className="flex flex-wrap gap-2 lg:gap-3">
        {categories.map((category) => (
          <TagPill key={category} label={category} />
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between bg-surface rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-4">
          <FilterDropdown
            label="Price Range"
            options={[
              { value: 'all', label: 'All Prices' },
              { value: 'under-1', label: 'Under 1 ETH' },
              { value: '1-5', label: '1-5 ETH' },
              { value: 'over-5', label: 'Over 5 ETH' }
            ]}
            value={selectedFilters.priceRange}
            onChange={(value) => setSelectedFilters({...selectedFilters, priceRange: value})}
          />
          
          <FilterDropdown
            label="Chain"
            options={[
              { value: 'all', label: 'All Chains' },
              { value: 'ethereum', label: 'Ethereum' },
              { value: 'base', label: 'Base' },
              { value: 'polygon', label: 'Polygon' }
            ]}
            value={selectedFilters.chain}
            onChange={(value) => setSelectedFilters({...selectedFilters, chain: value})}
          />
          
          <FilterDropdown
            label="Category"
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'art', label: 'Digital Art' },
              { value: 'photography', label: 'Photography' },
              { value: 'collectibles', label: 'Collectibles' }
            ]}
            value={selectedFilters.category}
            onChange={(value) => setSelectedFilters({...selectedFilters, category: value})}
          />
        </div>
        
        <div className="flex items-center mt-4 lg:mt-0">
          <span className="text-text-secondary text-sm">
            {nfts.length} items
          </span>
        </div>
      </div>

      {/* NFT Grid */}
      <div className={
        viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          : "space-y-4"
      }>
        {nfts.map((nft) => (
          <NFTCard 
            key={nft.id} 
            nft={nft} 
            variant={viewMode === 'list' ? 'compact' : 'default'} 
          />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-8">
        <button className="bg-surface hover:bg-gray-700 text-text-primary px-8 py-3 rounded-lg font-medium transition-colors">
          Load More NFTs
        </button>
      </div>
    </div>
  );
};

export default Discover;