"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { History, Image as ImageIcon, Video, Trash2 } from 'lucide-react';

export interface HistoryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: Date;
  prompt?: string;
}

interface HistoryPanelProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
  selectedId?: string;
}

export function HistoryPanel({ items, onSelect, onDelete, selectedId }: HistoryPanelProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-6 w-6" />
          History
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 overflow-y-auto max-h-[calc(100vh-200px)]">
        {items.length === 0 ? (
          <div className="text-center py-8">
            <p className="p2">No generated content yet</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-lg border p-2 cursor-pointer transition-colors hover:bg-accent group ${
                selectedId === item.id ? 'border-primary bg-accent' : 'border-border'
              }`}
              onClick={() => onSelect(item)}
            >
              <div className="flex items-start gap-3">
                <div className="relative w-20 h-20 rounded overflow-hidden bg-secondary flex-shrink-0">
                  {item.type === 'image' ? (
                    <img src={item.url} alt="Generated" className="w-full h-full object-cover" />
                  ) : (
                    <video src={item.url} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute top-1 right-1 bg-background/80 rounded p-1">
                    {item.type === 'image' ? (
                      <ImageIcon className="h-3 w-3" />
                    ) : (
                      <Video className="h-3 w-3" />
                    )}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="p2 truncate">
                    {item.prompt || `${item.type === 'image' ? 'Image' : 'Video'} generated`}
                  </p>
                  <p className="p2 text-xs">
                    {item.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
