export const tasks = {
  quoting: {
    name: 'Quoting',
    trial: 'Turn one set of site notes into a draft scope. Ask for missing quantities and exclusions in a separate list.',
    check: 'Confirm quantities, supplier costs and availability before issuing a price or date.',
    measure: 'Compare minutes to an approved quote and count any corrections.',
  },
  inbox: {
    name: 'Inbox',
    trial: 'Use one de-identified email thread. Draft a reply with the latest decision, owner and due date.',
    check: 'Verify the recipient and commitments against the original thread before sending.',
    measure: 'Compare time to an approved reply and check for missed commitments.',
  },
  reporting: {
    name: 'Reporting',
    trial: 'Use a sample of last week’s figures to draft an update. Require a source for each number and a list of missing inputs.',
    check: 'Reconcile the figures and remove unsupported explanations before circulation.',
    measure: 'Compare preparation and checking time, then count discrepancies.',
  },
  other: {
    name: 'Another task',
    trial: 'Pick one recent example. Write down the input, the result you need and the rules that matter. Test a first draft with fictional data.',
    check: 'Have the person responsible compare the draft with the usual result before anyone acts on it.',
    measure: 'Compare total minutes including review and rework. Record what needed fixing.',
  },
} as const;

export const cadence = { unsure: 'Not sure yet', daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', once: 'One-off' };
export const owners = { unsure: 'Still deciding', me: 'I’ll check it', team: 'A team member' };
export const entries = ['direct', 'header', 'hero', 'example', 'footer'] as const;
export const sources = ['unknown','linkedin','google','instagram','facebook','youtube','email','event','referral','newsletter','partner'] as const;
export type Task = keyof typeof tasks;
export type Entry = typeof entries[number];
export type Answers = {
  task: Task;
  frequency: keyof typeof cadence;
  reviewer: keyof typeof owners;
  minutes?: number;
};

export function assess({ task, frequency, reviewer, minutes }: Answers) {
  const repeats = ['daily', 'weekly', 'monthly'].includes(frequency);
  const route = !repeats ? 'Explore' : reviewer === 'unsure' ? 'Find reviewer' : 'Trial candidate';
  const runs = { daily: 5, weekly: 1, monthly: 1, once: 1, unsure: 1 }[frequency];
  const period = { daily: 'per five-day week', weekly: 'per week', monthly: 'per month', once: 'for this job', unsure: 'per run' }[frequency];
  const time = minutes ? `${minutes * runs} minutes ${period}` : 'Time one run, including checks and corrections.';
  const next = frequency === 'once' ? 'Try a reusable checklist before investing in automation.'
    : reviewer === 'unsure' ? 'Choose who will approve the result before using it in real work.'
    : !repeats ? 'Count how often this comes up over the next week.'
    : 'Run a second example with the same reviewer. Keep the change only if quality holds up.';
  return { route, time, next, ...tasks[task] };
}
