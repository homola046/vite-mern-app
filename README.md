# vite-mern-app
Vite React with connecting to MongoDB, advanced autentization with upload image to cloudinary.com, cart, Notepad.

Uploaded at Render.com: (https://undercode-artist.onrender.com/)

install: npm run install-all
build: cd client && npm run build
env backend: {
 Create an .env file in the server folder: 
    PORT=5000
    MONGO_URI=
    JWT_SECRET=
    CLIENT_URL=http://localhost:5173
    BACKEND_URL=https://vercel.app
    CLOUDINARY_CLOUD_NAME=
    CLOUDINARY_API_KEY=
    CLOUDINARY_API_SECRET=
    NODE_ENV=development
}
env frontend: {
  Create an .env file in the client folder: 
    VITE_API_URL=http://localhost:5000/api/users
}

Good Luck & HF
