import React from 'react';
import NFTCard from './NFTCard';
import UserAvatar from './UserAvatar';
import { TrendingUp, Star, Users, Zap } from 'lucide-react';

const Dashboard = () => {
  // Mock data for demonstration
  const recommendedNFTs = [
    {
      id: 1,
      name: "Cosmic Dreams #2847",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      price: "2.5 ETH",
      collection: "Cosmic Dreams",
      creator: "ArtistAlpha",
      chain: "Ethereum",
      reason: "Based on your AI art preferences"
    },
    {
      id: 2,
      name: "Digital Punk #1234",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
      price: "1.8 ETH",
      collection: "Digital Punks",
      creator: "PunkMaster",
      chain: "Base",
      reason: "Trending in your network"
    },
    {
      id: 3,
      name: "Abstract Vision #567",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
      price: "0.8 ETH",
      collection: "Abstract Visions",
      creator: "VisionaryX",
      chain: "Polygon",
      reason: "Similar to your recent purchases"
    }
  ];

  const stats = [
    { label: "Portfolio Value", value: "24.7 ETH", change: "+12.3%", icon: TrendingUp },
    { label: "NFTs Owned", value: "47", change: "+3", icon: Star },
    { label: "Following", value: "128", change: "+5", icon: Users },
    { label: "Reputation", value: "892", change: "+15", icon: Zap },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="glass-surface rounded-xl p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
              Welcome back! 👋
            </h1>
            <p className="text-text-secondary">
              Discover NFTs tailored to your taste and stay connected with your community.
            </p>
          </div>
          <div className="mt-4 lg:mt-0">
            <button className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Explore Recommendations
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-surface rounded-lg p-4 lg:p-6">
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-5 h-5 text-accent" />
                <span className="text-sm text-green-400">{stat.change}</span>
              </div>
              <p className="text-text-secondary text-sm">{stat.label}</p>
              <p className="text-text-primary text-xl lg:text-2xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Personalized Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl lg:text-2xl font-bold text-text-primary">
            Recommended For You
          </h2>
          <button className="text-accent hover:text-green-400 font-medium transition-colors">
            View All
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedNFTs.map((nft) => (
            <NFTCard key={nft.id} nft={nft} variant="withStats" />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors">
              <span className="text-text-primary font-medium">Create New NFT</span>
              <p className="text-text-secondary text-sm">Mint your digital art</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors">
              <span className="text-text-primary font-medium">Browse Collections</span>
              <p className="text-text-secondary text-sm">Discover trending collections</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors">
              <span className="text-text-primary font-medium">Join Community</span>
              <p className="text-text-secondary text-sm">Connect with other collectors</p>
            </button>
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <UserAvatar size="small" />
              <div className="flex-1 min-w-0">
                <p className="text-text-primary text-sm">
                  <span className="font-medium">ArtLover42</span> liked your NFT
                </p>
                <p className="text-text-secondary text-xs">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <UserAvatar size="small" />
              <div className="flex-1 min-w-0">
                <p className="text-text-primary text-sm">
                  <span className="font-medium">CryptoCollector</span> started following you
                </p>
                <p className="text-text-secondary text-xs">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <UserAvatar size="small" />
              <div className="flex-1 min-w-0">
                <p className="text-text-primary text-sm">
                  New NFT in <span className="font-medium">AI Art Collective</span>
                </p>
                <p className="text-text-secondary text-xs">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;