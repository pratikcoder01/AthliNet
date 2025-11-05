import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    avatarUrl: String,
    bio: String,
    sportTags: [String],
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    fitCoins: { type: Number, default: 0 },
    roles: { type: [String], default: ['user'] }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);

