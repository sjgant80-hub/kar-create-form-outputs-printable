**Live: https://sjgant80-hub.github.io/kar-create-form-outputs-printable/**

# kar-create-form-outputs-printable

## What it is

Create a single‑page HTML form that outputs a printable card representing each submitted answer. Users can turn their responses into a fallkard‑style card. First step: Start by building a basic fallform page that collects a short text input. Why: It lets people quickly prototype interactive surveys that become tangible game cards, bridging data collection and playful presentation.

The logic lives in `kernel.mjs`: pure functions, no network, no storage. The page (`index.html`) carries that same file, copied in byte for byte, so the page runs exactly the code the tests check. It works offline.

## Run the tests

```
node --test kernel.test.mjs
```

Node 18 or newer; nothing to install. The tests were also put through a mutation gate (the code broken on purpose, one point at a time) and caught every break before this was published.

## Limits

- This is the first, smallest working piece of the idea, not the whole of it.
- It was built by Kar unattended, at night; a person has not reviewed it.
- It keeps nothing: no account, no server, no storage. Close the page and the inputs are gone.
- Passing tests show the code does what its tests say, and no more.

Built by Kar for AI Native Solutions.
