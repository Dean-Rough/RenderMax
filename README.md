# RenderMax

AI-Powered Space Rendering & Animation Tool

Transform your SketchUp designs into photorealistic renders using state-of-the-art AI models (Imagen 4 / Nano Banana) and bring them to life with video generation (Veo 3 / 3.1).

## Features

### 🎨 Image Generation
- Upload moodboard and inspiration images
- Configure space parameters (type, population, lighting)
- Choose between Nano Banana (fast) or Imagen 4 (quality)
- Real-time token usage estimation
- Advanced parameters: aspect ratio, negative prompts, guidance scale, seed control

### ✏️ Image Editing
- Prompt-based editing for entire image
- Pen tool for selective inpainting
- Mark specific areas for regeneration
- Download edited results

### 🎬 Video Generation
- Animate generated images with Veo 3/3.1
- Control duration, aspect ratio, and animation style
- Download generated videos

### 📚 Session History
- Track all generated images and videos
- Quick access to previous generations
- Delete unwanted items

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Font**: Google Outfit
- **AI Models**: Kie AI (Imagen, Veo)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Kie AI API key

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd RenderMax
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` and add your Kie AI API key:
\`\`\`
KIE_AI_API_KEY=your_kie_ai_api_key_here
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Quick Start with Claude Code (Cursor AI)

If you're using Claude Code in Cursor, you can set up and run the project with these simple commands:

1. **Clone and setup**:
   Ask Claude Code: "Clone this repo, install dependencies, and set up the environment"

2. **Run the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Build for production**:
   \`\`\`bash
   npm run build
   npm start
   \`\`\`

**Note**: Make sure your `.env` file contains a valid `KIE_AI_API_KEY` before running.

## Usage

### Workflow: SketchUp Scene → Photorealistic Render

RenderMax is designed to transform your SketchUp designs into photorealistic images while **strictly preserving the original geometry and perspective**.

1. **Transform SketchUp to Photorealistic Image**:
   - **Upload your SketchUp scene** (required) - Take a screenshot of your SketchUp design
   - **Add moodboard images** (optional) - Upload up to 4 reference images for materials, lighting, and style
   - **Select AI model**: Nano Banana (fast) or Imagen 4 (highest quality)
   - **Configure space parameters**:
     - Type of space (living room, office, etc.)
     - Population level (none, sparse, mild, busy)
     - Lighting levels and temperature
   - **Enter transformation instructions**: Describe materials, textures, lighting, atmosphere
   - **Choose aspect ratio**: Retain original or select portrait/landscape
   - Click "Transform to Photorealistic"

   **Key Feature**: The geometry, camera angle, and spatial proportions from your SketchUp scene are preserved exactly. Only materials, lighting, and photorealistic details are added.

2. **Refine the Generated Image**:
   - Switch to the "Edit" tab
   - Use the **pen tool** to mark specific areas for regeneration
   - Enter refinement instructions
   - Click "Apply Edit"

3. **Animate the Scene**:
   - Switch to the "Video" tab
   - Select Veo 3 or 3.1 model
   - Describe the animation
   - Configure duration and parameters
   - Click "Generate Video"

4. **Download Results**:
   - Use the download buttons to save images and videos

## Design System

### Typography
- **H1**: Large headings (48px, Bold)
- **H2**: Section headings (30px, Semibold)
- **P1**: Body text (16px, Normal)
- **P2**: Secondary text (14px, Normal, Muted)

### Grid System
- 12-column grid with 24px gaps
- Uniform 24px padding throughout

### Colors
- Neutral palette with high contrast
- Focus on content and functionality

## API Endpoints

- `POST /api/generate-image` - Generate new images
- `POST /api/edit-image` - Edit existing images
- `POST /api/generate-video` - Generate videos from images

## Development

\`\`\`bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
\`\`\`

## License

ISC

## Author

Built for professional space designers using SketchUp
