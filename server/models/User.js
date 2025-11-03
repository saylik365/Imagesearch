import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String },
  provider: { type: String },
  providerId: { type: String }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
