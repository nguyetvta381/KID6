KID6 — BATCH UPDATE: STARS-BASED MULTIPLE CHOICE BOT + SPEAKING BOT

All 31 HTML files are included. Existing lesson content and layout are preserved.

MULTIPLE CHOICE BOT
- Reads the lesson's explicit result (e.g. You got 2 / 6 correct) when available.
- Otherwise reads the lesson's native Stars counter and the detected multiple-choice question count.
- Correct = +1; incorrect = 0.

SPEAKING BOT
- Reads the score from speaking-recognition.js using the previously agreed rules.
- Listen & Say (single word, phrase, sentence): transcript overlap >60% against the displayed model.
- Guided free paragraph with Guiding Questions: relevant topic and speaking time >15 seconds.
- Up to 5 attempts per speaking task.

TOTAL + GOOGLE SHEETS
- Total Homework Score = Multiple Choice + Speaking.
- tracker.js receives the combined score and separate MC/Speaking values.

IMPORTANT
Some KID6 lessons use custom exercise structures. Where a lesson has neither a native Stars counter nor an explicit result string, its question denominator may require a lesson-specific adapter. Test the lessons on a staging copy before replacing the live GitHub Pages files. Speech recognition depends on Chrome/Edge, microphone permission, HTTPS, and browser transcription accuracy; it is not phoneme-level pronunciation scoring.
