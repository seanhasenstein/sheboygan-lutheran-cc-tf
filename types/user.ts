import { ObjectId } from 'mongodb';

export type User = {
  _id: ObjectId;
  firstName: string;
  lastName: string;
  gender: 'M' | 'F';
  graduationYear?: number;
  splitSheetPosition?: number;
  seasonsParticipatedIn?: ObjectId[];
  email?: string;
  phone?: string;
  meta: {
    isAdmin: boolean;
    isCoach: boolean;
    isAthlete: boolean;
    isManager: boolean;
    isParent: boolean;
    hasCustomPin?: boolean;
  };
  meetStatsAccess: ObjectId[];
  createdAt: Date;
  updatedAt: Date;
};

export type UserWithoutId = Omit<User, '_id'>;
