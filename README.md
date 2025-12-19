# AskEase - AI-Powered Text Assistant

AskEase is a modern, cloud-based AI-powered text assistant that helps you transform and improve your writing effortlessly. Built with React and powered by Supabase's serverless functions, it provides a seamless experience for text rewriting, enhancement, and more.

## ✨ Features

- **AI-Powered Text Processing**:Uses Gemini Flash 2.5 model. Leverage advanced AI to rewrite, enhance, and transform your text
- **Multiple Actions**: Choose from various text transformation options (rewrite, summarize, etc.)
- **Real-time Processing**: Instant results with loading indicators
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Cloud-Native**: No backend server required - fully hosted on Supabase
- **Modern UI**: Built with Shadcn UI components and Tailwind CSS

## 🛠️ Tech Stack

### Frontend

- **React 18** - Modern React with hooks
- **Applied AI** - Gemini Flash 2.5 model
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Beautiful, accessible UI components
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching

### Backend & Infrastructure

- **Supabase** - Backend-as-a-Service (BaaS)
  - Database (PostgreSQL)
  - Authentication
  - Serverless Functions (Edge Functions)
  - Real-time subscriptions

### Development Tools

- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Bun** - Fast JavaScript runtime (alternative to npm)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **bun** package manager
- **Supabase CLI** (for local development)

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ask-ease-ai-main
   ```

2. **Install dependencies**

   ```bash
   # Using npm
   npm install

   # Or using bun (recommended for faster installs)
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
   ```

## 🏗️ Setup

1. **Start the development server**

   ```bash
   # Using npm
   npm run dev

   # Or using bun
   bun run dev
   ```

2. **Open your browser**
   Navigate to `http://localhost:5173` to see the application.

## 📖 Usage

1. **Enter your text** in the textarea
2. **Select an action** from the dropdown (rewrite, summarize, etc.)
3. **Click "Ask AI"** to process your text
4. **View the result** in the output section below

### Available Actions

- **Rewrite**: Rephrase your text while maintaining the original meaning
- **Summarize**: Create a concise summary of your content
- **Enhance**: Improve grammar, style, and readability
- And more actions available through the AI service

## 🚀 Deployment

This project is designed for cloud deployment using Supabase:

1. **Deploy to Supabase**

   ```bash
   supabase functions deploy ask
   ```

2. **Build for production**

   ```bash
   npm run build
   ```

3. **Deploy the frontend**
   Host the `dist` folder on any static hosting service (Vercel, Netlify, etc.)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- **Supabase** for providing an excellent BaaS platform
- **Shadcn** for beautiful UI components
- **OpenAI** for powering the AI capabilities
- **The React community** for amazing tools and libraries

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---


