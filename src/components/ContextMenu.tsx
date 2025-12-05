import React, { useState } from 'react';
import { FarmElement } from '../store/useFarmStore';

interface ContextMenuProps {
  position: { x: number; y: number };
  data: FarmElement;
  onClose: () => void;
  onSave: (id: string, changes: Partial<FarmElement>) => void;
}

export const ContextMenu = ({ position, data, onClose, onSave }: ContextMenuProps) => {
  const [description, setDescription] = useState(data.metadata?.description || '');

  const handleSaveDescription = () => {
    onSave(data.id, { 
      metadata: { ...data.metadata, description } 
    });
  };

  const handleAddItem = () => {
    const item = prompt("Enter item name (e.g. Hammer):");
    if (item) {
      const currentInv = data.metadata?.inventory || [];
      onSave(data.id, { 
        metadata: { ...data.metadata, inventory: [...currentInv, item] } 
      });
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: position.y,
      left: position.x,
      background: 'white',
      border: '1px solid #ccc',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      padding: '15px',
      borderRadius: '8px',
      zIndex: 1000,
      width: '220px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ textTransform: 'capitalize' }}>{data.type}</strong>
        <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '16px' }}>&times;</button>
      </div>
      
      {/* Description Section */}
      <div>
        <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#555' }}>Description</label>
        <textarea 
          style={{ width: '100%', padding: '5px', marginTop: '2px', resize: 'vertical' }} 
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={handleSaveDescription} // Auto-save when clicking away
          placeholder="Add details..."
        />
      </div>

      {/* Inventory Section (Only for House/Buildings) */}
      {(data.type === 'house' || data.type === 'building') && (
        <div>
           <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#555' }}>Storage</label>
           <div style={{ 
             background: '#f5f5f5', 
             padding: '5px', 
             borderRadius: '4px', 
             minHeight: '40px', 
             fontSize: '12px',
             marginBottom: '5px'
           }}>
             {(data.metadata?.inventory || []).length === 0 ? (
               <span style={{ color: '#999' }}>Empty</span>
             ) : (
               (data.metadata?.inventory || []).map((item, i) => (
                 <span key={i} style={{ display: 'inline-block', background: '#e0e0e0', margin: '2px', padding: '2px 6px', borderRadius: '10px' }}>
                   {item}
                 </span>
               ))
             )}
           </div>
           <button onClick={handleAddItem} style={{ width: '100%', padding: '5px', cursor: 'pointer' }}>
             + Add Item
           </button>
        </div>
      )}

      {/* Delete Button */}
      <div style={{ marginTop: '5px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
         <button 
           style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px' }}
           onClick={() => {
              if(confirm('Delete this item?')) {
                 // You would add delete logic here, for now just close
                 onClose();
              }
           }}
         >
           Delete Object
         </button>
      </div>
    </div>
  );
};