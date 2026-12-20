import { Counter } from '../models/Counter.js';

// Atomic sequence increment per admission cycle prevents collisions under concurrent submits.
export const generateApplicationNumber = async () => {
  const year = new Date().getFullYear() + 1;
  const key = `admission_${year}`;
  const counter = await Counter.findOneAndUpdate(
    { _id: key },
    { $inc: { seq: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  const padded = String(counter.seq).padStart(6, '0');
  return `RIS-${year}-${padded}`;
};
