// Kie AI API Client for Imagen and Veo models

export interface ImageGenerationParams {
  model: 'nano-banana' | 'imagen-4';
  prompt: string;
  moodboardImage?: string; // base64
  inspirationImage?: string; // base64
  spaceType?: string;
  population?: 'none' | 'sparse' | 'mild' | 'busy';
  lightingLevel?: number; // 0-100
  lightingTemp?: number; // Kelvin (2700-6500)
  additionalInfo?: string;
  // Model-specific parameters
  aspectRatio?: string;
  negativePrompt?: string;
  guidanceScale?: number;
  numberOfImages?: number;
  seed?: number;
  outputFormat?: 'jpeg' | 'png' | 'webp';
}

export interface ImageEditParams {
  model: 'nano-banana' | 'imagen-4';
  originalImage: string; // base64
  prompt: string;
  mask?: string; // base64 for inpainting
  guidanceScale?: number;
  seed?: number;
}

export interface VideoGenerationParams {
  model: 'veo-3' | 'veo-3.1';
  imagePrompt: string; // base64 image
  prompt: string;
  duration?: number; // seconds
  aspectRatio?: string;
  guidanceScale?: number;
  seed?: number;
}

export interface TokenEstimate {
  inputTokens: number;
  outputTokens: number;
  totalCost: number;
  currency: string;
}

// Token estimation logic (rough estimates)
export function estimateTokens(params: ImageGenerationParams): TokenEstimate {
  let inputTokens = 0;

  // Base prompt tokens
  inputTokens += Math.ceil(params.prompt.length / 4);

  // Image tokens (rough estimate: ~85 tokens per image)
  if (params.moodboardImage) inputTokens += 85;
  if (params.inspirationImage) inputTokens += 85;

  // Additional text
  if (params.additionalInfo) inputTokens += Math.ceil(params.additionalInfo.length / 4);
  if (params.spaceType) inputTokens += Math.ceil(params.spaceType.length / 4);

  // Output tokens (image generation)
  const outputTokens = params.model === 'imagen-4' ? 1000 : 500;

  // Cost estimation (placeholder - update with actual Kie AI pricing)
  const inputCost = (inputTokens / 1000) * 0.01;
  const outputCost = (outputTokens / 1000) * 0.03;

  return {
    inputTokens,
    outputTokens,
    totalCost: inputCost + outputCost,
    currency: 'USD'
  };
}

export async function generateImage(params: ImageGenerationParams): Promise<string> {
  const apiKey = process.env.KIE_AI_API_KEY;

  if (!apiKey) {
    throw new Error('KIE_AI_API_KEY not found in environment variables');
  }

  // Build the full prompt with emphasis on geometry preservation
  let fullPrompt = '';

  // Emphasize that this is a SketchUp scene transformation
  if (params.inspirationImage) {
    fullPrompt = `Transform the provided SketchUp scene into a photorealistic image. CRITICAL: Preserve the exact geometry, perspective, camera angle, and spatial proportions from the SketchUp scene. Do not alter the architectural structure or viewpoint. `;
  }

  // Add style reference from moodboard
  if (params.moodboardImage) {
    fullPrompt += `Use the provided moodboard image(s) as style reference for materials, textures, lighting quality, and atmosphere only. `;
  }

  // User's transformation instructions
  fullPrompt += params.prompt;

  if (params.spaceType) {
    fullPrompt += ` | Space type: ${params.spaceType}`;
  }

  if (params.population) {
    fullPrompt += ` | Population level: ${params.population}`;
  }

  if (params.lightingLevel !== undefined) {
    fullPrompt += ` | Lighting level: ${params.lightingLevel}%`;
  }

  if (params.lightingTemp !== undefined) {
    fullPrompt += ` | Lighting temperature: ${params.lightingTemp}K`;
  }

  if (params.additionalInfo) {
    fullPrompt += ` | Additional: ${params.additionalInfo}`;
  }

  // Reinforce geometry preservation
  fullPrompt += ` | IMPORTANT: Maintain exact geometry and perspective from the SketchUp scene.`;

  // Call Kie AI API
  const response = await fetch('https://api.kie.ai/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: params.model,
      prompt: fullPrompt,
      reference_images: [
        params.moodboardImage,
        params.inspirationImage
      ].filter(Boolean),
      negative_prompt: params.negativePrompt,
      guidance_scale: params.guidanceScale || 7.5,
      num_images: params.numberOfImages || 1,
      seed: params.seed,
      aspect_ratio: params.aspectRatio || '16:9',
      output_format: params.outputFormat || 'png'
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Kie AI API error: ${response.status} - ${error}`);
  }

  const data = await response.json();

  // Return the first generated image as base64
  return data.images?.[0]?.b64_json || data.data?.[0]?.b64_json || '';
}

export async function editImage(params: ImageEditParams): Promise<string> {
  const apiKey = process.env.KIE_AI_API_KEY;

  if (!apiKey) {
    throw new Error('KIE_AI_API_KEY not found in environment variables');
  }

  const endpoint = params.mask
    ? 'https://api.kie.ai/v1/images/inpainting'
    : 'https://api.kie.ai/v1/images/variations';

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: params.model,
      image: params.originalImage,
      mask: params.mask,
      prompt: params.prompt,
      guidance_scale: params.guidanceScale || 7.5,
      seed: params.seed
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Kie AI API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.images?.[0]?.b64_json || data.data?.[0]?.b64_json || '';
}

export async function generateVideo(params: VideoGenerationParams): Promise<string> {
  const apiKey = process.env.KIE_AI_API_KEY;

  if (!apiKey) {
    throw new Error('KIE_AI_API_KEY not found in environment variables');
  }

  const response = await fetch('https://api.kie.ai/v1/videos/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: params.model,
      image_prompt: params.imagePrompt,
      prompt: params.prompt,
      duration: params.duration || 5,
      aspect_ratio: params.aspectRatio || '16:9',
      guidance_scale: params.guidanceScale || 7.5,
      seed: params.seed
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Kie AI API error: ${response.status} - ${error}`);
  }

  const data = await response.json();

  // Return video URL or base64
  return data.video?.url || data.video?.b64_json || '';
}
