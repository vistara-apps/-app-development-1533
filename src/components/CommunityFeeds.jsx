import React, { useState } from 'react';
import NFTCard from './NFTCard';
import UserAvatar from './UserAvatar';
import { Users, Star, TrendingUp, Filter, Plus } from 'lucide-react';

const CommunityFeeds = () => {
  const [activeTab, setActiveTab] = useState('trending');

  const communityFeeds = [
    {
      id: 1,
      name: "Emerging AI Art",
      description: "Discover the latest AI-generated artworks",
      curator: "AIArtExpert",
      followers: 1234,
      itemCount: 89,
      coverImage: "https://images.unsplash.com/photo-1558470598-a5dda9640f68?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Base Ecosystem Gems",
      description: "Hidden gems from the Base blockchain",
      curator: "BaseBuilder",
      followers: 856,
      itemCount: 156,
      coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Community Favorites",
      description: "PFP projects loved by the community",
      curator: "PFPCollector",
      followers: 2103,
      itemCount: 234,
      coverImage: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=300&h=200&fit=crop"
    }
  ];

  const featuredNFTs = [
    {
      id: 1,
      name: "Neural Network #001",
      image: "https://images.unsplash.com/photo-1558470598-a5dda9640f68?w=400&h=400&fit=crop",
      price: "2.8 ETH",
      collection: "Neural Networks",
      creator: "AIArtist",
      chain: "Ethereum",
      votes: 127
    },
    {
      id: 2,
      name: "Quantum Portrait #42",
      image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=400&fit=crop",
      price: "1.6 ETH",
      collection: "Quantum Portraits",
      creator: "QuantumArt",
      chain: "Base",
      votes: 89
    },
    {
      id: 3,
      name: "Digital Consciousness #99",
      image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=400&h=400&fit=crop",
      price: "3.2 ETH",
      collection: "Digital Consciousness",
      creator: "MindMeld",
      chain: "Ethereum",
      votes: 156
    }
  ];

  const tabs = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'curated', label: 'Curated Feeds', icon: Star },
    { id: 'following', label: 'Following', icon: Users }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
            Community Feeds
          </h1>
          <p className="text-text-secondary">
            Discover NFTs through curated feeds and community recommendations.
          </p>
        </div>
        
        <button className="mt-4 lg:mt-0 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create Feed</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-1 bg-surface rounded-lg p-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-colors ${
                activeView === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'trending' && (
        <div className="space-y-8">
          {/* Trending Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Trending This Week</h2>
              <button className="text-accent hover:text-green-400 font-medium">View All</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredNFTs.map((nft) => (
                <div key={nft.id} className="relative">
                  <NFTCard nft={nft} />
                  <div className="absolute top-3 left-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-medium">
                    {nft.votes} votes
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Highlights */}
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-6">Community Highlights</h2>
            
            <div className="bg-surface rounded-lg p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <UserAvatar size="medium" />
                  <div>
                    <p className="text-text-primary font-medium">CryptoArtLover</p>
                    <p className="text-text-secondary text-sm">Shared "Neural Network #001" to AI Art Feed</p>
                  </div>
                  <span className="text-text-secondary text-xs ml-auto">2h ago</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <UserAvatar size="medium" />
                  <div>
                    <p className="text-text-primary font-medium">NFTCollector99</p>
                    <p className="text-text-secondary text-sm">Started following "Base Ecosystem Gems"</p>
                  </div>
                  <span className="text-text-secondary text-xs ml-auto">4h ago</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <UserAvatar size="medium" />
                  <div>
                    <p className="text-text-primary font-medium">DigitalCreator</p>
                    <p className="text-text-secondary text-sm">Added 5 new items to "Emerging AI Art"</p>
                  </div>
                  <span className="text-text-secondary text-xs ml-auto">6h ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'curated' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Curated Feeds</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-800 rounded-lg">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityFeeds.map((feed) => (
              <div key={feed.id} className="bg-surface rounded-lg overflow-hidden hover:shadow-modal transition-shadow">
                <img
                  src={feed.coverImage}
                  alt={feed.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{feed.name}</h3>
                  <p className="text-text-secondary text-sm mb-4">{feed.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <UserAvatar size="small" />
                      <span className="text-text-secondary">by {feed.curator}</span>
                    </div>
                    <span className="text-text-secondary">{feed.itemCount} items</span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-text-secondary text-sm">{feed.followers} followers</span>
                    <button className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Follow
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'following' && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">No feeds yet</h3>
          <p className="text-text-secondary mb-6">
            Follow some curated feeds to see content from creators you trust.
          </p>
          <button
            onClick={() => setActiveTab('curated')}
            className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Browse Curated Feeds
          </button>
        </div>
      )}
    </div>
  );
};

export default CommunityFeeds;