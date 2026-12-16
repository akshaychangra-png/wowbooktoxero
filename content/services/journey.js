// The live site's "Your Migration Journey" (Steps 1 to 5), grouped into the three checklist cards.
// Wording follows the live pages (checked 16 Dec 2026); only Step 3 differs by route.
// Laptop screens are baked into the images: checklist-cutout-before is QuickBooks green, -after is Xero blue.
const screen = brand => brand === 'qb' ? 'checklist-cutout-before' : 'checklist-cutout-after';

export function journeyStages({ brand, connect }) {
  return [
    { title: 'Before migration', image: screen(brand.source), groups: [
      { title: 'Step 1 · Get a quote', items: [
        'Visit the home page and click Get started.',
        'Select your migration path.',
        'Upload your source file to the secure portal.',
        'The system analyses the file size and complexity instantly.',
        'Receive your flat-rate quote (from $399) and proceed to checkout.',
      ] },
      { title: 'Step 2 · Prepare your file', items: [
        'Reconcile all bank and credit card accounts up to the date of migration.',
        'Clear out any duplicate or obsolete contacts if possible.',
        'Run and save a trial balance and balance sheet report for your records.',
        'Lock the accounting period so no new data is entered during the migration.',
      ], note: 'Don’t work in the source file while the migration is in progress (1–3 business days). New transactions will not be carried over to the new system.' },
    ] },
    { title: 'During migration', image: 'checklist-cutout-during', groups: [
      connect,
      { title: 'Step 4 · Review and final delivery', items: [
        'Automated checks run against your original trial balance.',
        'A certified CPA reviews the output to make sure formatting and class tracking are preserved.',
        'Once validated to the penny, the keys to your new file are handed over.',
        'You receive a full migration report detailing the process.',
      ] },
    ] },
    { title: 'After migration', image: screen(brand.target), groups: [
      { title: 'Step 5 · Go-live checklist', items: [
        'Log in to your new account.',
        'Connect live bank feeds for all bank and credit card accounts.',
        'Re-establish online payment connections (Stripe, PayPal, and others).',
        'Recreate any repeating invoices or automated billing.',
        'Invite your team members and assign the right user roles.',
      ] },
    ] },
  ];
}
