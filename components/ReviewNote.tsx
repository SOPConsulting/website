import { isDraft } from "@/content/site";

/**
 * Amber "for review" note. Only rendered while NEXT_PUBLIC_DRAFT is not "false",
 * so flags are visible to reviewers but never reach the production site.
 */
export default function ReviewNote({ items, children }: { items?: string[]; children?: React.ReactNode }) {
  if (!isDraft) return null;
  if (!children && (!items || items.length === 0)) return null;
  return (
    <div className="review-note" role="note">
      <b>For review:</b>
      <div>
        {children}
        {items && items.length === 1 && !children && <span>{items[0]}</span>}
        {items && (items.length > 1 || children) && (
          <ul>
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
