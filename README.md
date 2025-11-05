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

## Usage

1. **Generate an Image**:
   - Upload moodboard and inspiration images (optional)
   - Select your model (Nano Banana or Imagen 4)
   - Configure space parameters
   - Enter your prompt
   - Click "Generate Image"

2. **Edit the Image**:
   - Switch to the "Edit" tab
   - Use the pen tool to mark areas for editing (optional)
   - Enter edit instructions
   - Click "Apply Edit"

3. **Generate Video**:
   - Switch to the "Video" tab
   - Select Veo model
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
