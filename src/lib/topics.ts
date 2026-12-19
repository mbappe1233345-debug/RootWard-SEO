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
    name: 'Cleaning clients and policies',
    short: 'Cleaning business',
    title: 'How to Get Cleaning Clients: Guides for Cleaning Businesses | Rootward',
    description: 'Practical guides for cleaning business owners: finding clients, winning the first ones with no experience, turning one-off cleans into regular work, and client policies and messages.',
    lead: 'Practical ways to find, win and keep cleaning clients, plus client policies and messages for cancellations, access, payments and reviews, with wording you can copy.',
  },
} as const;
export type TopicKey = keyof typeof topics;
