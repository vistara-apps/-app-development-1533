import React, { useState } from 'react';
import { Heart, Share, ExternalLink, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const NFTCard = ({ nft, variant = 'default' }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchase = async () => {
    try {
      await createSession();
      setIsPaid(true);
      alert(`Successfully purchased ${nft.name}!`);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    }
  };

  const isCompact = variant === 'compact';
  const withStats = variant === 'withStats';

  return (
    <div className="bg-surface rounded-lg overflow-hidden shadow-card hover:shadow-modal transition-all duration-200 animate-fade-in">
      {/* NFT Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex space-x-2">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
              isLiked ? 'bg-red-500 text-white' : 'bg-black/50 text-white hover:bg-black/70'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 backdrop-blur-sm transition-colors">
            <Share className="w-4 h-4" />
          </button>
        </div>

        {/* Chain Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 text-xs font-medium bg-primary/90 text-white rounded-md backdrop-blur-sm">
            {nft.chain}
          </span>
        </div>

        {/* Recommendation Reason (if available) */}
        {nft.reason && withStats && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-black/70 backdrop-blur-sm rounded-md p-2">
              <p className="text-xs text-white">{nft.reason}</p>
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className={`p-4 ${isCompact ? 'space-y-2' : 'space-y-3'}`}>
        {/* Collection & Creator */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-accent font-medium">{nft.collection}</span>
          <span className="text-text-secondary">by {nft.creator}</span>
        </div>

        {/* NFT Name */}
        <h3 className={`font-bold text-text-primary ${isCompact ? 'text-sm' : 'text-lg'}`}>
          {nft.name}
        </h3>

        {/* Price & Actions */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-text-secondary text-sm">Current price</p>
            <p className="text-text-primary font-bold">{nft.price}</p>
          </div>
          
          <div className="flex space-x-2">
            {!isPaid ? (
              <button
                onClick={handlePurchase}
                className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1"
              >
                <Zap className="w-4 h-4" />
                <span>Buy</span>
              </button>
            ) : (
              <button
                disabled
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-1"
              >
                <span>Owned</span>
              </button>
            )}
            
            <button className="border border-gray-600 text-text-primary hover:bg-gray-800 px-3 py-2 rounded-lg transition-colors">
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Additional Stats for withStats variant */}
        {withStats && (
          <div className="pt-3 border-t border-gray-700">
            <div className="flex justify-between text-sm text-text-secondary">
              <span>24h volume: 12.4 ETH</span>
              <span>Floor: 1.2 ETH</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NFTCard;