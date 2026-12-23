# Coreflow

Simulate parallel jobs and compare non-preemptive scheduling strategies.

Open index.html in a modern browser. All code, styling and examples are embedded. No installation or network required. Edit the sample, press Simulate jobs, then export JSON for analysis. Load example resets browser state. Local storage is optional and may be disabled for local files.

## How it works

An event-driven simulation selects the next free processor and dispatches a ready job by arrival or length. Ties use input order. Cores are identical, with no overhead. Utilization counts busy ticks over all available core ticks from time zero. Lower total ticks means earlier completion. Compare one core against three. These are simulated ticks, not hardware benchmarks.

## Verification

Run node test.cjs with Node 18+ from this directory. The test executes the actual application script using small DOM fixtures. The app accepts at most 500 nonempty lines and 50,000 characters.
