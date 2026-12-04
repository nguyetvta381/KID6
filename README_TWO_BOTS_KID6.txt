KID6 — TWO INDEPENDENT HOMEWORK SCORE BOTS

Files added:
- homework-score-bot.js: Multiple Choice Bot + total score display
- speaking-recognition.js: Speaking Bot using Chrome/Edge SpeechRecognition
- tracker.js: Submit student identity and score to the existing Google Sheets Apps Script endpoint

Rules:
1) Multiple Choice Bot reads the lesson's native star/progress counter and/or supported question-choice groups. Correct = +1; incorrect = 0.
2) Speaking Bot:
   - Listen & Say (single word / phrase / long sentence): transcript overlap must be MORE THAN 60% against the displayed model.
   - Guided free paragraph with Guiding Questions: relevant topic keywords AND speaking duration MORE THAN 15 seconds.
   - Up to 5 attempts per speaking task. A successful task locks at +1; after 5 failed attempts it locks at 0.
3) Total Homework Score = Multiple Choice + Speaking.
4) tracker.js submits total and separate MC/Speaking fields to the existing Apps Script URL. Course label is KID6.

IMPORTANT TESTING NOTES:
- SpeechRecognition requires Chrome/Edge support, microphone permission, and normally HTTPS (GitHub Pages is HTTPS). Browser transcription is approximate; it is not phoneme-level pronunciation grading.
- Each KID6 lesson has its own HTML structure. The score bot reads the native star/progress counters when present. If a particular lesson does not expose a compatible counter or uses stars for mixed activities, its MC denominator may need a lesson-specific adapter.
- Test each lesson on a staging copy before replacing the live GitHub Pages folder.
- Existing lesson content and original inline scripts were preserved; only the three shared scripts and script references were added.
