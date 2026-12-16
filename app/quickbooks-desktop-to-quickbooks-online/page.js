import MigrationPage from '@/components/service/migration-page';
import { routeMetadata } from '@/components/layout/brand';
import * as content from '@/content/services/quickbooks-desktop-to-quickbooks-online';

export const metadata = routeMetadata(content);

export default function Page() {
  return <MigrationPage c={{ ...content }} />;
}
