import { Request, Response } from 'express';
import { RecordModel } from '../models/Record';

 const createRecord = async (req: Request, res: Response) => {
  const record = new RecordModel(req.body);
  await record.save();
  res.status(201).json(record);
};

 const getRecords = async (_req: Request, res: Response) => {
  const records = await RecordModel.find().sort({ createdAt: -1 });
  res.json(records);
};

const getRecord = async (req: Request, res: Response) => {
  const { id } = req.params;
  const record = await RecordModel.findById(id);

  if (!record) {
    return res.status(404).json({ message: 'Record not found' });
  }

  res.json(record);
};

const updateRecord = async (req: Request, res: Response) => {
  const { id } = req.params;
  const record = await RecordModel.findByIdAndUpdate(id, req.body, { new: true });
  if (!record) {
    return res.status(404).json({ message: 'Record not found' });
  }
    res.json(record);
};

const deleteRecord = async (req: Request, res: Response) => {
  const { id } = req.params;
  const record = await RecordModel.findByIdAndDelete(id);
  if (!record) {
    return res.status(404).json({ message: 'Record not found' });
  }
    res.json({ message: 'Record deleted' });
};

export default {
  getRecord,
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
};
