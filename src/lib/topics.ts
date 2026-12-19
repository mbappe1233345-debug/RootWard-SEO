export const topics = {
  daycare: {
    slug: 'daycare',
    name: 'Daycare contracts and policies',
    short: 'Daycare policies',
    title: 'Daycare Contract and Policy Guides for Home Daycares | Rootward',
    description: 'Plain-English guides for home daycare providers and parents: contracts, enrolment forms, policies and parent messages, with wording you can copy.',
    lead: 'Contracts, enrolment paperwork and policies for home and family daycare providers, plus what parents should look for before they sign.',
  },
  cleaning: {
    slug: 'cleaning',
    name: 'Getting cleaning clients',
    short: 'Cleaning business',
    title: 'How to Get Cleaning Clients: Guides for Cleaning Businesses | Rootward',
    description: 'Step-by-step guides for cleaning business owners on finding clients, winning the first ones with no experience, and turning one-off cleans into regular work.',
    lead: 'Practical ways to find, win and keep cleaning clients, with messages you can send today.',
  },
} as const;
export type TopicKey = keyof typeof topics;
