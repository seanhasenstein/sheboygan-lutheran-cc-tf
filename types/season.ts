import { ObjectId } from 'mongodb';

export type ActiveSeason = {
  _id: ObjectId;
  year: number;
  type: 'CC' | 'TF';
  createdAt: Date;
  updatedAt: Date;
};

export type Season = {
  _id: ObjectId;
  year: number;
  type: 'CC' | 'TF';
  createdAt: Date;
  updatedAt: Date;
};
