import mongoose, { Document, Schema } from 'mongoose';
import { IUsuario } from './Usuario';

export interface RecordChange {
  field: string;
  previous?: unknown;
  current?: unknown;
}
export interface Record {
  _id: string;
  relatedEntityType: string;
  relatedEntityId: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  changes?: RecordChange[];
  performedBy?: string | { _id: string; name: string };
  createdAt?: string;
  updatedAt?: string;
}

const RecordSchema = new mongoose.Schema({
  relatedEntityType: { type: String, required: true },
  relatedEntityId: { type: String, required: true },
  action: { type: String, enum: ['CREATE', 'UPDATE', 'DELETE'], required: true },
  changes: [
    {
      field: String,
      previous: mongoose.Schema.Types.Mixed,
      current: mongoose.Schema.Types.Mixed,
    },
  ],
  performedBy: { type: String },
}, { timestamps: true });

export const RecordModel = mongoose.model('Record', RecordSchema);
