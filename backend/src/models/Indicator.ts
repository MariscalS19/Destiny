import { Schema, model, Document } from 'mongoose';

interface IIndicator extends Document {
  name: string;
  category: 'Economía' | 'Cultura' | 'Social';
  unit: string; // Ej: "USD/mes", "Descripción", "Escala 1-5"
}

const indicatorSchema = new Schema<IIndicator>({
  name: { type: String, required: true },
  category: { type: String, enum: ['Economía', 'Cultura', 'Social'], required: true },
  unit: { type: String, required: true }
});

export const Indicator = model<IIndicator>('Indicator', indicatorSchema);
