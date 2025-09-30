import { NextResponse } from 'next/server';

import { connectToDb } from '@/lib/mongodb';

import { athletes } from '@/data/athletes';

import { UserWithoutId } from '@/types/user';

export async function POST() {
  try {
    const { db } = await connectToDb();

    const currentSeason = await db
      .collection('seasons')
      .findOne({ year: 2025 });

    const createdAthletes = [];

    for (const athlete of athletes) {
      const newAthlete: UserWithoutId = {
        firstName: athlete.firstName.trim(),
        lastName: athlete.lastName.trim(),
        gender: athlete.gender as 'M' | 'F',
        graduationYear: athlete.graduationYear,
        splitSheetPosition: athlete.splitSheetPosition,
        seasonsParticipatedIn: currentSeason ? [currentSeason._id] : [],
        meta: {
          isAdmin: false,
          isCoach: false,
          isAthlete: true,
          isManager: false,
          isParent: false,
          hasCustomPin: false
        },
        meetStatsAccess: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const createdAthlete = await db.collection('users').insertOne(newAthlete);

      createdAthletes.push({ _id: createdAthlete.insertedId, ...newAthlete });
    }

    return NextResponse.json(createdAthletes);
  } catch (error: unknown) {
    console.error('Error creating athletes:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
