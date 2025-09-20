// This is the main materials page route

import { listInventory } from '@/data/inventoryRepo';
import MaterialsClient from '@/components/MaterialsClient';

export default async function MaterialsPage() {
  const items = await listInventory();
  return <MaterialsClient initialItems={items} />;
}
