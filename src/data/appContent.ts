// Per-app FAQ + related-essay links, kept out of apps.ts so the core app record
// stays lean. FAQ answers are app-page voice: plain, "you/your" for the reader,
// "I/my" for the studio (matching the app-page body copy). They also feed the
// FAQPage structured data on each app page, which can win question-shaped search
// results. RELATED_ESSAYS maps an app to the reaction essays in src/content/writing.

export type Faq = { q: string; a: string };

export const FAQ: Record<string, Faq[]> = {
  'grocery-list': [
    { q: 'Is Grocery List really free?', a: 'Yes. The whole app is the free app, with no paywall and no locked features. It is supported by optional tips, not ads or subscriptions.' },
    { q: 'Do I need an account to share a list?', a: 'No. You share a list with a link or a QR code, phone to phone. There is no sign-up and no email to hand over.' },
    { q: 'How does the list stay in sync without a server?', a: 'Changes pass between your phones encrypted end to end, through free public relays I do not run and cannot read. The relays keep the latest scrambled copy, so a phone that was closed can catch up. The list merges on each phone, and I never see it.' },
    { q: 'Are my kits shared too?', a: 'Yes, all of them. When you share or join a list, everyone on it gets every kit you have, and you get every kit of theirs. Everyone\'s phone passes kits on to anyone else they share a list with, so yours can reach people you never shared with. If anyone edits or deletes a kit, the same happens for the others. The app doesn\'t send your kits to anyone until you tap Share on a list or join one.' },
    { q: 'Does it work on both iPhone and Android?', a: 'Yes, and a shared list stays in sync across both.' },
  ],
  'free-workout-timer': [
    { q: 'Is Workout Timer free?', a: 'Yes. Every feature is in the app for free, including custom intervals and Tabata. No paywall, no ads.' },
    { q: 'Does the timer keep running when the screen is off?', a: 'Yes. It keeps time in the background, so locking the phone or switching apps does not stop the count.' },
    { q: 'Do you track my workouts?', a: "No. There is no account, and I don't track what you do. I never get your timers from the app." },
    { q: 'Can I use Workout Timer to run a group class?', a: "Yes. Class mode (beta) lets an instructor run one workout across a room of phones. Everyone scans the instructor's class code, every phone runs the workout in step with its own sounds, and the instructor's pause and skip reach every phone at once. No one needs an account." },
  ],
  'packing-list': [
    { q: 'Is Packing List free?', a: 'Yes. The whole app is free, with no paywall and no ads.' },
    { q: 'Do I need an account?', a: 'No account and no sign-up. Open it and start a list.' },
    { q: 'How does it decide what to pack?', a: 'You tell it the trip and it builds a suggested list with sensible quantities you can adjust. Nothing is sent to a server to do it.' },
    { q: 'Can I share a trip with the person I am travelling with?', a: 'Yes. You share a trip with a link or a QR code, phone to phone. There is no sign-up and no email to hand over.' },
    { q: 'How does a shared trip stay in sync without a server?', a: 'Changes pass between your phones encrypted end to end, through free public relays I do not run and cannot read. The list merges on each device, so nothing about your trip reaches me.' },
  ],
  'home-maintenance': [
    { q: 'Is Home Upkeep free?', a: 'Yes. The whole app is free, with no paywall, no ads, and no subscription. The appliance registry and the reminders are all in the free app.' },
    { q: 'Do I need an account?', a: 'No account and no sign-up. Open it and add your first task.' },
    { q: 'Will it nag me?', a: 'By default you get a reminder when a task is due, then up to three more, a week apart, until you mark it done. You can change that or turn it off. There are no streaks and no badges.' },
    { q: 'What happens when I mark a task done?', a: 'The next due date sets itself from the day you did the work, so a job done early or late keeps its own rhythm instead of drifting.' },
    { q: 'Can I get my data out?', a: "Yes. Export it to a file whenever you want, and import it back on another phone. The file isn't encrypted, so keep it somewhere safe." },
  ],
  'split-expenses': [
    { q: 'Is Split Expenses free?', a: 'Yes. Tracking costs and settling up are free, with no paywall and no ads.' },
    { q: 'Do I need an account to split with a group?', a: 'No. You share a group with a link or a QR code, and balances are worked out on each phone.' },
    { q: 'Does the app handle the money?', a: 'No. It records who paid and shows the fewest payments to settle up. You settle in cash or hand off to Venmo, PayPal, or Cash App. The app never touches the money.' },
  ],
  'relationships': [
    { q: 'Is Relationships free?', a: 'Yes. The whole app is free, with no paywall, no ads, and no subscription.' },
    { q: 'Where is my information about people stored?', a: 'On your phone, and in your phone\'s own backup if you have one. There is no account, and the app never sends what you write about people to me.' },
    { q: 'Does it use streaks or notifications to keep me in the app?', a: 'No. It has gentle reminders you set yourself, and none of the streaks, badges, or engagement nudges other apps use.' },
  ],
  'ask-ai': [
    { q: 'Is Ask AI free?', a: 'Yes. The extension is free, with no paywall and no ads.' },
    { q: 'Do I need an account?', a: 'No account and no sign-up.' },
    { q: 'What happens to the pages I ask about?', a: 'Your question and the page text go to the AI built into Chrome, on your computer. On a YouTube video, the extension asks YouTube for the captions. I never get any of it, and the extension is open source, so you can check.' },
  ],
  'private-ai-summary': [
    { q: 'Is Private AI Summary free?', a: 'Yes. Free, with no paywall and no ads.' },
    { q: 'Do I need an account?', a: 'No account needed.' },
    { q: 'Is my reading tracked?', a: 'No. There is no analytics. The extension is open source, so you can verify what it does.' },
  ],
};

// App slug -> writing-essay ids (src/content/writing/<id>.md) that explain the
// thinking behind that app. Rendered as "Further reading" on the app page.
export const RELATED_ESSAYS: Record<string, string[]> = {
  'grocery-list': ['accounts', 'tracking'],
  'free-workout-timer': ['paywalls', 'ads'],
  'packing-list': ['accounts', 'paywalls'],
  'home-maintenance': ['paywalls', 'tracking'],
  'split-expenses': ['accounts', 'paywalls'],
  'relationships': ['tracking', 'accounts'],
  'ask-ai': ['tracking', 'ads'],
  'private-ai-summary': ['tracking', 'ads'],
};
