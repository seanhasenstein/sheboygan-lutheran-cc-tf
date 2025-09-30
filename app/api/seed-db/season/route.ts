import { NextResponse } from 'next/server';

import { connectToDb } from '@/lib/mongodb';

export async function POST() {
  try {
    const { db } = await connectToDb();

    const newSeason = {
      year: 2025,
      type: 'CC' as const,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const createdSeason = await db.collection('seasons').insertOne(newSeason);

    return NextResponse.json({
      _id: createdSeason.insertedId,
      ...newSeason
    });
  } catch (error: unknown) {
    console.error('Error creating season:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
