import React, { useState } from 'react';
import { Upload, Image, Music, Video, FileText } from 'lucide-react';

const Create = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    file: null,
    name: '',
    description: '',
    collection: '',
    supply: 1,
    price: '',
    listingType: 'fixed',
    chain: 'ethereum'
  });

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormData({ ...formData, file });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleMint = () => {
    // Mock minting process
    alert('NFT minted successfully! (This is a demo)');
    // Reset form
    setFormData({
      file: null,
      name: '',
      description: '',
      collection: '',
      supply: 1,
      price: '',
      listingType: 'fixed',
      chain: 'ethereum'
    });
    setStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
          Create NFT
        </h1>
        <p className="text-text-secondary">
          Turn your digital art into an NFT and start earning from your creativity.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-4">
          {[1, 2, 3].map((stepNumber) => (
            <React.Fragment key={stepNumber}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNumber ? 'bg-primary text-white' : 'bg-gray-700 text-text-secondary'
              }`}>
                {stepNumber}
              </div>
              {stepNumber < 3 && (
                <div className={`w-12 h-1 ${
                  step > stepNumber ? 'bg-primary' : 'bg-gray-700'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-surface rounded-xl p-6 lg:p-8">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text-primary">Upload Your File</h2>
            
            {/* File Upload Area */}
            <div className="border-2 border-dashed border-gray-600 rounded-lg p-8">
              <div className="text-center">
                {formData.file ? (
                  <div className="space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gray-700 rounded-lg flex items-center justify-center">
                      <FileText className="w-8 h-8 text-text-secondary" />
                    </div>
                    <p className="text-text-primary font-medium">{formData.file.name}</p>
                    <button
                      onClick={() => handleInputChange('file', null)}
                      className="text-accent hover:text-green-400 font-medium"
                    >
                      Change File
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-12 h-12 text-text-secondary mx-auto" />
                    <div>
                      <p className="text-text-primary font-medium mb-2">
                        Choose a file or drag it here
                      </p>
                      <p className="text-text-secondary text-sm">
                        Supports: JPG, PNG, GIF, SVG, MP4, WEBM, MP3, WAV (Max 100MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*,video/*,audio/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="inline-block bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium cursor-pointer transition-colors"
                    >
                      Choose File
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* File Type Options */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Image, label: 'Image', types: 'JPG, PNG, GIF, SVG' },
                { icon: Video, label: 'Video', types: 'MP4, WEBM' },
                { icon: Music, label: 'Audio', types: 'MP3, WAV' },
                { icon: FileText, label: 'Document', types: 'PDF, TXT' }
              ].map((type) => {
                const Icon = type.icon;
                return (
                  <div key={type.label} className="bg-bg rounded-lg p-4 text-center">
                    <Icon className="w-8 h-8 text-accent mx-auto mb-2" />
                    <p className="text-text-primary font-medium text-sm">{type.label}</p>
                    <p className="text-text-secondary text-xs">{type.types}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text-primary">Add Details</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-text-primary font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter NFT name"
                    className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">Collection</label>
                  <select
                    value={formData.collection}
                    onChange={(e) => handleInputChange('collection', e.target.value)}
                    className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Select or create collection</option>
                    <option value="my-art">My Art Collection</option>
                    <option value="digital-dreams">Digital Dreams</option>
                    <option value="new">+ Create New Collection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">Supply</label>
                  <input
                    type="number"
                    value={formData.supply}
                    onChange={(e) => handleInputChange('supply', parseInt(e.target.value))}
                    min="1"
                    className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">Blockchain</label>
                  <select
                    value={formData.chain}
                    onChange={(e) => handleInputChange('chain', e.target.value)}
                    className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="ethereum">Ethereum</option>
                    <option value="base">Base</option>
                    <option value="polygon">Polygon</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-text-primary font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your NFT..."
                  rows={6}
                  className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text-primary">Choose Sale Type</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div
                onClick={() => handleInputChange('listingType', 'fixed')}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-colors ${
                  formData.listingType === 'fixed'
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                <h3 className="text-lg font-semibold text-text-primary mb-2">Fixed Price</h3>
                <p className="text-text-secondary text-sm">
                  Sell at a fixed price. Best for when you know exactly what your NFT is worth.
                </p>
              </div>

              <div
                onClick={() => handleInputChange('listingType', 'auction')}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-colors ${
                  formData.listingType === 'auction'
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                <h3 className="text-lg font-semibold text-text-primary mb-2">Timed Auction</h3>
                <p className="text-text-secondary text-sm">
                  Let buyers compete for your NFT. Great for rare or unique items.
                </p>
              </div>
            </div>

            {formData.listingType && (
              <div className="space-y-4">
                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    {formData.listingType === 'fixed' ? 'Price' : 'Starting Price'} (ETH) *
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    placeholder="0.0"
                    className="w-full lg:w-64 px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                {formData.listingType === 'auction' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-text-primary font-medium mb-2">
                        Reserve Price (ETH)
                      </label>
                      <input
                        type="number"
                        step="0.001"
                        placeholder="0.0"
                        className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-text-primary font-medium mb-2">
                        Duration (days)
                      </label>
                      <input
                        type="number"
                        min="1"
                        defaultValue="7"
                        className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Summary */}
            <div className="bg-bg rounded-lg p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Listing fee:</span>
                  <span className="text-text-primary">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Transaction fee:</span>
                  <span className="text-text-primary">~$5-20 (gas)</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-text-secondary">Total cost:</span>
                  <span className="text-text-primary">~$5-20</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t border-gray-700">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              step === 1
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-surface text-text-primary hover:bg-gray-700'
            }`}
          >
            Previous
          </button>

          {step < 3 ? (
            <button
              onClick={nextStep}
              disabled={step === 1 && !formData.file}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                (step === 1 && !formData.file)
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-blue-600'
              }`}
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleMint}
              disabled={!formData.name || !formData.price}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                (!formData.name || !formData.price)
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-accent text-white hover:bg-green-600'
              }`}
            >
              Mint NFT
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Create;