import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    UserId: { type: String, required: true, unique: true }, // PK
    Username: { type: String, required: true, unique: true },
    Password: { type: String, required: true },
    Role: { type: String, enum: ['Admin', 'Staff', 'Customer'], default: 'Staff' }
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
