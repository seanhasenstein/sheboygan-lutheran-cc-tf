import { NextResponse } from 'next/server';

import { connectToDb } from '@/lib/mongodb';
import { seasonMeets } from '@/data';
import { CalendarEventWithoutId, SeasonMeetWithoutId } from '@/types';

export async function POST() {
  try {
    const { db } = await connectToDb();

    const currentSeason = await db
      .collection('seasons')
      .findOne({ year: 2025 });

    const currentSeasonId = currentSeason?._id;

    const createdCalendarEvents = [];
    const createdMeets = [];

    // loop over seasonMeets => create calendarEvent, connect to programMeet, and create seasonMeet

    for (const meet of seasonMeets) {
      const now = new Date();

      const newCalendarEvent: CalendarEventWithoutId = {
        category: 'CC',
        type: 'MEET',
        startDate: meet.startDate,
        endDate: meet.startDate,
        name: meet.name,
        createdAt: now,
        updatedAt: now
      };

      if (meet.meta) {
        newCalendarEvent.meta = {};
        if (meet.meta.dismissal)
          newCalendarEvent.meta.dismissal = meet.meta.dismissal;
        if (meet.meta.departure)
          newCalendarEvent.meta.departure = meet.meta.departure;
        if (meet.meta.return) newCalendarEvent.meta.return = meet.meta.return;
        if (meet.meta.boysVarsity)
          newCalendarEvent.meta.boysVarsity = meet.meta.boysVarsity;
        if (meet.meta.boysJV) newCalendarEvent.meta.boysJV = meet.meta.boysJV;
        if (meet.meta.girlsVarsity)
          newCalendarEvent.meta.girlsVarsity = meet.meta.girlsVarsity;
        if (meet.meta.girlsJV)
          newCalendarEvent.meta.girlsJV = meet.meta.girlsJV;
      }

      if (meet.notes) {
        newCalendarEvent.notes = meet.notes;
      }

      const createdCalendarEvent = await db
        .collection('calendarEvents')
        .insertOne(newCalendarEvent);

      createdCalendarEvents.push({
        _id: createdCalendarEvent.insertedId,
        ...newCalendarEvent
      });

      // connect to programMeet
      if (currentSeasonId && meet.name) {
        const programMeet = await db.collection('programMeets').findOne({
          name: meet.name,
          type: 'CC'
        });

        if (programMeet) {
          const newSeasonMeet: SeasonMeetWithoutId = {
            type: 'CC',
            season: currentSeasonId,
            programMeet: programMeet._id,
            calendarEvent: createdCalendarEvent.insertedId,
            name: meet.name,
            abbreviation: meet.abbreviation,
            location: meet.location,
            createdAt: now,
            updatedAt: now
          };

          const createdSeasonMeet = await db
            .collection('seasonMeets')
            .insertOne(newSeasonMeet);

          createdMeets.push({
            _id: createdSeasonMeet.insertedId,
            ...newSeasonMeet
          });

          console.log(
            `Created season meet: id: ${createdSeasonMeet.insertedId} - ${newSeasonMeet.name} `
          );
        }
      }
    }

    return NextResponse.json({
      success: true,
      createdCalendarEvents,
      createdMeets
    });
  } catch (error: unknown) {
    console.error('Error creating meets:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
