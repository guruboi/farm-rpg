import React, { useEffect, useState } from 'react';
import { FarmStage } from './components/FarmStage';
import { useFarmStore, FarmElement } from './store/useFarmStore';
import { calculateScale } from './utils/math';
import { ContextMenu } from './components/ContextMenu';

function App() {
  const { ui, elements, toggleMode, toggleProximity, updateElement } = useFarmStore();
  
  // State for the Right-Click Menu
  const [menuData, setMenuData] = useState<{id: string, x: number, y: number} | null>(null);

  // Init Scale
  useEffect(() => {
    const scale = calculateScale(1.0, 800);
    useFarmStore.setState(s => ({ meta: { ...s.meta, scale } }));
  }, []);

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

  return (
    // Clicking anywhere else closes the menu
    <div 
      onClick={() => setMenuData(null)} 
      style={{ display: 'flex', gap: 20, padding: 20, fontFamily: 'sans-serif', minHeight: '100vh' }}
    >
      
      {/* Sidebar */}
      <div style={{ width: 200 }}>
        <h2>Farm RPG</h2>
        <div style={{ marginBottom: 20 }}>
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

        {ui.mode === 'EDIT' && (
          <>
            <h3>Elements</h3>
            <p style={{fontSize: 12, color: '#666'}}>Drag onto map</p>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'house')} style={itemStyle}>
              🏠 House (10 cents)
            </div>
            
            <div draggable onDragStart={(e) => onDragStart(e, 'tree')} style={itemStyle}>
              🌳 Coconut Tree
            </div>
          </>
        )}

        <div style={{ marginTop: 20, fontSize: 12, color: '#777' }}>
          <strong>Tip:</strong> Right-click objects to add inventory or descriptions.
        </div>
      </div>

      {/* Game Area */}
      <div>
        <div style={{ marginBottom: 10, fontWeight: 'bold' }}>
           Farm: Green Valley (1 Acre)
        </div>
        
        <FarmStage onSelect={handleSelectElement} />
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