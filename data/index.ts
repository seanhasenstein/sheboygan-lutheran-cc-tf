import { SeasonMeetWithoutId } from '@/types';

const ccType = 'CC';

export const progamMeets = [
  {
    type: ccType,
    name: 'Kettle Moraine Lutheran',
    locations: ['Jackson, WI'],
    abbreviation: 'KML'
  },
  {
    type: ccType,
    name: 'Lancer Invite',
    locations: ['@UW Parkside Kenosha, WI'],
    abbreviation: 'Parkside'
  },
  {
    type: ccType,
    name: 'Poynette Invite',
    locations: ['Poynette, WI'],
    abbreviation: 'Poynette'
  },
  {
    type: ccType,
    name: 'Crusader Challenge',
    locations: ['Sheboygan Lutheran'],
    abbreviation: 'Crusader'
  },
  {
    type: ccType,
    name: 'Smiley Invite',
    locations: ['Wausau, WI'],
    abbreviation: 'Smiley'
  },
  {
    type: ccType,
    name: 'Mishicot Invite',
    locations: ['Mishicot, WI'],
    abbreviation: 'Mishicot'
  },
  {
    type: ccType,
    name: 'Sheboygan County Meet',
    locations: ['Sheboygan Lutheran'],
    abbreviation: 'County'
  },
  {
    type: ccType,
    name: 'Night Fall Meet',
    locations: ['Green Lake, WI'],
    abbreviation: 'Night'
  },
  {
    type: ccType,
    name: 'Lux-Casco Invite',
    locations: ['Luxemburg-Casco, WI'],
    abbreviation: 'Lux'
  },
  {
    type: ccType,
    name: 'Big East Conference Meet',
    locations: ['Two Rivers', 'Cedar Grove', 'Mishicot', 'Sheboygan Lutheran'],
    abbreviation: 'Big East'
  },
  {
    type: ccType,
    name: 'WIAA DIV 3 Sectional Meet',
    locations: ['Sheboygan Lutheran', 'Manitowoc Lutheran'],
    abbreviation: 'Sectionals'
  },
  {
    type: ccType,
    name: 'WIAA DIV 3 State Meet',
    locations: ['The Ridges in Wisconsin Rapids, WI'],
    abbreviation: 'State'
  },
  {
    type: ccType, // 2022
    name: 'Two Rivers Invite',
    locations: ['Two Rivers, WI'],
    abbreviation: 'Two Rivers'
  },
  {
    type: ccType, // 2022
    name: 'Concordia Classic',
    locations: ['Sheboygan Lutheran'],
    abbreviation: 'CUW'
  },
  {
    type: ccType, // 2022
    name: 'Ozaukee Meet',
    locations: ['Fredonia, WI'],
    abbreviation: 'Ozaukee'
  },
  {
    type: ccType, // 2022
    name: 'Hilltopper Classic',
    locations: ['St. Lawrence Seminary'],
    abbreviation: 'St. Lawrence'
  },
  {
    type: ccType, // 2022
    name: 'Lomira Invite',
    locations: ['Lomira, WI'],
    abbreviation: 'Lomira'
  },
  {
    type: ccType, // 2023
    name: 'Chilton Meet',
    locations: ['Chilton, WI'],
    abbreviation: 'Chilton'
  }
];

type SeasonMeetWithoutObjectIds = Omit<
  SeasonMeetWithoutId,
  | 'type'
  | 'season'
  | 'programMeet'
  | 'calendarEvent'
  | 'createdAt'
  | 'updatedAt'
>;

// add startDate, dismissal, departure, and return to SeasonMeetWithoutObjectIds
type SeasonMeetWithDates = SeasonMeetWithoutObjectIds & {
  startDate: Date;
  location: string;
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
};

export const seasonMeets: SeasonMeetWithDates[] = [
  {
    name: 'Kettle Moraine Lutheran',
    abbreviation: 'KML',
    location: 'Jackson, WI',
    startDate: new Date(2025, 7, 28, 16, 0, 0), // August 28, 2025 at 4:00 PM
    meta: {
      dismissal: new Date(2025, 7, 28, 14, 5, 0), // August 31, 2025 at 11:30 AM
      departure: new Date(2025, 7, 28, 14, 15, 0) // August, 28 2025 at 2:15 PM
    }
  },
  {
    name: 'Lancer Invite',
    abbreviation: 'Parkside',
    location: 'UW Parkside, Kenosha, WI',
    startDate: new Date(2025, 8, 2, 16, 30, 0), // September 2, 2025 at 4:30 PM
    meta: {
      dismissal: new Date(2025, 8, 2, 13, 37, 0), // September 2, 2025 at 1:37 PM
      departure: new Date(2025, 8, 2, 13, 45, 0) // September 2, 2025 at 1:45 PM
    }
  },
  {
    name: 'Poynette Invite',
    abbreviation: 'Poynette',
    location: 'Poynette, WI',
    startDate: new Date(2025, 8, 11, 16, 30, 0), // September 11, 2025 at 4:30 PM
    meta: {
      dismissal: new Date(2025, 8, 11, 13, 37, 0), // September 11, 2025 at 1:37 PM
      departure: new Date(2025, 8, 11, 13, 45, 0) // September 11, 2025 at 1:45 PM
    }
  },
  {
    name: 'Crusader Challenge',
    abbreviation: 'Crusader',
    location: 'Sheboygan Lutheran',
    startDate: new Date(2025, 8, 16, 16, 30, 0), // September 16, 2025 at 4:30 PM
    meta: {
      boysVarsity: new Date(2025, 8, 16, 16, 30, 0), // September 16, 2025 at 4:30 PM
      girlsVarsity: new Date(2025, 8, 16, 17, 15, 0), // September 16, 2025 at 5:15 PM
      boysJV: new Date(2025, 8, 16, 18, 0, 0), // September 16, 2025 at 6:00 PM
      girlsJV: new Date(2025, 8, 16, 18, 0, 0) // September 16, 2025 at 6:00 PM
    }
  },
  {
    name: 'Smiley Invite',
    abbreviation: 'Smiley',
    location: 'Wausau, WI',
    startDate: new Date(2025, 8, 20, 8, 30, 0), // September 20, 2025 at 8:30 AM
    meta: {
      boysVarsity: new Date(2025, 8, 20, 8, 30, 0), // September 20, 2025 at 8:30 AM
      girlsVarsity: new Date(2025, 8, 20, 9, 10, 0), // September 20, 2025 at 9:10 AM
      boysJV: new Date(2025, 8, 20, 9, 50, 0), // September 20, 2025 at 9:50 AM
      girlsJV: new Date(2025, 8, 20, 10, 30, 0) // September 20, 2025 at 10:30 AM
    }
  },
  {
    name: 'Mishicot Invite',
    abbreviation: 'Mishicot',
    location: 'Mishicot, WI',
    startDate: new Date(2025, 8, 25, 16, 0, 0), // September 25, 2025 at 4:00 PM
    meta: {
      dismissal: new Date(2025, 8, 25, 14, 5, 0), // September 25, 2025 at 2:05 PM
      departure: new Date(2025, 8, 25, 14, 15, 0) // September 25, 2025 at 2:15 PM
    }
  },
  {
    name: 'Sheboygan County Meet',
    abbreviation: 'County',
    location: 'Sheboygan Lutheran',
    startDate: new Date(2025, 8, 30, 16, 15, 0), // September 30, 2025 at 4:15 PM
    meta: {
      boysVarsity: new Date(2025, 8, 30, 16, 50, 0), // September 30, 2025 at 4:50 PM
      girlsVarsity: new Date(2025, 8, 30, 16, 15, 0), // September 30, 2025 at 4:15 PM
      boysJV: new Date(2025, 8, 30, 17, 25, 0), // September 30, 2025 at 5:25 PM
      girlsJV: new Date(2025, 8, 30, 17, 25, 0) // September 30, 2025 at 5:25 PM
    }
  },
  {
    name: 'Night Fall Meet',
    abbreviation: 'Night',
    location: 'Green Lake, WI',
    startDate: new Date(2025, 9, 3, 20, 0, 0), // October 3, 2025 at 8:00 PM
    meta: {
      departure: new Date(2025, 9, 3, 15, 30, 0), // October 3, 2025 at 3:30 PM
      return: new Date(2025, 9, 4, 0, 0, 0) // October 4, 2025 at 12:00 AM
    }
  },
  {
    name: 'Lux-Casco Invite',
    abbreviation: 'Lux',
    location: 'Luxemburg-Casco, WI',
    startDate: new Date(2025, 9, 10, 15, 45, 0), // October 10, 2025 at 3:45 PM
    meta: {
      dismissal: new Date(2025, 9, 10, 13, 40, 0), // October 10, 2025 at 1:40 PM
      departure: new Date(2025, 9, 10, 13, 50, 0) // October 10, 2025 at 1:50 PM
    }
  },
  {
    name: 'Big East Conference Meet',
    abbreviation: 'Big East',
    location: 'Two Rivers, WI',
    startDate: new Date(2025, 9, 18, 11, 0, 0), // October 18, 2025 at 11:00 AM
    meta: {
      departure: new Date(2025, 9, 18, 8, 0, 0), // October 18, 2025 at 8:00 AM
      boysVarsity: new Date(2025, 9, 18, 11, 45, 0), // October 18, 2025 at 11:45 AM
      girlsVarsity: new Date(2025, 9, 18, 11, 0, 0), // October 18, 2025 at 11:00 AM
      boysJV: new Date(2025, 9, 18, 12, 30, 0), // October 18, 2025 at 12:30 PM
      girlsJV: new Date(2025, 9, 18, 12, 30, 0) // October 18, 2025 at 12:30 PM
    }
  },
  {
    name: 'WIAA DIV 3 Sectional Meet',
    abbreviation: 'Sectionals',
    location: 'Sheboygan Lutheran',
    startDate: new Date(2025, 9, 25, 10, 30, 0), // October 25, 2025 at 10:30 AM
    notes: ['Meet at 10:30']
  },
  {
    name: 'WIAA DIV 3 State Meet',
    abbreviation: 'State',
    location: 'The Ridges - Wisconsin Rapids, WI',
    startDate: new Date(2025, 10, 1, 8, 0, 0), // November 1, 2025 at 8:00 AM
    notes: ['Details to follow']
  }
];
