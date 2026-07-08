import mongoose, { Schema, Document } from 'mongoose';

export interface IActivity extends Document {
  type: string;
  duration: number;
  userId: string;
  date: Date;
}

const activitySchema = new Schema<IActivity>({
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  userId: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

export const Activity = mongoose.model<IActivity>('Activity', activitySchema);
