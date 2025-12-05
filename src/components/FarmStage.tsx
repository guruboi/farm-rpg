import React, { useRef } from 'react';
import { Stage, Layer, Rect } from 'react-konva';
import { useFarmStore } from '../store/useFarmStore';
import { FarmItem } from './FarmItem';
import { getElementSize } from '../utils/math';

interface FarmStageProps {
  onSelect: (id: string, pos: { x: number; y: number }) => void;
}

export const FarmStage = ({ onSelect }: FarmStageProps) => {
  const { elements, addElement, meta } = useFarmStore();
  const stageRef = useRef<any>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('type');
    
    if (!stageRef.current) return;

    stageRef.current.setPointersPositions(e);
    const pos = stageRef.current.getPointerPosition();

    if (!pos) return;

    // Calculate Size based on Farm Scale (10 cents vs 1 acre)
    const sizePx = getElementSize(type === 'house' ? 10 : 1, 'cent', meta.scale);

    addElement({
      id: Date.now().toString(),
      type: type as any,
      x: pos.x,
      y: pos.y,
      width: sizePx,
      height: sizePx,
      fill: type === 'house' ? '#8B4513' : '#228B22'
    });
  };

  return (
    <div 
      onDrop={handleDrop} 
      onDragOver={(e) => e.preventDefault()}
      style={{ border: '4px solid #333', borderRadius: 20, overflow: 'hidden' }}
    >
      <Stage width={800} height={600} ref={stageRef} style={{ background: '#e0f7fa' }}>
        <Layer>
             {/* Soil Background */}
             <Rect width={800} height={600} fill="#c8e6c9" />
             
             {/* Render Elements */}
             {elements.map((el) => (
               <FarmItem 
                 key={el.id} 
                 data={el} 
                 onSelect={onSelect} // Passing the handler down
               />
             ))}
        </Layer>
      </Stage>
    </div>
  );
};