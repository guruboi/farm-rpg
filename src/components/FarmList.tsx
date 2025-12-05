import React, { useState, useRef } from 'react';
import { useFarmStore, Farm } from '../Store/useFarmStore';

export const FarmList: React.FC = () => {
  const { farms, currentFarmId, addFarm, setCurrentFarm, updateFarm } = useFarmStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState('1.00');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddFarm = () => {
    if (!name || !description) return;
    
    const newFarm = {
      name,
      description,
      area: parseFloat(area),
    };
    
    addFarm(newFarm);
    setName('');
    setDescription('');
    setArea('1.00');
    setShowAddForm(false);
  };

  const handleImageUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        // In a real app, you would save the image URL to a server
        // For now, we'll just show a placeholder
        console.log('Image selected:', file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>My Farms</h3>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
        {farms.map((farm) => (
          <div 
            key={farm.id}
            onClick={() => setCurrentFarm(farm.id)}
            style={{
              width: '120px',
              height: '120px',
              border: currentFarmId === farm.id ? '3px solid #4CAF50' : '1px solid #ddd',
              borderRadius: '10px',
              overflow: 'hidden',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#f9f9f9',
              position: 'relative'
            }}
          >
            <div style={{
              width: '100%',
              height: '70%',
              backgroundColor: '#e0f7fa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              🌾
            </div>
            <div style={{
              width: '100%',
              height: '30%',
              padding: '5px',
              textAlign: 'center',
              fontSize: '12px',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {farm.name}
            </div>
          </div>
        ))}
        
        <button 
          onClick={() => setShowAddForm(true)}
          style={{
            width: '120px',
            height: '120px',
            border: '2px dashed #ccc',
            borderRadius: '10px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            backgroundColor: '#f0f0f0'
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '5px' }}>+</div>
          <div>Add Farm</div>
        </button>
      </div>

      {showAddForm && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'white',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          zIndex: 1000,
          width: '400px'
        }}>
          <h3>Add New Farm</h3>
          
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Farm Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
              placeholder="Enter farm name"
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
              rows={3}
              placeholder="Enter farm description"
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Area (acres)</label>
            <input
              type="number"
              step="0.01"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
              placeholder="Enter area in acres"
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Farm Image</label>
            <button 
              type="button"
              onClick={handleImageUpload}
              style={{ 
                width: '100%', 
                padding: '8px', 
                border: '1px solid #ccc', 
                borderRadius: '4px',
                backgroundColor: '#f9f9f9'
              }}
            >
              Upload Farm Image
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Upload a top-down view of your farm to trace the outline
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button 
              onClick={() => setShowAddForm(false)}
              style={{ padding: '8px 16px', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button 
              onClick={handleAddFarm}
              style={{ 
                padding: '8px 16px', 
                backgroundColor: '#4CAF50', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer' 
              }}
            >
              Add Farm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};