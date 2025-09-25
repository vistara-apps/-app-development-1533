import React, { useState } from 'react';
import NFTCard from './NFTCard';
import UserAvatar from './UserAvatar';
import { Settings, Edit, Share, ExternalLink, Copy } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('owned');

  const userNFTs = [
    {
      id: 1,
      name: "My Digital Art #001",
      image: "https://images.unsplash.com/photo-1558470598-a5dda9640f68?w=400&h=400&fit=crop",
      price: "2.5 ETH",
      collection: "My Collection",
      creator: "You",
      chain: "Ethereum"
    },
    {
      id: 2,
      name: "Cosmic Journey #42",
      image: "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&h=400&fit=crop",
      price: "1.8 ETH",
      collection: "Cosmic Journeys",
      creator: "SpaceArtist",
      chain: "Base"
    }
  ];

  const createdNFTs = [
    {
      id: 1,
      name: "Original Creation #1",
      image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=400&h=400&fit=crop",
      price: "3.2 ETH",
      collection: "My Originals",
      creator: "You",
      chain: "Ethereum"
    }
  ];

  const stats = [
    { label: "NFTs Owned", value: "47" },
    { label: "NFTs Created", value: "12" },
    { label: "Collections", value: "5" },
    { label: "Followers", value: "1.2K" }
  ];

  const tabs = [
    { id: 'owned', label: 'Owned' },
    { id: 'created', label: 'Created' },
    { id: 'collections', label: 'Collections' },
    { id: 'activity', label: 'Activity' }
  ];

  const copyAddress = () => {
    navigator.clipboard.writeText('0x1234...5678');
    alert('Address copied to clipboard!');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-surface rounded-xl overflow-hidden">
        {/* Cover Image */}
        <div className="h-48 lg:h-64 bg-gradient-to-r from-primary to-accent"></div>
        
        {/* Profile Info */}
        <div className="px-6 lg:px-8 pb-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between -mt-16 lg:-mt-20">
            <div className="flex flex-col lg:flex-row lg:items-end lg:space-x-6">
              {/* Avatar */}
              <div className="relative">
                <UserAvatar size="large" />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              
              {/* User Info */}
              <div className="mt-4 lg:mt-0 lg:mb-2">
                <div className="flex items-center space-x-2 mb-2">
                  <h1 className="text-2xl lg:text-3xl font-bold text-text-primary">CryptoArtist</h1>
                  <button className="p-1 text-text-secondary hover:text-text-primary">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-text-secondary font-mono text-sm">0x1234...5678</span>
                  <button 
                    onClick={copyAddress}
                    className="p-1 text-text-secondary hover:text-text-primary"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                
                <p className="text-text-secondary max-w-md">
                  Digital artist exploring the intersection of AI and creativity. 
                  Creating unique NFTs that challenge perception and inspire wonder.
                </p>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-3 mt-6 lg:mt-0">
              <button className="p-3 bg-bg text-text-secondary hover:text-text-primary hover:bg-gray-700 rounded-lg transition-colors">
                <Share className="w-5 h-5" />
              </button>
              <button className="p-3 bg-bg text-text-secondary hover:text-text-primary hover:bg-gray-700 rounded-lg transition-colors">
                <ExternalLink className="w-5 h-5" />
              </button>
              <button className="p-3 bg-bg text-text-secondary hover:text-text-primary hover:bg-gray-700 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg p-4 lg:p-6 text-center">
            <p className="text-2xl lg:text-3xl font-bold text-text-primary mb-1">{stat.value}</p>
            <p className="text-text-secondary text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Content Tabs */}
      <div>
        <div className="flex items-center space-x-1 bg-surface rounded-lg p-1 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'owned' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Owned NFTs ({userNFTs.length})</h2>
              <div className="flex items-center space-x-3">
                <select className="bg-bg border border-gray-700 text-text-primary rounded-lg px-3 py-2 text-sm">
                  <option>Recently Added</option>
                  <option>Price: High to Low</option>
                  <option>Price: Low to High</option>
                  <option>Alphabetical</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {userNFTs.map((nft) => (
                <NFTCard key={nft.id} nft={nft} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'created' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Created NFTs ({createdNFTs.length})</h2>
              <button className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Create New
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {createdNFTs.map((nft) => (
                <NFTCard key={nft.id} nft={nft} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'collections' && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-text-primary mb-2">No collections yet</h3>
            <p className="text-text-secondary mb-6">
              Collections help organize your NFTs and make them easier to discover.
            </p>
            <button className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Create Collection
            </button>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-text-primary">Recent Activity</h2>
            
            <div className="bg-surface rounded-lg divide-y divide-gray-700">
              {[
                { action: 'Purchased', item: 'Cosmic Journey #42', time: '2 hours ago', price: '1.8 ETH' },
                { action: 'Listed', item: 'My Digital Art #001', time: '1 day ago', price: '2.5 ETH' },
                { action: 'Minted', item: 'Original Creation #1', time: '3 days ago', price: '3.2 ETH' },
              ].map((activity, index) => (
                <div key={index} className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <div>
                      <p className="text-text-primary font-medium">
                        {activity.action} <span className="text-accent">{activity.item}</span>
                      </p>
                      <p className="text-text-secondary text-sm">{activity.time}</p>
                    </div>
                  </div>
                  <span className="text-text-primary font-medium">{activity.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;