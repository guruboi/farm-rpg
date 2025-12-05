import React, { useRef, useState } from 'react';
import { Stage, Layer, Rect } from 'react-konva';
import { useFarmStore } from '../Store/useFarmStore';
import { FarmItem } from './FarmItem';
import { getElementSize } from '../utils/math';

interface FarmStageProps {
  onSelect: (id: string, pos: { x: number; y: number }) => void;
}

export const FarmStage = ({ onSelect }: FarmStageProps) => {
  const { elements, addElement, meta, ui, setTool, selectedTreeSpacing } = useFarmStore();
  const stageRef = useRef<any>(null);
  const [isDrawingPath, setIsDrawingPath] = useState(false);
  const [pathPoints, setPathPoints] = useState<{x: number, y: number}[]>([]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('type');
    
    if (!stageRef.current) return;

    stageRef.current.setPointersPositions(e);
    const pos = stageRef.current.getPointerPosition();

    if (!pos) return;

    // Calculate Size based on Farm Scale (10 cents vs 1 acre)
    let sizePx = 50; // default size
    let fill = '#228B22'; // default green for trees
    
    // Define sizes for different elements
    switch(type) {
      case 'house':
        sizePx = getElementSize(10, 'cent', meta.scale); // 10 cents
        fill = '#8B4513'; // brown
        break;
      case 'motor_room':
        sizePx = getElementSize(5, 'cent', meta.scale); // 5 cents
        fill = '#A9A9A9'; // gray
        break;
      case 'borewell':
        sizePx = getElementSize(2, 'cent', meta.scale); // 2 cents
        fill = '#4682B4'; // steel blue
        break;
      case 'well':
        sizePx = getElementSize(3, 'cent', meta.scale); // 3 cents
        fill = '#20B2AA'; // light sea green
        break;
      case 'godown':
        sizePx = getElementSize(15, 'cent', meta.scale); // 15 cents
        fill = '#D2691E'; // chocolate
        break;
      case 'coconut_tree':
      case 'fruit_tree':
      case 'vegetable':
        sizePx = 30; // trees are smaller
        fill = '#228B22'; // forest green
        break;
      case 'fence':
      case 'path_element':
        sizePx = 20; // paths/fences are narrow
        fill = '#808080'; // gray
        break;
      case 'gate':
        sizePx = 40; // gate is wider
        fill = '#CD853F'; // peru
        break;
      default:
        sizePx = getElementSize(1, 'cent', meta.scale);
    }

    addElement({
      id: Date.now().toString(),
      type: type as any,
      x: pos.x,
      y: pos.y,
      width: sizePx,
      height: sizePx,
      fill: fill,
      metadata: {
        size: type.includes('tree') ? '1 tree' : 
              type === 'house' ? '10 cents' : 
              type === 'motor_room' ? '5 cents' :
              type === 'borewell' ? '2 cents' :
              type === 'well' ? '3 cents' :
              type === 'godown' ? '15 cents' : 'custom'
      }
    });
  };

  const handleStageClick = (e: any) => {
    if (ui.tool === 'PATH' || ui.tool === 'FENCE') {
      // For path/fence drawing
      const pos = e.target.getStage().getPointerPosition();
      if (pos) {
        if (pathPoints.length === 0) {
          // Start a new path
          setPathPoints([pos]);
          setIsDrawingPath(true);
        } else {
          // Add point to existing path
          setPathPoints([...pathPoints, pos]);
        }
      }
    }
  };

  return (
    <div 
      onDrop={handleDrop} 
      onDragOver={(e) => e.preventDefault()}
      style={{ border: '4px solid #333', borderRadius: 20, overflow: 'hidden' }}
    >
      <Stage 
        width={800} 
        height={600} 
        ref={stageRef} 
        style={{ background: '#e0f7fa' }}
        onClick={handleStageClick}
      >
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