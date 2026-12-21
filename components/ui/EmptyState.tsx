export default function EmptyState({ message }: { message: string }) {
  return <div role="status" className="glass rounded-2xl p-8 text-center text-sm text-ink-dim">{message}</div>;
}
