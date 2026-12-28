/** Sends queued reports one by one and returns those that still need sending */
export async function syncQueue<T>(queue: T[], send: (item: T) => Promise<unknown>): Promise<T[]> {
  const left: T[] = [];
  for (const item of queue) {
    try {
      await send(item);
    } catch {
      left.push(item);
    }
  }
  return left;
}
