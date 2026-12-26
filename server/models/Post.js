import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, default: '' },
    autorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    autorName: { type: String, required: true },
    autorEmail: { type: String, required: true },
    autorAge: { type: Number },
    autorImage: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
