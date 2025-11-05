"use client";

import React, { useState } from 'react';
import { GenerationForm } from '@/components/generation-form';
import { ImageEditor } from '@/components/image-editor';
import { VideoGenerator } from '@/components/video-generator';
import { HistoryPanel, HistoryItem } from '@/components/history-panel';
import { ImageGenerationParams, VideoGenerationParams } from '@/lib/kie-ai';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [currentImage, setCurrentImage] = useState<string>();
  const [currentVideo, setCurrentVideo] = useState<string>();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string>();
  const [activePane, setActivePane] = useState<'generate' | 'edit' | 'video'>('generate');

  const addToHistory = (type: 'image' | 'video', url: string, prompt?: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      type,
      url,
      timestamp: new Date(),
      prompt,
    };
    setHistory((prev) => [newItem, ...prev]);
    setSelectedHistoryId(newItem.id);
  };

  const handleGenerateImage = async (params: ImageGenerationParams) => {
    const response = await fetch('/api/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error);
    }

    setCurrentImage(data.image);
    addToHistory('image', data.image, params.prompt);
    setActivePane('edit');
  };

  const handleEditImage = async (prompt: string, mask?: string) => {
    if (!currentImage) return;

    const response = await fetch('/api/edit-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'nano-banana',
        originalImage: currentImage,
        prompt,
        mask,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error);
    }

    setCurrentImage(data.image);
    addToHistory('image', data.image, prompt);
  };

  const handleGenerateVideo = async (params: VideoGenerationParams) => {
    const response = await fetch('/api/generate-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error);
    }

    setCurrentVideo(data.video);
    addToHistory('video', data.video, params.prompt);
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setSelectedHistoryId(item.id);
    if (item.type === 'image') {
      setCurrentImage(item.url);
      setActivePane('edit');
    } else {
      setCurrentVideo(item.url);
      setActivePane('video');
    }
  };

  const handleHistoryDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (selectedHistoryId === id) {
      setSelectedHistoryId(undefined);
    }
  };

  const downloadFile = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadImage = () => {
    if (currentImage) {
      downloadFile(currentImage, `rendermax-image-${Date.now()}.png`);
    }
  };

  const handleDownloadVideo = () => {
    if (currentVideo) {
      downloadFile(currentVideo, `rendermax-video-${Date.now()}.mp4`);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            <div>
              <h1 className="h1">RenderMax</h1>
              <p className="p2">AI-Powered Space Rendering & Animation</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar - Generation Form */}
          <div className="col-span-3">
            <GenerationForm onGenerate={handleGenerateImage} />
          </div>

          {/* Center - Main Workspace */}
          <div className="col-span-6">
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-4">
              <button
                className={`px-4 py-2 rounded-md font-outfit font-medium transition-colors ${
                  activePane === 'generate'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setActivePane('generate')}
              >
                Generate
              </button>
              <button
                className={`px-4 py-2 rounded-md font-outfit font-medium transition-colors ${
                  activePane === 'edit'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setActivePane('edit')}
                disabled={!currentImage}
              >
                Edit
              </button>
              <button
                className={`px-4 py-2 rounded-md font-outfit font-medium transition-colors ${
                  activePane === 'video'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setActivePane('video')}
                disabled={!currentImage}
              >
                Video
              </button>
            </div>

            {/* Pane Content */}
            {activePane === 'generate' && (
              <div className="rounded-xl border border-border bg-card p-8 text-center min-h-[600px] flex items-center justify-center">
                <div>
                  <Sparkles className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h2 className="h2 mb-2">Generate Your First Image</h2>
                  <p className="p1 text-muted-foreground">
                    Upload your moodboard and inspiration images, configure your parameters, and generate a photorealistic render
                  </p>
                </div>
              </div>
            )}

            {activePane === 'edit' && currentImage && (
              <ImageEditor
                image={currentImage}
                onEdit={handleEditImage}
                onDownload={handleDownloadImage}
              />
            )}

            {activePane === 'video' && currentImage && (
              <VideoGenerator
                sourceImage={currentImage}
                onGenerate={handleGenerateVideo}
                generatedVideo={currentVideo}
                onDownload={handleDownloadVideo}
              />
            )}
          </div>

          {/* Right Sidebar - History */}
          <div className="col-span-3">
            <HistoryPanel
              items={history}
              onSelect={handleHistorySelect}
              onDelete={handleHistoryDelete}
              selectedId={selectedHistoryId}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
