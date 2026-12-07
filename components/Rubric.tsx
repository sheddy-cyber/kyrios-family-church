/** Section heading in the style of an order-of-service rubric: name ——— note */
export default function Rubric({ name, note }: { name: string; note?: string }) {
  return (
    <div className="rubric">
      <span className="label">{name}</span>
      <span className="rubric-rule" aria-hidden />
      {note && <span className="rubric-note">{note}</span>}
    </div>
  );
}
