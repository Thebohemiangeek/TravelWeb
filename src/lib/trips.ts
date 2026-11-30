import { getCollection, type CollectionEntry } from 'astro:content';

export type Trip = CollectionEntry<'trips'>;

const gbp = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number) => gbp.format(value);

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Buckets used by the trip filter. */
export const LENGTHS = [
  { id: 'weekend', label: 'Weekend', hint: '2–3 nights', test: (n: number) => n <= 3 },
  { id: 'long-weekend', label: 'Long weekend', hint: '4 nights', test: (n: number) => n === 4 },
  { id: 'week', label: 'Almost a week', hint: '5–6 nights', test: (n: number) => n >= 5 },
] as const;

export const lengthOf = (nights: number) => LENGTHS.find((l) => l.test(nights))!.id;

export const leaveLabel = (days: number) =>
  days === 0 ? 'No leave needed' : `${days} day${days === 1 ? '' : 's'} of leave`;

export async function getTrips(): Promise<Trip[]> {
  const trips = await getCollection('trips');
  return trips.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export async function getJournal() {
  const posts = await getCollection('journal');
  return posts.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}
