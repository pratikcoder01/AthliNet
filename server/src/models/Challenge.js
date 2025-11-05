import mongoose from 'mongoose';

const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    coverImageUrl: String,
    startAt: Date,
    endAt: Date,
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    metrics: {
      target: { type: Number, default: 0 },
      unit: { type: String, default: 'reps' }
    }
  },
  { timestamps: true }
);

export default mongoose.model('Challenge', challengeSchema);

