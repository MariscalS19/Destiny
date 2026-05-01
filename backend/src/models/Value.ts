import { Schema, model, Document, Types } from 'mongoose';

interface IValue extends Document {
  cityId: Types.ObjectId; // Referencia a City
  indicatorId: Types.ObjectId; // Referencia a Indicator[cite: 1]
  data: any; // Aquí puede ir el "stats" (un 2500 o "Clima cálido")
  source: string; // "Oficial" o "Usuario: Hector"
  verified: boolean;
}

const valueSchema = new Schema<IValue>({
  cityId: { type: Schema.Types.ObjectId, ref: 'City', required: true },
  indicatorId: { type: Schema.Types.ObjectId, ref: 'Indicator', required: true },
  data: { type: Schema.Types.Mixed, required: true },
  source: { type: String, default: 'Oficial' },
  verified: { type: Boolean, default: false }
}, { timestamps: true }); // timestamps añade automáticamente fecha de creación

export const Value = model<IValue>('Value', valueSchema);
