import React, { useEffect, useState } from 'react';
import { FarmStage } from './components/FarmStage';
import { useFarmStore, FarmElement } from './Store/useFarmStore';
import { calculateScale } from './utils/math';
import { ContextMenu } from './components/ContextMenu';
import { FarmList } from './components/FarmList';

function App() {
  const { ui, elements, toggleMode, toggleProximity, updateElement, currentFarmId, farms } = useFarmStore();
  
  // State for the Right-Click Menu
  const [menuData, setMenuData] = useState<{id: string, x: number, y: number} | null>(null);

  // Init Scale
  useEffect(() => {
    if (currentFarmId) {
      const farm = farms.find(f => f.id === currentFarmId);
      if (farm) {
        const scale = calculateScale(farm.area, 800);
        useFarmStore.setState(s => ({ meta: { ...s.meta, scale } }));
      }
    }
  }, [currentFarmId, farms]);

  // Handlers
  const onDragStart = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData('type', type);
  };

  const handleSelectElement = (id: string, pos: { x: number, y: number }) => {
    setMenuData({ id, x: pos.x, y: pos.y });
  };

  const handleSaveMetadata = (id: string, changes: Partial<FarmElement>) => {
    updateElement(id, changes);
  };

  // Find the selected element object to pass to the menu
  const selectedElement = menuData ? elements.find(e => e.id === menuData.id) : null;
  const currentFarm = currentFarmId ? farms.find(f => f.id === currentFarmId) : null;

  return (
    // Clicking anywhere else closes the menu
    <div 
      onClick={() => setMenuData(null)} 
      style={{ display: 'flex', gap: 20, padding: 20, fontFamily: 'sans-serif', minHeight: '100vh' }}
    >
      
      {/* Sidebar */}
      <div style={{ width: 250 }}>
        <h2>Farm RPG</h2>
        
        <FarmList />
        
        {currentFarm && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '10px' }}>
              {currentFarm.name}
            </div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
              {currentFarm.description}
            </div>
            <div style={{ fontSize: '14px', marginBottom: '15px' }}>
              Area: {currentFarm.area} acre{currentFarm.area !== 1 ? 's' : ''}
            </div>
            
            <button 
              onClick={(e) => { e.stopPropagation(); toggleMode(); }} 
              style={{ width: '100%', padding: 10, cursor: 'pointer', background: '#333', color: 'white', border: 'none', borderRadius: 5 }}
            >
              Mode: {ui.mode}
            </button>
            
            <label style={{ display: 'block', marginTop: 15, cursor: 'pointer' }} onClick={(e) => e.stopPropagation()}>
              <input 
                type="checkbox" 
                checked={ui.proximity} 
                onChange={toggleProximity} 
              /> 
              <span style={{ marginLeft: 5 }}>Proximity Physics</span>
            </label>
          </div>
        )}

        {ui.mode === 'EDIT' && currentFarm && (
          <>
            <h3>Elements</h3>
            <p style={{fontSize: 12, color: '#666'}}>Drag onto map</p>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'house')} style={itemStyle}>
              🏠 House (10 cents)
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'motor_room')} style={itemStyle}>
              ⚙️ Motor Room (5 cents)
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'borewell')} style={itemStyle}>
              🛢️ Borewell (2 cents)
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'well')} style={itemStyle}>
              🌊 Well (3 cents)
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'godown')} style={itemStyle}>
              🏭 Godown (15 cents)
            </div>
            
            <h3 style={{ marginTop: 20 }}>Trees & Plants</h3>
            <div draggable onDragStart={(e) => onDragStart(e, 'coconut_tree')} style={itemStyle}>
              🥥 Coconut Tree
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'fruit_tree')} style={itemStyle}>
              🍎 Fruit Tree
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'vegetable')} style={itemStyle}>
              🥕 Vegetable
            </div>
            
            <h3 style={{ marginTop: 20 }}>Paths & Fences</h3>
            <div draggable onDragStart={(e) => onDragStart(e, 'path_element')} style={itemStyle}>
              🛣️ Path
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'fence')} style={itemStyle}>
              🚧 Fence
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'gate')} style={itemStyle}>
              🚪 Gate
            </div>
          </>
        )}

        <div style={{ marginTop: 20, fontSize: 12, color: '#777' }}>
          <strong>Tip:</strong> Right-click objects to add inventory or descriptions.
        </div>
      </div>

      {/* Game Area */}
      <div>
        {currentFarm ? (
          <>
            <div style={{ marginBottom: 10, fontWeight: 'bold' }}>
              Farm: {currentFarm.name} ({currentFarm.area} acre{currentFarm.area !== 1 ? 's' : ''})
            </div>
            
            <FarmStage onSelect={handleSelectElement} />
          </>
        ) : (
          <div style={{ 
            width: 800, 
            height: 600, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            border: '4px solid #333', 
            borderRadius: 20, 
            backgroundColor: '#f0f0f0',
            flexDirection: 'column'
          }}>
            <div style={{ textAlign: 'center', color: '#666' }}>
              <h3>No Farm Selected</h3>
              <p>Please add a farm first from the list on the left</p>
            </div>
          </div>
        )}
      </div>

      {/* Context Menu Overlay */}
      {menuData && selectedElement && (
        <div onClick={(e) => e.stopPropagation()}>
          <ContextMenu 
            position={menuData} 
            data={selectedElement} 
            onClose={() => setMenuData(null)}
            onSave={handleSaveMetadata}
          />
        </div>
      )}

    </div>
  );
}

const itemStyle = {
  padding: '10px',
  background: '#fff',
  border: '1px solid #ddd',
  marginBottom: '5px',
  cursor: 'grab',
  borderRadius: '4px',
  display: 'flex',
  alignItems: 'center',
  gap: '10px'
};

export default App;