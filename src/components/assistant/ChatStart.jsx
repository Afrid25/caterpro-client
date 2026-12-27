import { NeedsForm } from "./NeedsForm";

const EXAMPLES = [
  "Birthday party for 80 guests, budget 40,000 BDT",
  "বিয়ের জন্য ২৫০ জনের প্যাকেজ দেখান",
  "When do I pay for a booking?",
];

/** What the chat can do, before the first message. */
export function ChatStart({ onPickExample, onSend }) {
  return (
    <div className="grid gap-6">
      <p>Tell me about your event, and I will look for real CaterPro packages. You can write in English, Bangla or Banglish.</p>
      <section aria-labelledby="assistant-examples">
        <h3 id="assistant-examples" className="mb-2 font-semibold">
          For example
        </h3>
        <ul className="grid gap-2">
          {EXAMPLES.map((text) => (
            <li key={text}>
              <button
                type="button"
                onClick={() => onPickExample(text)}
                className="min-h-11 w-full cursor-pointer rounded-lg border px-3 py-2 text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {text}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <NeedsForm onSend={onSend} />
      <p className="text-sm text-muted-foreground">
        Answers are written by AI. Please do not write phone numbers or card details here.
      </p>
    </div>
  );
}
