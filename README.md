# Local Background Remover

A privacy-focused, in-browser background removal tool powered by WebAssembly. This application processes images entirely on your device, ensuring that your data never leaves your browser.

## Features

- **100% Client-Side Processing**: Powered by `@imgly/background-removal` and WebAssembly, no data is sent to external servers.
- **Drag & Drop Interface**: Intuitive file upload with drag and drop support.
- **Real-time Comparison**: Interactive slider to compare original and processed images side-by-side.
- **Performance Optimized**: Built with Next.js 15 and React 19 for optimal performance.
- **Modern UI**: Clean, dark-mode design with glassmorphism effects using Tailwind CSS v4.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Core Engine**: [@imgly/background-removal](https://github.com/imgly/background-removal-js)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/bg-remover.git
   cd bg-remover
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to use the application.

## Usage

1. **Upload**: Drag and drop an image (JPEG, PNG, WebP) onto the upload area.
2. **Process**: The background removal process starts automatically.
3. **Compare**: Use the slider to compare the original image with the background-removed version.
4. **Download**: Click the download button to save your processed image as a PNG with transparency.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
