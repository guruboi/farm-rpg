import React, { useState } from 'react';
import { Group, Image as KonvaImage, Text, Rect } from 'react-konva';
import useImage from 'use-image';
import { useFarmStore, FarmElement } from '../store/useFarmStore';
import { checkCollision } from '../utils/math';

// Placeholder Assets - You can replace these with local paths later like '/house.png'
const ASSETS = {
  house: 'https://cdn-icons-png.flaticon.com/512/609/609803.png',
  tree: 'https://cdn-icons-png.flaticon.com/512/628/628283.png',
  building: 'https://cdn-icons-png.flaticon.com/512/2942/2942544.png'
};

interface Props {
  data: FarmElement;
  onSelect: (id: string, pos: { x: number; y: number }) => void;
}

export const FarmItem = ({ data, onSelect }: Props) => {
  const { ui, elements, updateElement } = useFarmStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isValid, setIsValid] = useState(true);
  
  // Hook to load image from URL
  const [image] = useImage((ASSETS as any)[data.type] || ASSETS.tree);

  const handleDragMove = (e: any) => {
    if (!ui.proximity) return;
    
    // Check collision based on current drag position
    const target = { ...data, x: e.target.x(), y: e.target.y() };
    const collision = checkCollision(target, elements);
    
    setIsValid(!collision);
  };

  const handleDragEnd = (e: any) => {
    setIsDragging(false);
    
    if (ui.proximity && !isValid) {
      // Snap back if invalid
      e.target.to({ x: data.x, y: data.y });
    } else {
      // Save new position
      updateElement(data.id, { x: e.target.x(), y: e.target.y() });
    }
  };

  return (
    <Group
      x={data.x}
      y={data.y}
      draggable={ui.mode === 'EDIT'} // Only draggable in Edit mode
      onDragStart={() => setIsDragging(true)}
      onDragMove={handleDragMove}
      onDragEnd={handleDragEnd}
      // Right Click Handler
      onContextMenu={(e) => {
        e.evt.preventDefault(); // Stop default browser menu
        // Pass screen coordinates (clientX/Y) to App.tsx to position the HTML menu
        onSelect(data.id, { x: e.evt.clientX, y: e.evt.clientY });
      }}
    >
      {/* 1. Visual Feedback Wrapper (Glow) */}
      <Rect
        width={data.width}
        height={data.height}
        stroke={isDragging ? (isValid ? '#4CAF50' : '#F44336') : 'transparent'}
        strokeWidth={3}
        cornerRadius={5}
      />

      {/* 2. The Sprite Image */}
      <KonvaImage
        image={image}
        width={data.width}
        height={data.height}
        opacity={isDragging ? 0.8 : 1}
      />
      
      {/* 3. Label (Only in Edit Mode) */}
      {ui.mode === 'EDIT' && (
        <Text 
          text={data.type} 
          y={data.height + 5} 
          fontSize={10} 
          fill="black" 
          align="center"
          width={data.width}
        />
      )}
    </Group>
  );
};