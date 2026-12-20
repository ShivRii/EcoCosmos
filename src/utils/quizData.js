
const FALLBACK_QUIZZES = {
  5: [
    {
      id: 'c5-earth-001',
      question: 'Which gas do plants absorb from the air during photosynthesis?',
      options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
      correctAnswerIndex: 1,
      explanation: 'Plants absorb carbon dioxide and use sunlight and water to make their food.',
      difficulty: 'easy',
      topic: 'Climate',
    },
    {
      id: 'c5-space-002',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
      correctAnswerIndex: 2,
      explanation: 'Mars looks reddish because its surface contains iron-rich dust.',
      difficulty: 'easy',
      topic: 'Astronomy',
    },
    {
      id: 'c5-earth-003',
      question: 'What is the main source of energy for Earth?',
      options: ['The Moon', 'The Sun', 'The oceans', 'The wind'],
      correctAnswerIndex: 1,
      explanation: 'The Sun provides most of the energy that drives Earth’s climate and supports life.',
      difficulty: 'easy',
      topic: 'Climate',
    },
    {
      id: 'c5-space-004',
      question: 'What is the name of the natural satellite of Earth?',
      options: ['Mars', 'The Sun', 'The Moon', 'Venus'],
      correctAnswerIndex: 2,
      explanation: 'The Moon is Earth’s natural satellite and orbits our planet.',
      difficulty: 'easy',
      topic: 'Astronomy',
    },
    {
      id: 'c5-environment-005',
      question: 'Which action helps reduce air pollution?',
      options: [
        'Burning plastic',
        'Planting trees',
        'Burning more coal',
        'Wasting electricity',
      ],
      correctAnswerIndex: 1,
      explanation: 'Planting trees helps support healthier ecosystems. Reducing fossil-fuel use also helps reduce air pollution.',
      difficulty: 'easy',
      topic: 'Environmental',
    },
  ],

  9: [
    {
      id: 'c9-climate-001',
      question: 'Which process allows greenhouse gases to warm Earth’s surface?',
      options: [
        'They reflect all sunlight into space.',
        'They absorb and re-emit outgoing infrared radiation.',
        'They stop Earth from rotating.',
        'They remove oxygen from the atmosphere.',
      ],
      correctAnswerIndex: 1,
      explanation: 'Greenhouse gases absorb and re-emit infrared radiation, affecting Earth’s energy balance.',
      difficulty: 'medium',
      topic: 'Climate',
    },
    {
      id: 'c9-space-002',
      question: 'Why do planets remain in orbit around the Sun?',
      options: [
        'Because of magnetic forces alone',
        'Because of the balance between gravitational attraction and orbital motion',
        'Because there is no gravity in space',
        'Because the Sun pushes them away',
      ],
      correctAnswerIndex: 1,
      explanation: 'The Sun’s gravity continually changes a planet’s direction, while its orbital motion keeps it moving around the Sun.',
      difficulty: 'medium',
      topic: 'Orbital',
    },
    {
      id: 'c9-earth-003',
      question: 'What does a positive global temperature anomaly indicate?',
      options: [
        'Temperature is below the reference average.',
        'Temperature equals the reference average.',
        'Temperature is above the reference average.',
        'There is no temperature measurement.',
      ],
      correctAnswerIndex: 2,
      explanation: 'A positive anomaly means the measured temperature is higher than the specified reference-period average.',
      difficulty: 'medium',
      topic: 'Climate',
    },
    {
      id: 'c9-space-004',
      question: 'What is a solar flare?',
      options: [
        'A sudden release of energy from the Sun',
        'A new planet forming',
        'A lunar eclipse',
        'A meteor entering Earth’s atmosphere',
      ],
      correctAnswerIndex: 0,
      explanation: 'A solar flare is a sudden, intense release of energy from the Sun’s atmosphere.',
      difficulty: 'medium',
      topic: 'Solar',
    },
    {
      id: 'c9-environment-005',
      question: 'Which pollutant is commonly represented by the PM2.5 measurement?',
      options: [
        'Large visible dust particles only',
        'Fine airborne particles with diameters up to 2.5 micrometres',
        'Water vapour',
        'Carbon dioxide molecules',
      ],
      correctAnswerIndex: 1,
      explanation: 'PM2.5 refers to fine particulate matter with an aerodynamic diameter of 2.5 micrometres or less.',
      difficulty: 'medium',
      topic: 'Atmospheric',
    },
  ],

  11: [
    {
      id: 'c11-climate-001',
      question: 'Which statement best describes radiative forcing?',
      options: [
        'The rate of Earth’s rotation',
        'A change in Earth’s energy balance caused by an external influence',
        'The amount of oxygen dissolved in oceans',
        'The speed of atmospheric winds',
      ],
      correctAnswerIndex: 1,
      explanation: 'Radiative forcing describes a change in the balance between incoming and outgoing energy in the Earth system.',
      difficulty: 'hard',
      topic: 'Climate',
    },
    {
      id: 'c11-orbital-002',
      question: 'For a circular orbit around a central mass M, which expression gives orbital speed?',
      options: [
        'GM/r',
        '√(GM/r)',
        'GM/r²',
        '√(Gr/M)',
      ],
      correctAnswerIndex: 1,
      explanation: 'Equating gravitational force GMm/r² with centripetal force mv²/r gives v = √(GM/r).',
      difficulty: 'hard',
      topic: 'Orbital',
    },
    {
      id: 'c11-space-003',
      question: 'What does the absolute magnitude H of an asteroid primarily describe?',
      options: [
        'Its distance from Earth',
        'Its intrinsic brightness under a defined standard geometry',
        'Its orbital speed',
        'Its exact mass',
      ],
      correctAnswerIndex: 1,
      explanation: 'Absolute magnitude is a measure of intrinsic brightness. It does not directly provide an asteroid’s exact mass or diameter.',
      difficulty: 'hard',
      topic: 'Astronomy',
    },
    {
      id: 'c11-solar-004',
      question: 'Which solar region is primarily associated with the origin of many solar flares?',
      options: [
        'Regions of complex magnetic fields in the solar atmosphere',
        'The Earth-facing side of the Moon',
        'The outer edge of Earth’s magnetosphere',
        'The asteroid belt',
      ],
      correctAnswerIndex: 0,
      explanation: 'Solar flares are associated with the rapid release of magnetic energy in regions of complex solar magnetic fields.',
      difficulty: 'hard',
      topic: 'Solar',
    },
    {
      id: 'c11-atmosphere-005',
      question: 'Why is PM2.5 generally more concerning for human health than larger particles?',
      options: [
        'It always contains radioactive material.',
        'It can penetrate deeply into the respiratory system.',
        'It immediately converts into ozone.',
        'It cannot be measured by instruments.',
      ],
      correctAnswerIndex: 1,
      explanation: 'Fine particles can travel deep into the lungs, and some components may enter the bloodstream.',
      difficulty: 'hard',
      topic: 'Atmospheric',
    },
  ],
}

export function getFallbackQuiz(classLevel) {
  const questions = FALLBACK_QUIZZES[String(classLevel)]

  if (!questions) {
    throw new Error('No fallback quiz is available for this class.')
  }

  return questions.map((question) => ({
    ...question,
    options: [...question.options],
  }))
}
