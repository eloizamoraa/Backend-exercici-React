import mongoose from 'mongoose';
import { Record as RecordType, RecordModel } from '../models/Record';

const createRecord = async (data: Partial<RecordType>) => {
    const record = new RecordModel({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });
    return await record.save();
};

const getRecords = async (recordId: string) => {
    return await RecordModel.findById(recordId);
};

const updateRecord = async (recordId: string, data: Partial<RecordType>) => {
    return await RecordModel.findByIdAndUpdate(recordId, data, { new: true });
};

const deleteRecord = async (recordId: string) => {
    return await RecordModel.findByIdAndDelete(recordId);
};

export default {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
};