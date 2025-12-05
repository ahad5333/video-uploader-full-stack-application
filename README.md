# Video AI Full Stack Application

A modern, full-stack video application built with Next.js, featuring user authentication, video uploads, and a TikTok-style vertical video feed.

## 🚀 Technologies Used

### Frontend
- **[Next.js 16 (App Router)](https://nextjs.org/)**: The React framework for the web, utilizing the latest App Router for routing and layouts.
- **[React 19](https://react.dev/)**: The library for web and native user interfaces.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[ImageKit](https://imagekit.io/)**: For handling video uploads, storage, and real-time transformations.

### Backend
- **Next.js API Routes**: Serverless functions for handling API requests.
- **[MongoDB](https://www.mongodb.com/)**: A document-based database for storing user and video data.
- **[Mongoose](https://mongoosejs.com/)**: Elegant MongoDB object modeling for Node.js.
- **[NextAuth.js](https://next-auth.js.org/)**: Authentication solution for Next.js applications (Credentials Provider).
- **[Zod](https://zod.dev/)**: TypeScript-first schema declaration and validation library.

## ✨ Key Features

- **User Authentication**: Secure Sign Up and Login functionality using NextAuth.js.
- **Video Upload**: Seamless video uploading integration with ImageKit.
- **Vertical Video Feed**: optimized for mobile-style vertical video viewing (1080x1920).
- **Responsive Design**: Fully responsive UI built with Tailwind CSS.
- **Database Integration**: Robust data management with MongoDB and Mongoose schemas for Users and Videos.

## 🛠️ Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- **Node.js**: Ensure you have Node.js installed (v18+ recommended).
- **MongoDB**: You need a MongoDB connection string (local or Atlas).
- **ImageKit Account**: Sign up for ImageKit to get your API keys.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd video-ai-full-stack-application
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root directory and add the following variables:

    ```env
    # Database
    MONGODB_URL=your_mongodb_connection_string

    # Authentication
    NEXTAUTH_SECRET=your_nextauth_secret
    NEXTAUTH_URL=http://localhost:3000

    # ImageKit
    IMAGEKIT_PUBLIC_KEY=your_public_key
    IMAGEKIT_PRIVATE_KEY=your_private_key
    IMAGEKIT_URL_ENDPOINT=your_url_endpoint
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

- **`app/`**: Contains the Next.js App Router pages and API routes.
    - **`api/`**: Backend API endpoints (Auth, Videos, etc.).
    - **`components/`**: Reusable React components.
- **`lib/`**: Utility functions and configurations (Database connection, Auth options).
- **`models/`**: Mongoose schemas for database models (`User`, `Video`).
- **`public/`**: Static assets.
- **`types/`**: TypeScript type definitions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
