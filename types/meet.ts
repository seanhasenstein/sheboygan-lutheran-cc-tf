import { ObjectId } from 'mongodb';

export type RaceStatus = 'FINISHED' | 'DNF' | 'DNR' | 'DQ';

export type Team = 'VARSITY' | 'JV';

type TempTopThirtyEntry = {
  rank: number;
  name: string;
  year: number;
  time: number;
};

export type ProgramMeet = {
  _id: ObjectId;
  type: 'CC' | 'TF';
  name: string;
  abbreviation: string;
  tempBoysTopThirty: TempTopThirtyEntry[];
  tempGirlsTopThirty: TempTopThirtyEntry[];
  createdAt: Date;
  updatedAt: Date;
};

export type TeamStats = {
  place: number;
  points: number;
  completeTeams: number;
  totalRunners: number;
};

export type AthleteResult = {
  _id: ObjectId;
  athlete: ObjectId;
  meet: ObjectId;
  mileOne?: number;
  mileTwo?: number;
  finishTime: number;
  mileOneSplit?: number;
  mileTwoSplit?: number;
  mileThreeSplit?: number;
  place: number;
  hasLettered: boolean;
  status: RaceStatus | null;
  team: Team | null;
  createdAt: Date;
  updatedAt: Date;
};

export type SeasonMeet = {
  _id: ObjectId;
  type: 'CC' | 'TF';
  season: ObjectId;
  programMeet: ObjectId;
  calendarEvent: ObjectId;
  name: string;
  abbreviation: string;
  location: string;
  address?: {
    street?: string;
    street2?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  boys?: {
    varsity?: TeamStats;
    juniorVarsity?: TeamStats;
  };
  girls?: {
    varsity?: TeamStats;
    juniorVarsity?: TeamStats;
  };
  athleteResults?: AthleteResult[];
  resultsUrl?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type SeasonMeetWithoutId = Omit<SeasonMeet, '_id'>;
