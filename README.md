# Coreflow

![Engine](https://img.shields.io/badge/JavaScript-Browser-126459) · [Run from a terminal](#run-from-a-terminal) · [Animated walkthrough](#local-walkthrough)

**Parallel computing** · Compare three scheduling policies on the same jobs and see where processors sit idle.

![Three processor timelines with colored jobs and a comparison of scheduling strategies](./preview.png)

**[Download app ZIP](https://github.com/bini804/Coreflow/archive/refs/heads/main.zip)** · [Full-size preview](./preview.png) · [Tests](./test.cjs)

Extract the ZIP and open `index.html` in a browser. The app runs offline.

> **Try it** — With three cores, switch from **First come** to **Longest first**. The sample finishes in 15 ticks instead of 17.

## Using the app

Open index.html in a modern browser. All code, styling and examples are embedded. No installation or network required. Edit the sample, press Simulate jobs, then export JSON for analysis. Load example resets browser state. Local storage is optional and may be disabled for local files.

## How it works

An event-driven simulation selects the next free processor and dispatches a ready job by arrival or length. Ties use input order. Cores are identical, with no overhead. Utilization counts busy ticks over all available core ticks from time zero. Lower total ticks means earlier completion. Compare one core against three. These are simulated ticks, not hardware benchmarks.

## Verification

Run node test.cjs with Node 18+ from this directory. The test executes the actual application script using small DOM fixtures. The app accepts at most 500 nonempty lines and 50,000 characters.

## Local walkthrough

![Animated walkthrough of Coreflow showing processor utilization with synthetic data](./tour.gif)

[Open the second screenshot](./example.png)

### Run from a terminal

Use Git and Python 3.10 or newer. Python serves the static files on your computer. The calculations run in your browser. On Windows you can replace `python` with `py`.

```sh
git clone https://github.com/bini804/Coreflow.git
cd Coreflow
python -m http.server 8180 --bind 127.0.0.1
```

Visit [localhost on port 8180](http://127.0.0.1:8180/). Stop the server with Ctrl+C. With Node.js 20 or newer, run the tests from the same folder.

```sh
node --test test.cjs
```

### Architecture

```mermaid
flowchart LR
    A["Job durations"] --> B["Scheduling policies"]
    B --> C["Processor utilization"]
```

