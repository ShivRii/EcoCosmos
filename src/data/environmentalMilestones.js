import {
  Globe,
  ShieldCheck,
  Handshake,
  Factory,
  Wind,
} from 'lucide-react'


export const ENVIRONMENTAL_MILESTONES = [
  {
    year: 1972,
    date: '5–16 June 1972',
    title: 'Stockholm Conference',
    category: 'Global environmental cooperation',
    description:
      'The first major UN conference focused on the human environment. It adopted the Stockholm Declaration and helped establish the United Nations Environment Programme (UNEP).',
    icon: Globe,
    source: 'https://www.un.org/en/conferences/environment/stockholm1972',
    sourceName: 'United Nations',
  },
  {
    year: 1987,
    date: '16 September 1987',
    title: 'Montreal Protocol',
    category: 'Ozone protection',
    description:
      'Countries adopted an international agreement to phase out substances that damage the ozone layer. It entered into force in 1989.',
    icon: ShieldCheck,
    source: 'https://ozone.unep.org/treaties/montreal-protocol',
    sourceName: 'UNEP Ozone Secretariat',
  },
  {
    year: 1992,
    date: '3–14 June 1992',
    title: 'Rio Earth Summit',
    category: 'Sustainable development',
    description:
      'The UN Earth Summit brought together representatives from around the world to address environmental protection and sustainable development.',
    icon: Handshake,
    source: 'https://www.un.org/conferences/environment/rio1992',
    sourceName: 'United Nations',
  },
  {
    year: 1997,
    date: '11 December 1997',
    title: 'Kyoto Protocol Adopted',
    category: 'Climate action',
    description:
      'Countries adopted the Kyoto Protocol, which established legally binding greenhouse-gas reduction targets for industrialized countries and economies in transition.',
    icon: Factory,
    source: 'https://unfccc.int/process-and-meetings/the-kyoto-protocol',
    sourceName: 'UNFCCC',
  },
  {
    year: 2015,
    date: '12 December 2015',
    title: 'Paris Agreement Adopted',
    category: 'Global climate agreement',
    description:
      'Countries adopted the Paris Agreement, committing to strengthen the global response to climate change and pursue efforts to limit warming to 1.5°C.',
    icon: Globe,
    source: 'https://unfccc.int/process-and-meetings/the-paris-agreement',
    sourceName: 'UNFCCC',
  },
  {
    year: 2016,
    date: '15 October 2016',
    title: 'Kigali Amendment',
    category: 'Climate protection',
    description:
      'Countries agreed to phase down hydrofluorocarbons (HFCs), powerful greenhouse gases commonly used in refrigeration and air conditioning.',
    icon: Wind,
    source: 'https://ozone.unep.org/treaties/montreal-protocol/kigali-amendment',
    sourceName: 'UNEP Ozone Secretariat',
  },
]