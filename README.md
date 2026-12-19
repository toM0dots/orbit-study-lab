# Orbit

[Open Orbit Study Lab](https://tom0dots.github.io/orbit-study-lab/) · No sign-in required.

Orbit is a browser-based course workspace. It has a static deployment and a desktop build for distribution as a digital download. It makes no calls to a paid inference service. The free edition supports optional local profiles. A separate [family server](HOSTING.md) supports accounts, recovery and a one-time Orbit Plus pass. Sales are off until the server has a configured payment provider.

## GitHub Pages

Guest progress and imported files stay in this browser. Choose **Sign in → Create a profile** to start a separate encrypted workspace here. Keep your local passphrase safe. There is no recovery service for a device profile. Data saved on a different host or device stays there.

The [Pages workflow](https://github.com/toM0dots/orbit-study-lab/actions/workflows/pages.yml) builds and tests changes pushed to `main` and publishes `dist/` after a successful build. Markdown-only changes skip deployment. Use **Run workflow** on `main` to republish. Keep private materials out of the repository and use relative asset paths so the app works under `/orbit-study-lab/`.

## Build

Use Node 24 and npm. Run `npm ci --ignore-scripts`, `npm test`, `npm run build` and `npm run start:static` to open the static version locally at http://127.0.0.1:8080. The build copies the OCR, math, audio, model runtime and PDF assets. Retain notices.txt and all nested notices.

To produce the desktop edition after building, run node portable.mjs /absolute/path/to/a/new/Orbit. Zip that directory, including all files and nested folders. Open-Orbit.html uses embedded workers and is intended to be opened in a desktop browser after extraction. Test local disk permissions on your target system. The language models download separately. For restricted browsers, prefer HTTPS hosting.

## Reading the project

- src/App.jsx coordinates navigation, workspace edits and model availability.
- src/lessons.js holds original example lessons. Keep each page of the accompanying PDFs in sync with the examples.
- src/importer.js reads PDF, OOXML and plain text, and starts the English OCR worker. Scanned pages must have fewer than 15 extracted characters for automatic PDF OCR. For PPTX, Orbit can retain a principal embedded image and tries English OCR if the slide has no text. It also keeps selected illustrated PDF pages. Pages with no readable text are skipped.
- src/Pictures.jsx draws the lesson illustrations, precise SVG overlays and optional previews of course figures. src/visual.css styles the lesson and partner view.
- src/Partner.jsx runs Mira’s spoken and typed conversation. src/coach.js provides the illustrated questions, hints and follow-ups. Study mode uses these guided turns and local course search. The optional local Qwen and DeepSeek models can answer open questions using selected course material.
- src/microphone.js starts a 20-second maximum recording only on request. src/hear.js uses Transformers.js with the quantized Whisper tiny.en model. It downloads English recognition assets on first use and transcribes on the device. Browser cache availability varies. Transcripts appear in a draft and can be edited before sending. Audio recordings are ephemeral and sent replies enter local lesson history.
- src/engine.js supplies document ranking, a bounded expression parser, topic detection, numerical examples and study replies. Add topic patterns alongside tests.
- src/Graphs.jsx draws responsive SVG diagrams and optional interactive graphs. It uses SI units and a constant gravitational field of 9.81 m/s².
- src/practice.js generates recall questions, exact numerical answers and card decks. Answers are checked locally. Scores measure attempts, not validated mastery.
- src/model.js coordinates opt-in CPU or GPU inference. Source text is untrusted input. The models have no tools or ability to execute their replies. A page chip identifies context, not verification of every generated statement.
- src/cpu.js loads Qwen 2.5 0.5B Instruct Q4_K_M with wllama. A learner can supply the GGUF on their device. The default download may be cached if browser policy permits.
- src/inference.js uses a WebLLM worker for Qwen 2.5 1.5B Instruct or DeepSeek R1 Distill Qwen 7B, selecting shader precision using the detected GPU.
- src/device.js stores workspace data in IndexedDB and uses local system voices. src/speech.js provides English narration when no local English voice is exposed. The synthesized fallback is limited to the first 2,400 characters per request.
- tests/partner.test.mjs covers guided turns, hints, spoken numbers, motion calculations and embedded slide media.
- tests/core.test.mjs covers numerical checks, text lookup, lesson creation, graded practice, local speech and file parsing.

## Pilot boundaries

The workspace lives in one origin and browser profile. Keep original files. Use a separate profile on shared machines. Every editor should confirm the rights to any course content supplied to students. Never put student data into the repository or bundle.

Before public distribution, run a review of dependency notices and model terms, test on actual target devices and prepare appropriate support, refund and privacy information. Validate uploaded math and OCR with real course examples. The desktop package has no copy protection. For a paid pilot, follow the [hosting checklist](HOSTING.md) and test the full purchase and refund cycle. Never put payment secrets into a downloadable build.

## Public edition

Five bilingual courses include 164 lessons with 44 physics playgrounds and 120 math method summaries. Use the guided examples for practice. The original teaching decks, geometry book scans and Grade 9 review scans are excluded. Keep those materials outside this repository.

See Settings → Developer’s Note for attribution and licensing of adapted exercises.
