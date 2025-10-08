import { AthleteResult } from '@/types';

export const convertToMilliseconds = (value: string | number) => {
  const components = value.toString().split(/[:.]/);
  const hours =
    components.length === 4
      ? Number(components[0])
      : components.length === 3 && /.*:.*:/.test(value.toString())
      ? Number(components[0])
      : undefined;
  const minutes = hours
    ? Number(components[1])
    : value.toString().includes(':')
    ? Number(components[0])
    : undefined;
  const seconds = hours
    ? Number(components[2])
    : minutes
    ? Number(components[1])
    : Number(components[0]);
  const milliseconds = hours
    ? Number(components[3])
    : minutes
    ? Number(components[2])
    : seconds
    ? Number(components[1])
    : Number(components[0]);

  return (
    (hours || 0) * 60 * 60 * 1000 +
    (minutes || 0) * 60 * 1000 +
    (seconds || 0) * 1000 +
    (milliseconds || 0)
  );
};

export function calculateSplitsForTeam(
  team: AthleteResult[],
  letterTime: string | number
) {
  return team.map(r => {
    const letterTimeInMilliseconds = convertToMilliseconds(letterTime);

    const mileOne = r.mileOne ? convertToMilliseconds(r.mileOne) : 0;
    const mileTwo = r.mileTwo ? convertToMilliseconds(r.mileTwo) : 0;
    const finishTime = r.finishTime ? convertToMilliseconds(r.finishTime) : 0;

    const mileTwoSplit = mileTwo - mileOne;
    const mileThreeSplit = finishTime - mileTwo;

    return {
      ...r,
      mileOneSplit: mileOne,
      mileTwoSplit,
      mileThreeSplit,
      mileOne,
      mileTwo,
      finishTime,
      place:
        r.status !== 'FINISHED'
          ? undefined
          : r.place
          ? Number(r.place)
          : undefined,
      hasLettered:
        r.status === 'FINISHED' &&
        // !!r.place &&
        // typeof r.place === 'number' &&
        // r.place > 0 &&
        finishTime <= letterTimeInMilliseconds
    };
  });
}
