import express from 'express';
import { v2 as cloudinary } from 'cloudinary';
import Post from '../models/Post.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/multer.js';
import { checkPostOwner } from '../middleware/post.js';

const router = express.Router();

const uploadPostImage = async (filePath) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  const result = await cloudinary.uploader.upload(filePath, {
    folder: 'mern_posts',
    resource_type: 'image',
  });

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  return result.secure_url;
};

// GET /api/posts – get all notes/posts
router.get('/', protect, async (req, res) => {
  try {
    const posts = await Post.find({}).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch posts.' });
  }
});

// GET /api/posts/:id – get a single note/post
router.get('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch post.' });
  }
});

// POST /api/posts – create a new note/post (including optional image)
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const { title, content, image } = req.body;

    if (!title || !content) {
      if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    let finalImageUrl = image || '';
    if (req.file) {
      finalImageUrl = await uploadPostImage(req.file.path);
    }

    const post = await Post.create({
      title,
      content,
      image: finalImageUrl,
      autorId: req.user._id,
      autorName: `${req.user.name} ${req.user.surname}`,
      autorEmail: req.user.email,
      autorAge: req.user.age,
      autorImage: req.user.image,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to create post.' });
  }
});

// PUT /api/posts/:id – update a note/post (author only)
router.put('/:id', protect, checkPostOwner, upload.single('image'), async (req, res) => {
  try {
    const { title, content } = req.body;
    const post = req.post; // Loaded from the checkPostOwner middleware

    if (req.file) {
      post.image = await uploadPostImage(req.file.path);
    }

    post.title = title || post.title;
    post.content = content || post.content;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: error.message || 'Failed to update post.' });
  }
});

// DELETE /api/posts/:id – delete a note/post (author only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

       // Ověření, že req.user existuje a patří mu příspěvek
    if (!req.user || post.autorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own posts.' });
    }

    await post.deleteOne();
    res.status(200).json({ message: 'Post removed successfully.', id: req.params.id });
  } catch (error) {
    console.error('[Delete Post Error]:', error.message);
    res.status(500).json({ message: 'Failed to delete post.' });
  }
});

export default router;
