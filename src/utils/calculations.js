export function calculateStats(data) {

  const screenYears =
    ((data.screenTime * 365 * data.age) / 24 / 365).toFixed(1)

  const sleepYears =
    ((data.sleep * 365 * data.age) / 24 / 365).toFixed(1)

  const studyYears =
    ((data.study * 365 * data.age) / 24 / 365).toFixed(1)

  const gamingYears =
    ((data.gaming * 365 * data.age) / 24 / 365).toFixed(1)

  const musicYears =
    ((data.music * 365 * data.age) / 24 / 365).toFixed(1)

  return {
    screenYears,
    sleepYears,
    studyYears,
    gamingYears,
    musicYears,
  }
}

