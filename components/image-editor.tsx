"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Pencil, Eraser, Download, RefreshCw, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageEditorProps {
  image: string;
  onEdit: (prompt: string, mask?: string) => Promise<void>;
  onDownload: () => void;
}

export function ImageEditor({ image, onEdit, onDownload }: ImageEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showMask, setShowMask] = useState(false);

  useEffect(() => {
    if (canvasRef.current && image) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      };
      img.src = image;
    }
  }, [image]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) {
      ctx.beginPath();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    ctx.lineWidth = tool === 'pen' ? 20 : 40;
    ctx.lineCap = 'round';
    ctx.strokeStyle = tool === 'pen' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 1)';

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearMask = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const getMaskData = (): string | undefined => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const hasDrawing = imageData.data.some((value) => value > 0);

    return hasDrawing ? canvas.toDataURL('image/png') : undefined;
  };

  const handleEdit = async () => {
    if (!editPrompt) {
      alert('Please enter an edit prompt');
      return;
    }

    setIsEditing(true);
    try {
      const mask = getMaskData();
      await onEdit(editPrompt, mask);
      clearMask();
      setEditPrompt('');
    } catch (error) {
      console.error('Edit error:', error);
      alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pencil className="h-6 w-6" />
          Edit Image
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Image Display with Canvas Overlay */}
        <div className="relative rounded-lg overflow-hidden border border-border bg-secondary/20">
          <img
            src={image}
            alt="Generated"
            className="w-full h-auto"
            style={{ display: showMask ? 'none' : 'block' }}
          />
          <canvas
            ref={canvasRef}
            className={cn(
              "absolute top-0 left-0 w-full h-full cursor-crosshair",
              showMask ? "bg-black" : ""
            )}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseMove={draw}
            onMouseLeave={stopDrawing}
          />
        </div>

        {/* Drawing Tools */}
        <div className="flex gap-2">
          <Button
            variant={tool === 'pen' ? 'default' : 'outline'}
            onClick={() => setTool('pen')}
            className="flex-1"
          >
            <Pencil className="mr-2 h-4 w-4" />
            Pen
          </Button>
          <Button
            variant={tool === 'eraser' ? 'default' : 'outline'}
            onClick={() => setTool('eraser')}
            className="flex-1"
          >
            <Eraser className="mr-2 h-4 w-4" />
            Eraser
          </Button>
          <Button variant="outline" onClick={clearMask}>
            Clear
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowMask(!showMask)}
          >
            {showMask ? 'Show Image' : 'Show Mask'}
          </Button>
        </div>

        {/* Edit Prompt */}
        <div className="space-y-2">
          <label className="text-sm font-medium font-outfit">
            Edit Instructions
          </label>
          <Textarea
            placeholder="Describe the changes you want to make..."
            value={editPrompt}
            onChange={(e) => setEditPrompt(e.target.value)}
            rows={3}
          />
          <p className="p2">
            Use the pen tool to mark areas for editing, or leave blank to edit the entire image.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={handleEdit}
            disabled={isEditing || !editPrompt}
            className="flex-1"
          >
            {isEditing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Editing...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Apply Edit
              </>
            )}
          </Button>
          <Button variant="outline" onClick={onDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
