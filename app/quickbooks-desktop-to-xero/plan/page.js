import { redirect } from 'next/navigation';
import Planner from './planner';
import { websiteDomain } from './website';

export const metadata = {
  title: 'QuickBooks to Xero Migration Planner | WOW BookSwitch',
  robots: { index: false, follow: true },
};

export default async function PlanPage({ searchParams }) {
  const { website } = await searchParams;
  const domain = typeof website === 'string' ? websiteDomain(website) : null;
  if (!domain) redirect('/quickbooks-desktop-to-xero#migration-plan-entry');
  return <Planner domain={domain} />;
}
