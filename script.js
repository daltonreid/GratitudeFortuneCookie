const gratitudeEntries = [
  {
    account: "Stonehooker Brewing Company",
    date: "2026-02-23",
    quote: "Dalton is a breath of fresh air. He gets it, and we were able to drill down to the problem much more effectively than previously with other support contacts."
  },
  {
    account: "STROK ENTERPRISES INC",
    date: "2025-12-01",
    quote: "Hardworking, trying to help"
  },
  {
    account: "Corto Cafe",
    date: "2025-11-17",
    quote: "he's great"
  },
  {
    account: "Unlisted account",
    date: "2025-10-25",
    quote: "He has been very helpful in all we have asked of him."
  },
  {
    account: "Unlisted account",
    date: "2025-05-13",
    quote: "Dalton is the best! He really has the knowledge we need in an Account Manager and responds with urgency all the time. Which as a small business is super important. Love Dalton!"
  },
  {
    account: "Best Cafe & Bar",
    date: "2025-02-07",
    quote: "Everything is great"
  },
  {
    account: "Big Gilleys Smokehouse",
    date: "2024-03-31",
    quote: "Very helpful. Easy to understand. Communication was great!"
  },
  {
    account: "Corto Cafe",
    date: "2024-03-23",
    quote: "He did a great job, i was ready to leave square but Dalton and Niu were great in helping solving the problem i had"
  },
  {
    account: "On My Momma BBQ & Soulfood",
    date: "2024-03-04",
    quote: "Everything is working great. Thanks for the help build my new business"
  },
  {
    account: "Joe on the Go Coffee Co.",
    date: "2024-02-19",
    quote: "He was very pleasant and understood my concerns."
  },
  {
    account: "Pizza Barn",
    date: "2023-08-18",
    quote: "Very professional"
  },
  {
    account: "Crosstimber Koi of Edmond, LLC",
    date: "2023-07-28",
    quote: "They team works very hard to make sure our needs are met."
  },
  {
    account: "Twigs",
    date: "2023-07-27",
    quote: "Great asset to square! Handled the situation quickly. A+++++++++++++"
  },
  {
    account: "National Center for Children's Illustrated Literature",
    date: "2023-06-19",
    quote: "this is probably the most help we have had since we have been with square"
  },
  {
    account: "Christie Davenport",
    date: "2023-06-02",
    quote: "Dalton was extremely helpful and very informative !!! Super Nice"
  },
  {
    account: "Chunky Dunks Sweet Truck - [Ultimate Parent]",
    date: "2023-05-28",
    quote: "Dalton is knowledgeable and knows Square well. you have to get on online his calendar to talk with him but it's OK because he's always mmmmm time and he never rushes me. Give this dude a raise!"
  },
  {
    account: "Cockscomb",
    date: "2023-05-22",
    quote: "Wow, Dalton, is seriously knowledgeable, kind and understanding! I really appreciate his time and assistance."
  },
  {
    account: "MORELIA MEXICAN RESTAURANT, INC. - [Ultimate Parent]",
    date: "2023-05-13",
    quote: "they all are so nice and very helpful"
  },
  {
    account: "Nussbaum Custom Furniture LLC",
    date: "2023-05-05",
    quote: "Dalton has always been very responsive and helpful. He understands our business, our needs and works with us to solve whatever issue arises."
  },
  {
    account: "Tacos Y Mariscos Ofelia",
    date: "2023-03-06",
    quote: "Best service ever! Thank you for all your help"
  }
];

const copyTemplates = [
  "Your work already shifted someone's day for the better. Let that evidence carry you through the next conversation.",
  "This is your reminder that calm, useful support compounds over time. People remember how you made the hard part easier.",
  "The workday gets lighter when you remember this: your consistency has already become part of someone else's progress.",
  "Today's gratitude is simple: the effort you put into understanding people is visible from the other side of the table.",
  "When the day gets noisy, return to the proof. Your care has already turned frustration into relief for real customers."
];

const cookieButton = document.getElementById("cookieButton");
const resetButton = document.getElementById("resetButton");
const fortuneCard = document.getElementById("fortuneCard");
const fortuneDateLabel = document.getElementById("fortuneDateLabel");
const gratitudeTitle = document.getElementById("gratitudeTitle");
const gratitudeMessage = document.getElementById("gratitudeMessage");
const verbatimQuote = document.getElementById("verbatimQuote");
const quoteSource = document.getElementById("quoteSource");
const luckyNumbers = document.getElementById("luckyNumbers");

function formatDisplayDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function createLuckyNumbers() {
  const unique = new Set();
  while (unique.size < 6) {
    unique.add(Math.floor(Math.random() * 49) + 1);
  }
  return [...unique].sort((a, b) => a - b);
}

function renderLuckyNumbers() {
  luckyNumbers.innerHTML = "";
  createLuckyNumbers().forEach((value) => {
    const chip = document.createElement("span");
    chip.className = "lucky-number";
    chip.textContent = String(value);
    luckyNumbers.appendChild(chip);
  });
}

function pickRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function renderFortune() {
  const today = new Date();
  const entry = pickRandomItem(gratitudeEntries);
  const template = pickRandomItem(copyTemplates);

  fortuneDateLabel.textContent = `Opened ${formatDisplayDate(today)}`;
  gratitudeTitle.textContent = "Today's gratitude";
  gratitudeMessage.textContent = template;
  verbatimQuote.textContent = `"${entry.quote}"`;
  quoteSource.textContent = `From your customer feedback archive • ${entry.date}`;
  renderLuckyNumbers();
}

function openCookie() {
  renderFortune();
  document.body.classList.add("opened");
  fortuneCard.classList.remove("hidden");
  resetButton.classList.remove("hidden");
  cookieButton.setAttribute("aria-expanded", "true");
}

function resetCookie() {
  document.body.classList.remove("opened");
  cookieButton.setAttribute("aria-expanded", "false");
  window.setTimeout(() => {
    if (!document.body.classList.contains("opened")) {
      fortuneCard.classList.add("hidden");
      resetButton.classList.add("hidden");
    }
  }, 650);
}

cookieButton.addEventListener("click", () => {
  if (!document.body.classList.contains("opened")) {
    openCookie();
  }
});

resetButton.addEventListener("click", () => {
  resetCookie();
});
