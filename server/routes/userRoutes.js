import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/multer.js';

const router = express.Router();

// Sjednocené nastavení cookie 'jwt'
const sendTokenCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

// POST /api/users/upload
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided.' });
    }

    // Nastavení Cloudinary z proměnných prostředí (.env / Render Environment)
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    // 1. Nahrání souboru z disku (req.file.path) do Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'mern_users',
    });

    // 2. Smazání dočasného souboru z disku
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

     // 3. Pokud má uživatel platnou cookie 'jwt' (změna fotky v Dashboardu), aktualizujeme ho v DB
    let updatedUser = null;
    const token = req.cookies?.jwt;
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        updatedUser = await User.findByIdAndUpdate(
          decoded.userId,
          { image: result.secure_url },
          { new: true }
        ).select('-password');
      } catch (err) {
        // Neplatný token ignorujeme, vrátíme alespoň imageUrl
      }
    }

    return res.status(200).json({
      message: 'Obrázek byl úspěšně nahrán',
      imageUrl: result.secure_url,
      user: updatedUser, // Bude vyplněno v Dashboardu, null při registraci
    });

  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: error.message || 'Cloudinary upload failed.' });
  }
});

// POST /api/users/register
router.post('/register', upload.single('image'), async (req, res) => {
  try {
    const { name, surname, email, age, password, confirmPassword, image } = req.body;

    if (!name || !surname || !email || !age || !password || !confirmPassword) {
      if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }
    if (password !== confirmPassword) {
      if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    // Nastavení Cloudinary z proměnných prostředí (.env / Render Environment)
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    const userExists = await User.findOne({ email });
    if (userExists) {
      if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Email is already registered.' });
    }

    let finalImageUrl = image;
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'mern_users',
      });
      finalImageUrl = result.secure_url;
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      surname,
      email,
      age: Number(age),
      image: finalImageUrl,
      password: hashedPassword,
    });

    sendTokenCookie(res, user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      surname: user.surname,
      email: user.email,
      age: user.age,
      image: user.image,
    });
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: error.message || 'Registration failed.' });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      sendTokenCookie(res, user._id);
      res.json({
        _id: user._id,
        name: user.name,
        surname: user.surname,
        email: user.email,
        age: user.age,
        image: user.image,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error during sign-in.' });
  }
});

// POST /api/users/logout
router.post('/logout', (req, res) => {
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  res.cookie('jwt', '', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
    expires: new Date(0),
  });
  res.status(200).json({ message: 'You have been signed out gracefully.' });
});

// GET /api/users/me
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Unable to retrieve profile.' });
  }
});

// GET /api/users/
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Unable to retrieve member directory.' });
  }
});

export default router;
