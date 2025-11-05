"use client";

import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Select } from './ui/select';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Video, Loader2, Download } from 'lucide-react';
import { VideoGenerationParams } from '@/lib/kie-ai';

interface VideoGeneratorProps {
  sourceImage: string;
  onGenerate: (params: VideoGenerationParams) => Promise<void>;
  generatedVideo?: string;
  onDownload?: () => void;
}

export function VideoGenerator({
  sourceImage,
  onGenerate,
  generatedVideo,
  onDownload
}: VideoGeneratorProps) {
  const [model, setModel] = useState<'veo-3' | 'veo-3.1'>('veo-3');
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [guidanceScale, setGuidanceScale] = useState(7.5);
  const [seed, setSeed] = useState<number>();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) {
      alert('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    try {
      const params: VideoGenerationParams = {
        model,
        imagePrompt: sourceImage,
        prompt,
        duration,
        aspectRatio,
        guidanceScale,
        seed,
      };
      await onGenerate(params);
    } catch (error) {
      console.error('Video generation error:', error);
      alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="h-6 w-6" />
          Generate Video
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Source Image Preview */}
        <div className="space-y-2">
          <Label>Source Image</Label>
          <div className="rounded-lg overflow-hidden border border-border">
            <img src={sourceImage} alt="Source" className="w-full h-auto" />
          </div>
        </div>

        {/* Model Selection */}
        <div className="space-y-2">
          <Label>Model</Label>
          <Select value={model} onChange={(e) => setModel(e.target.value as any)}>
            <option value="veo-3">Veo 3</option>
            <option value="veo-3.1">Veo 3.1 (Latest)</option>
          </Select>
        </div>

        {/* Video Prompt */}
        <div className="space-y-2">
          <Label>Animation Prompt</Label>
          <Textarea
            placeholder="Describe how you want the scene to come alive..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
          />
          <p className="p2">
            Example: "Camera slowly pans through the space, gentle breeze moves curtains, ambient lighting shifts"
          </p>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <Label>Duration: {duration} seconds</Label>
          <Slider
            min={3}
            max={10}
            value={duration}
            onValueChange={setDuration}
          />
        </div>

        {/* Aspect Ratio */}
        <div className="space-y-2">
          <Label>Aspect Ratio</Label>
          <Select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)}>
            <option value="16:9">16:9 (Landscape)</option>
            <option value="4:3">4:3</option>
            <option value="1:1">1:1 (Square)</option>
            <option value="9:16">9:16 (Vertical)</option>
          </Select>
        </div>

        {/* Advanced Parameters */}
        <details className="space-y-4">
          <summary className="cursor-pointer font-medium p1">Advanced Parameters</summary>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Guidance Scale: {guidanceScale}</Label>
              <Slider
                min={1}
                max={20}
                step={0.5}
                value={guidanceScale}
                onValueChange={setGuidanceScale}
              />
            </div>

            <div className="space-y-2">
              <Label>Seed (Optional)</Label>
              <input
                type="number"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm font-outfit"
                placeholder="Random if empty"
                value={seed || ''}
                onChange={(e) => setSeed(e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>
        </details>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt}
          className="w-full"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Video...
            </>
          ) : (
            <>
              <Video className="mr-2 h-4 w-4" />
              Generate Video
            </>
          )}
        </Button>

        {/* Generated Video Display */}
        {generatedVideo && (
          <div className="space-y-2">
            <Label>Generated Video</Label>
            <div className="rounded-lg overflow-hidden border border-border">
              <video
                src={generatedVideo}
                controls
                className="w-full h-auto"
                autoPlay
                loop
              />
            </div>
            {onDownload && (
              <Button variant="outline" onClick={onDownload} className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Video
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
