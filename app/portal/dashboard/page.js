import { redirect } from 'next/navigation';
import Organizations from './organizations';
import './dashboard.css';

export const metadata = {title: 'Your Organizations | WOW BookSwitch'};
export default function Page() {
  // Keep the sample workspace development-only until login links are verified.
  if (process.env.NODE_ENV !== 'development') redirect('/portal');
  return <Organizations />;
}
