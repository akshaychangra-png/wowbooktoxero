import Assistant from '@/components/portal/assistant';
import '@/styles/home.css';
import '@/styles/portal.css';
import '@/styles/portal-reference.css';
export const metadata = { title: 'Client Portal | WOW BookSwitch', description: 'Plan your accounting conversion with help from WOW BookSwitch.', robots: { index: false, follow: false } };
export default function PortalLayout({children}) { return <div className="hp portal">{children}<Assistant /></div>; }
