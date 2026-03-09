# 🎓 USC Insider Quiz

![USC Campus](https://drive.google.com/uc?export=view&id=1kr_8ZbuREN5qJPtu56t560Qxe79Pk9iz)

## About This Quiz

Think you know USC? This insider quiz tests your knowledge of campus traditions, history, famous alumni, hidden gems, and little-known facts that only true insiders would know.

**10 questions • 5 choices each • How well do you really know USC?**

## How to Use

### Questions
Check out [`questions.js`](./questions.js) for the full quiz with all 10 questions and their multiple-choice options.

### Answers
The answer key with explanations is in [`answers.js`](./answers.js) — no peeking until you're done! 👀

## Quick Start

```javascript
const { questions } = require('./questions');
const { answers } = require('./answers');

// Display a question
console.log(questions[0].question);
Object.entries(questions[0].choices).forEach(([key, val]) => {
  console.log(`  ${key}: ${val}`);
});

// Check answer
console.log(`Correct: ${answers[0].correct} - ${answers[0].explanation}`);
```

## Sample Question

> **In the USC–Notre Dame rivalry trophy, the Jeweled Shillelagh, what specifically is added for each USC victory?**
> - **A.** An emerald shamrock
> - **B.** A ruby Trojan head
> - **C.** A diamond sword
> - **D.** A golden laurel leaf
> - **E.** A garnet 'SC' monogram

<details>
<summary>🔍 Click to reveal answer</summary>

**B** — USC wins add a ruby Trojan head; Notre Dame wins add an emerald shamrock.

</details>

## Quiz Topics Covered

- 🏛️ Campus traditions & rituals
- 📜 University history & founding stories
- 🌟 Famous alumni & their connections
- 🗺️ Hidden spots & insider knowledge
- 🎯 Little-known facts & surprising trivia

---

<div align="center">

*Generated with 💜 by [Papersaurus](https://github.com/farmrecipes67) 🦕*

*Quiz content created using AI • Campus image generated with AI*

</div>

<!-- Open Graph Tags for Social Sharing -->
<!-- og:title: USC Insider Quiz -->
<!-- og:description: Think you know USC? Take this 10-question insider quiz covering campus traditions, history, famous alumni, and little-known facts! -->
<!-- og:image: https://drive.google.com/uc?export=view&id=1kr_8ZbuREN5qJPtu56t560Qxe79Pk9iz -->
<!-- og:type: website -->
