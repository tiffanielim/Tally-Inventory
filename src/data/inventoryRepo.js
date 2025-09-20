import { supabase } from '@/lib/supabaseClient';

const adapt = (r) => ({
  id: r.id,
  name: r.name,
  color: r.color,
  size: r.size,
  quantity: r.quantity,
  packSize: r.pack_size,
  lowStockThreshold: r.low_stock_threshold,
  image: r.image || undefined,
  bg: r.bg || undefined,
  requiredPieces: r.required_pieces || undefined,
  isBelowRequirement: r.is_below_requirement,
});

export async function listInventory() {
  const { data, error } = await supabase
    .from('inventory_items')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw error;
  return data.map(adapt);
}

export async function updateQuantity(id, quantity) {
  const { data, error } = await supabase
    .from('inventory_items')
    .update({ quantity })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return adapt(data);
}

export async function searchInventory(q) {
  const { data, error } = await supabase
    .from('inventory_items')
    .select('*')
    .ilike('name', `%${q}%`);
  if (error) throw error;
}

export async function createItem({
  name,
  color,
  size,
  quantity = 0,
  packSize = 24,
  lowStockThreshold = 20,
  image,
  bg,
  requiredPieces = null
}) {
  const { data, error } = await supabase
    .from('inventory_items')
    .insert([{
      name,
      color,
      size,
      quantity,
      pack_size: packSize,
      low_stock_threshold: lowStockThreshold,
      image,
      bg,
      required_pieces: requiredPieces
    }])
    .select('*')
    .single();

  if (error) throw error;
  return adapt(data);
}
