"use client";

import React, { useState } from 'react';
import { ImageUpload } from './image-upload';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select } from './ui/select';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { ImageGenerationParams, estimateTokens, TokenEstimate } from '@/lib/kie-ai';

interface GenerationFormProps {
  onGenerate: (params: ImageGenerationParams) => Promise<void>;
}

export function GenerationForm({ onGenerate }: GenerationFormProps) {
  const [moodboard, setMoodboard] = useState<string>();
  const [inspiration, setInspiration] = useState<string>();
  const [model, setModel] = useState<'nano-banana' | 'imagen-4'>('nano-banana');
  const [spaceType, setSpaceType] = useState('');
  const [population, setPopulation] = useState<'none' | 'sparse' | 'mild' | 'busy'>('none');
  const [lightingLevel, setLightingLevel] = useState(50);
  const [lightingTemp, setLightingTemp] = useState(4000);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Advanced parameters
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [guidanceScale, setGuidanceScale] = useState(7.5);
  const [numberOfImages, setNumberOfImages] = useState(1);
  const [seed, setSeed] = useState<number>();

  const params: ImageGenerationParams = {
    model,
    prompt,
    moodboardImage: moodboard,
    inspirationImage: inspiration,
    spaceType,
    population,
    lightingLevel,
    lightingTemp,
    additionalInfo,
    aspectRatio,
    negativePrompt,
    guidanceScale,
    numberOfImages,
    seed,
  };

  const tokenEstimate: TokenEstimate = estimateTokens(params);

  const handleGenerate = async () => {
    if (!prompt) {
      alert('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    try {
      await onGenerate(params);
    } catch (error) {
      console.error('Generation error:', error);
      alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-6 w-6" />
          Generate Image
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 overflow-y-auto max-h-[calc(100vh-200px)]">
        {/* Model Selection */}
        <div className="space-y-2">
          <Label>Model</Label>
          <Select value={model} onChange={(e) => setModel(e.target.value as any)}>
            <option value="nano-banana">Nano Banana (Fast, Cost-effective)</option>
            <option value="imagen-4">Imagen 4 (High Quality)</option>
          </Select>
        </div>

        {/* Image Uploads */}
        <div className="grid grid-cols-2 gap-4">
          <ImageUpload
            label="Moodboard"
            value={moodboard}
            onChange={setMoodboard}
          />
          <ImageUpload
            label="Inspiration"
            value={inspiration}
            onChange={setInspiration}
          />
        </div>

        {/* Main Prompt */}
        <div className="space-y-2">
          <Label>Prompt</Label>
          <Textarea
            placeholder="Describe the space you want to generate..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
          />
        </div>

        {/* Space Type */}
        <div className="space-y-2">
          <Label>Type of Space</Label>
          <Input
            placeholder="e.g., Living room, Office, Restaurant"
            value={spaceType}
            onChange={(e) => setSpaceType(e.target.value)}
          />
        </div>

        {/* Population Level */}
        <div className="space-y-2">
          <Label>Population Level</Label>
          <Select value={population} onChange={(e) => setPopulation(e.target.value as any)}>
            <option value="none">None</option>
            <option value="sparse">Sparse</option>
            <option value="mild">Mild</option>
            <option value="busy">Busy</option>
          </Select>
        </div>

        {/* Lighting Controls */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Lighting Level: {lightingLevel}%</Label>
            <Slider
              min={0}
              max={100}
              value={lightingLevel}
              onValueChange={setLightingLevel}
            />
          </div>

          <div className="space-y-2">
            <Label>Lighting Temperature: {lightingTemp}K</Label>
            <Slider
              min={2700}
              max={6500}
              value={lightingTemp}
              onValueChange={setLightingTemp}
            />
            <p className="p2">Warm (2700K) → Cool (6500K)</p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="space-y-2">
          <Label>Additional Information</Label>
          <Textarea
            placeholder="Any additional context or requirements..."
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            rows={3}
          />
        </div>

        {/* Advanced Parameters */}
        <details className="space-y-4">
          <summary className="cursor-pointer font-medium p1">Advanced Parameters</summary>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Aspect Ratio</Label>
              <Select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)}>
                <option value="16:9">16:9 (Landscape)</option>
                <option value="4:3">4:3</option>
                <option value="1:1">1:1 (Square)</option>
                <option value="3:4">3:4 (Portrait)</option>
                <option value="9:16">9:16 (Vertical)</option>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Negative Prompt</Label>
              <Textarea
                placeholder="What to avoid in the image..."
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label>Guidance Scale: {guidanceScale}</Label>
              <Slider
                min={1}
                max={20}
                step={0.5}
                value={guidanceScale}
                onValueChange={setGuidanceScale}
              />
              <p className="p2">How closely to follow the prompt (7.5 recommended)</p>
            </div>

            <div className="space-y-2">
              <Label>Number of Images: {numberOfImages}</Label>
              <Slider
                min={1}
                max={4}
                value={numberOfImages}
                onValueChange={setNumberOfImages}
              />
            </div>

            <div className="space-y-2">
              <Label>Seed (Optional)</Label>
              <Input
                type="number"
                placeholder="Random if empty"
                value={seed || ''}
                onChange={(e) => setSeed(e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>
        </details>

        {/* Token Estimate */}
        <div className="bg-secondary/50 rounded-lg p-4 space-y-1">
          <p className="p2 font-medium">Estimated Usage</p>
          <p className="p2">Input Tokens: {tokenEstimate.inputTokens}</p>
          <p className="p2">Output Tokens: {tokenEstimate.outputTokens}</p>
          <p className="p1 font-semibold">
            Estimated Cost: ${tokenEstimate.totalCost.toFixed(4)} {tokenEstimate.currency}
          </p>
        </div>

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
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Image
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
