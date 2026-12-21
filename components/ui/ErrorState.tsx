import Button from "./Button";

export default function ErrorState({ title, text, retryLabel, onRetry }: { title: string; text: string; retryLabel: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="glass rounded-2xl p-8 text-center">
      <h2 className="font-display text-xl">{title}</h2>
      <p className="mt-2 text-sm text-ink-dim">{text}</p>
      {onRetry && <Button className="mt-4" onClick={onRetry}>{retryLabel}</Button>}
    </div>
  );
}
