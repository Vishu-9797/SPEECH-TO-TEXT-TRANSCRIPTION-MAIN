# Speech to Text Transcription

A modern, real-time speech-to-text transcription web application built with React and TypeScript. This application provides instant voice transcription directly in your browser with support for multiple languages.

## ✨ Features

- **Real-time Transcription**: Instant speech-to-text conversion as you speak
- **Multilingual Support**: Supports 12+ languages including English, Spanish, French, German, and more
- **Browser-based**: No server required - runs entirely in your browser using Web Speech API
- **Modern UI**: Clean, responsive interface built with shadcn/ui and Tailwind CSS
- **Export Options**: Copy or download your transcribed text
- **File Upload Ready**: Infrastructure prepared for future audio file transcription

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Modern browser with Web Speech API support (Chrome, Edge recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd speech-to-text-transcription
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🏗️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Routing**: React Router DOM

## 🌐 Browser Compatibility

This application uses the Web Speech API, which is supported in:
- Google Chrome (recommended)
- Microsoft Edge
- Safari (limited support)

**Note**: Firefox does not currently support the Web Speech API.

## 📱 Usage

1. **Select Language**: Choose your preferred language from the dropdown
2. **Start Recording**: Click the microphone button to begin transcription
3. **Speak Clearly**: The app will transcribe your speech in real-time
4. **Stop Recording**: Click the stop button when finished
5. **Export Text**: Copy or download your transcribed text

## 🔧 Configuration

The application supports various languages out of the box. Language codes are configured in the `LanguageSelector` component and can be easily modified to add or remove supported languages.

## 📦 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

### Deploy to Netlify/Vercel

1. Build the project: `npm run build`
2. Upload the `dist` folder to your hosting service
3. Configure your hosting service to serve `index.html` for all routes (SPA routing)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Known Issues

- Web Speech API requires HTTPS in production environments
- Some browsers may require user permission for microphone access
- Transcription accuracy depends on audio quality and speaking clarity

## 🔮 Future Enhancements

- Audio file upload and transcription
- Custom vocabulary and training
- Real-time translation
- Voice commands and shortcuts
- Transcription history and management
