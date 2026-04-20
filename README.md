# Dashboard

A high-performance intelligence visualization platform.

## 🏠 Local Development Setup

To run this application on your local machine, follow these steps:

### Prerequisites
-   **Node.js**: v20 or higher.
-   **MongoDB**: Ensure a local instance is running, or have a MongoDB Atlas connection string ready.

### 1. File Setup
Extract the ZIP or clone the repository to your machine.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and copy the contents from `.env.example`. 
```bash
cp .env.example .env
```
Update the `MONGODB_URI` if you are using a remote cluster.

### 4. Database
If using local MongoDB, ensure the service is running:
-   **macOS**: `brew services start mongodb-community`
-   **Windows/Linux**: Start the `mongod` service.

### 5. Start Development
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

### 6. Production Build
To test the production bundle locally:
```bash
npm run build
npm start
```

## ☁️ Deployment to Vercel

This project is configured for seamless deployment on Vercel as a full-stack application.

### 1. Preparation
-   **Database**: Ensure you are using **MongoDB Atlas**. Local MongoDB will not work on Vercel.
-   **Static Files**: Vercel's filesystem is **ephemeral**. Files uploaded to `/uploads` will be lost when the serverless function cold-starts or restarts. For a production app, you should replace the local file storage in `intelligenceController.ts` with a cloud provider like **AWS S3**, **Google Cloud Storage**, or **Cloudinary**.

### 2. Steps to Deploy
1.  **Push to GitHub**: Initialize a git repo and push your code to GitHub.
2.  **Import to Vercel**: 
    -   Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
    -   Import your GitHub repository.
3.  **Configure Build Settings**:
    -   **Framework Preset**: Vite
    -   **Build Command**: `npm run build`
    -   **Output Directory**: `dist`
4.  **Environment Variables**:
    -   Add `MONGODB_URI`: Your Atlas connection string.
    -   Add `GEMINI_API_KEY`: Your Google AI SDK key.
    -   Add `VITE_VERCEL`: `true` (This helps the app detect the serverless environment).

### 3. vercel.json
The project includes a `vercel.json` that automatically handles:
-   API routing to Serverless Functions.
-   Single-Page Application (SPA) fallback routing.
-   Static asset serving.

## 📊 Sample CSV Format

Use the following format for batch uploading data:

```csv
title,description,lat,lng,type,source
"Border Watch Delta","Unauthorized movement detected at perimeter fence Alpha-4. Thermal signature confirmed.","34.0522","-118.2437","IMINT","Satellite Feed B"
"Safehouse Alpha Recon","HUMINT report indicating high-value target meeting scheduled at terminal 3.","34.0736","-118.4004","HUMINT","Field Operative 7"
"Social Media Sentiment","OSINT analysis of local chatter suggests rising civil unrest in the northern sector.","34.1478","-118.1445","OSINT","Public X Feed"
```

## 🛠 Tech Stack
- **Frontend**: React, Leaflet, Axios, Motion, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (Mongoose), Multer
- **Parsing**: PapaParse (CSV)
