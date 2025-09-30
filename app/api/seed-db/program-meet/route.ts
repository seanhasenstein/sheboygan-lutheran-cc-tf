import { NextResponse } from 'next/server';
import { z } from 'zod';

import { connectToDb } from '@/lib/mongodb';
import { progamMeets } from '@/data';

export async function POST() {
  try {
    const { db } = await connectToDb();

    const createdProgramMeets = [];

    for (const pm of progamMeets) {
      const newProgramMeet = {
        type: pm.type,
        name: pm.name.trim(),
        abbreviation: pm.abbreviation.trim(),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const createdMeet = await db
        .collection('programMeets')
        .insertOne(newProgramMeet);

      createdProgramMeets.push({
        _id: createdMeet.insertedId,
        ...newProgramMeet
      });
    }

    return NextResponse.json(createdProgramMeets);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      const formattedErrors = error.issues.map(err => ({
        field: err.path.join('.'),
        message: err.message,
        received: 'received' in err ? err.received : undefined,
        expected: 'expected' in err ? err.expected : undefined
      }));

      return NextResponse.json(
        {
          error: 'Validation failed',
          type: 'VALIDATION_ERROR',
          details: formattedErrors
        },
        { status: 400 }
      );
    } else {
      console.error('Unexpected error:', error);

      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      );
    }
  }
}
