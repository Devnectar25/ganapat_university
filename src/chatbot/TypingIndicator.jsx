export function TypingIndicator({ label }) {
  return (
    <div className="goa-chat-typing" role="status">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
    </div>
  );
}
