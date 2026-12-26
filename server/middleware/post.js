import Post from '../models/Post.js';

export const checkPostOwner = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    // Compare author ID with the logged-in user ID from the 'protect' middleware
    if (post.autorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to modify this post.' });
    }

    req.post = post;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error verifying post ownership.' });
  }
};
