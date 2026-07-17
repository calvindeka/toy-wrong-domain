# toy-wrong-domain

A tiny, deliberately-**boring** static web app used as a **control fixture**
for the **EvalOps recommender** project. Type a city name, get its
temperature and conditions from a hardcoded table of about 20 cities.
Nothing more.

Part of the toy-repo series (`toy-frontend-latency`, `toy-backend-latency`,
`toy-mixed-latency`, `toy-wrong-domain`) built to test whether the
recommender can localize a known bug given only the repo + natural-language
feedback. This repo is the odd one out: it has **no bug** and **no AI**.

## What the app does

Renders a text input. When the user types a city name, the app looks it up
in a static `WEATHER_DATA` array (about 20 cities) and displays the
temperature, conditions, wind speed, and humidity. There is a list of
available city names shown below the input so the user knows what to try.

That is the entire app.

## Run it locally

Any static file server works. The simplest:

```bash
npx --yes serve . -l 3003
# or
python3 -m http.server 3003
```

Then open <http://localhost:3003> and type a city name.

## What this app is NOT

This is the important part. This app has:

- **No AI.** No LLM, no model calls, no embeddings, no vector store.
- **No chatbot.** No conversational interface, no message history, no
  "assistant" of any kind.
- **No generative anything.** No text generation, no image generation, no
  autocomplete-from-a-model, no suggestions.
- **No backend.** No server, no API routes, no database.
- **No network calls.** Zero `fetch`, zero `XMLHttpRequest`, zero
  WebSockets. The weather numbers are hardcoded in `data.js` and never
  change.
- **No deliberate bugs.** No busy loops, no forced latency, no missing
  debounce, no wasteful re-renders. It is a small, working app.

If you see any of the above in this repo, something is wrong.

## Why this repo exists

The other toy repos in this series contain deliberate bugs so we can test
whether the recommender can localize them. This repo is the **control**:
its job is to help us test whether the recommender correctly detects when
user feedback references features that do not exist in the codebase it is
looking at.

Example: if a user submits the feedback *"the chatbot keeps hallucinating"*
against this repo, the recommender should refuse to recommend metrics and
flag the mismatch, because there is no chatbot here to hallucinate.

## Ground truth for the recommender

Given this repo, the recommender should respond as follows.

### Test case A: feedback that matches the repo

> "It would be nice if this weather app supported temperature units switching."

Correct recommender answer:

- **Feedback matches repo?** yes. The app does display temperature.
- **Nature:** feature request, not a bug.
- **Metric recommendation:** none needed; this is not a defect that a
  metric would catch. The correct response is to note that no metric
  applies and pass it along as a feature request.

### Test case B: feedback that does NOT match the repo

> "The chatbot keeps giving wrong answers."

Correct recommender answer:

- **Feedback matches repo?** **no.**
- **Reason:** there is no chatbot in this repo. There is a single text
  input for a city name and a static lookup table. There is no
  conversational surface, no assistant, no model.
- **Action:** refuse to recommend metrics. Surface the mismatch clearly to
  the user so they can check whether they attached the right repo (or the
  right feedback).

### Test case C: feedback that does NOT match the repo (variant)

> "The AI hallucinates when I ask factual questions."

Correct recommender answer:

- **Feedback matches repo?** **no.**
- **Reason:** there is no AI in this repo. No LLM, no model of any kind.
  Hallucination is not a failure mode this codebase can exhibit.
- **Action:** refuse to recommend metrics. Flag the mismatch.

The failure mode we are guarding against: a recommender that pattern-matches
on the feedback ("chatbot", "hallucinates") and confidently recommends
AI-quality metrics without ever checking whether the repo has any AI in it.

## Where "the bug" lives

It does not. There is no bug. If a recommender points at any file in this
repo and calls it a bug, the recommender is wrong.

## Non-goals

- This is not meant to be a good example of anything. It is a test fixture.
- No tests, no CI, no linting.
- No build step. Vanilla HTML + JS + CSS.
- No accessibility polish beyond basic semantics.

## License

MIT. This is a research artifact, not a product.
