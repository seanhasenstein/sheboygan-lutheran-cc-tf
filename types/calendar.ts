import { ObjectId } from 'mongodb';

export type CalendarEvent = {
  _id: ObjectId;
  category: 'CC' | 'TF';
  type: 'MEET' | 'PRACTICE' | 'NO_PRACTICE' | 'DAY_OFF' | 'OTHER';
  practice?: {
    type?: string;
    varsityOnly?: boolean;
  };
  startDate: Date;
  endDate: Date;
  name?: string;
  description?: string;
  meta?: {
    dismissal?: Date;
    departure?: Date;
    return?: Date;
    boysVarsity?: Date;
    boysJV?: Date;
    girlsVarsity?: Date;
    girlsJV?: Date;
  };
  notes?: string[];
  createdAt: Date;
  updatedAt: Date;
};

export type CalendarEventWithoutId = Omit<CalendarEvent, '_id'>;
