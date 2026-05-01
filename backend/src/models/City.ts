import { Schema, model, Document } from 'mongoose';

interface ICity extends Document {
  name: string;
  country: string;
  tags: string[]; // Ej: ["playa", "tecnología"]
  requirements: string[]; // Ej: ["Inglés avanzado", "Visa"]
}

const citySchema = new Schema<ICity>({
  name: { type: String, required: true },
  country: { type: String, required: true },
  tags: [String],
  requirements: [String]
});

export const City = model<ICity>('City', citySchema);
