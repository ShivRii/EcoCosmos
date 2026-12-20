import {
  Telescope,
  Globe,
  Orbit,
  Satellite,
  Rocket,
  Target,
} from 'lucide-react'


export const SPACE_MILESTONES = [
  {
    year: 2009,
    date: '6 March 2009',
    title: 'Kepler Begins Its Planet Hunt',
    category: 'Exoplanet discovery',
    description:
      'NASA launched the Kepler Space Telescope to search for planets orbiting stars beyond our Sun. It helped reveal how common planets are in our galaxy.',
    icon: Telescope,
    source: 'https://science.nasa.gov/mission/kepler/',
  },
  {
    year: 2012,
    date: '6 August 2012',
    title: 'Curiosity Lands on Mars',
    category: 'Mars exploration',
    description:
      'NASA’s Curiosity rover landed in Gale Crater to investigate whether ancient Mars had environments that could support microbial life.',
    icon: Globe,
    source: 'https://science.nasa.gov/mission/msl-curiosity/',
  },
  {
    year: 2015,
    date: '14 July 2015',
    title: 'New Horizons Flies Past Pluto',
    category: 'Deep-space exploration',
    description:
      'New Horizons made the first close flyby of Pluto, revealing detailed views of its surface and moons.',
    icon: Orbit,
    source: 'https://science.nasa.gov/mission/new-horizons/',
  },
  {
    year: 2016,
    date: '4 July 2016',
    title: 'Juno Reaches Jupiter',
    category: 'Planetary exploration',
    description:
      'NASA’s Juno spacecraft entered orbit around Jupiter to investigate its atmosphere, magnetic field and internal structure.',
    icon: Satellite,
    source: 'https://science.nasa.gov/mission/juno/',
  },
  {
    year: 2021,
    date: '18 February 2021',
    title: 'Perseverance Lands on Mars',
    category: 'Mars exploration',
    description:
      'NASA’s Perseverance rover landed in Jezero Crater to study ancient environments and collect rock samples for possible future return to Earth.',
    icon: Rocket,
    source: 'https://astrobiology.nasa.gov/missions/2020-mars-rover/',
  },
  {
    year: 2022,
    date: '12 July 2022',
    title: 'James Webb Reveals Its First Images',
    category: 'Space observation',
    description:
      'The James Webb Space Telescope released its first full-colour science images, showing the universe in unprecedented infrared detail.',
    icon: Telescope,
    source: 'https://science.nasa.gov/mission/webb/webb-mission-timeline/',
  },
  {
    year: 2022,
    date: '26 September 2022',
    title: 'DART Tests Planetary Defence',
    category: 'Asteroid research',
    description:
      'NASA’s DART spacecraft intentionally impacted Dimorphos, demonstrating that a spacecraft can change the motion of an asteroid.',
    icon: Target,
    source: 'https://science.nasa.gov/mission/Dart/',
  },
  {
    year: 2023,
    date: '24 September 2023',
    title: 'Asteroid Bennu Sample Returns to Earth',
    category: 'Sample return',
    description:
      'NASA’s OSIRIS-REx mission delivered a sample collected from asteroid Bennu, giving scientists material to study the early solar system.',
    icon: Orbit,
    source: 'https://science.nasa.gov/mission/OSIRIS-REx/',
  },
  {
    year: 2024,
    date: '14 October 2024',
    title: 'Europa Clipper Begins Its Journey',
    category: 'Ocean-world exploration',
    description:
      'NASA launched Europa Clipper to investigate whether Jupiter’s icy moon Europa has conditions that could support life.',
    icon: Rocket,
    source: 'https://science.nasa.gov/mission/europa-clipper/',
  },
]