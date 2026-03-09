// USC Insider Quiz - Questions
// 10 questions about campus traditions, history, insider knowledge, famous alumni, and little-known facts

const questions = [
  {
    "id": 1,
    "question": "In the USC–Notre Dame rivalry trophy, the Jeweled Shillelagh, what specifically is added for each USC victory?",
    "choices": {
      "A": "An emerald shamrock",
      "B": "A ruby Trojan head",
      "C": "A diamond sword",
      "D": "A golden laurel leaf",
      "E": "A garnet 'SC' monogram"
    }
  },
  {
    "id": 2,
    "question": "USC’s oldest surviving campus building has been physically relocated multiple times and now hosts exhibits and events. Which is it?",
    "choices": {
      "A": "Bovard Auditorium",
      "B": "Doheny Memorial Library",
      "C": "Widney Alumni House",
      "D": "Tutor Campus Center",
      "E": "Mudd Hall of Philosophy"
    }
  },
  {
    "id": 3,
    "question": "Which of the following words is NOT one of the five virtues engraved on the base of Tommy Trojan?",
    "choices": {
      "A": "Faithful",
      "B": "Scholarly",
      "C": "Valiant",
      "D": "Skillful",
      "E": "Ambitious"
    }
  },
  {
    "id": 4,
    "question": "Where was Fleetwood Mac’s 'Tusk' famously recorded with the Spirit of Troy in 1979?",
    "choices": {
      "A": "Los Angeles Memorial Coliseum",
      "B": "Shrine Auditorium",
      "C": "Dodger Stadium",
      "D": "Bovard Auditorium",
      "E": "Capitol Records Studio A"
    }
  },
  {
    "id": 5,
    "question": "George Tirebiter, USC’s pre-Traveler live mascot, got his name because he...",
    "choices": {
      "A": "Herded the marching band onto the field",
      "B": "Chased and bit car tires along the street",
      "C": "Howled on key during 'Fight On'",
      "D": "Guarded the Heismans in Heritage Hall",
      "E": "Survived a crosstown kidnapping by hiding under a trolley"
    }
  },
  {
    "id": 6,
    "question": "The wood-paneled, leaded-glass reading room often used as a filming location—the Hoose Library—sits inside which building?",
    "choices": {
      "A": "Doheny Memorial Library",
      "B": "Mudd Hall of Philosophy",
      "C": "Leavey Library",
      "D": "Waite Phillips Hall",
      "E": "Fertitta Hall"
    }
  },
  {
    "id": 7,
    "question": "What’s the origin story behind USC’s colors, cardinal and gold?",
    "choices": {
      "A": "Chosen to match the city flag of Los Angeles",
      "B": "Inspired by California poppies (gold) and campus bricks (red)",
      "C": "Combined from the College of Liberal Arts (cardinal) and the College of Theology (gold) in 1895",
      "D": "Selected by the first football captain after a win over Stanford",
      "E": "Donated dyes from MGM Studios during the 1920s"
    }
  },
  {
    "id": 8,
    "question": "Which current USC facility began life as the 1984 Olympic swim venue known as the McDonald’s Olympic Swim Stadium?",
    "choices": {
      "A": "Galen Center",
      "B": "Lyon Center",
      "C": "Uytengsu Aquatics Center",
      "D": "Dedeaux Field",
      "E": "Cromwell Field and Loker Track Stadium"
    }
  },
  {
    "id": 9,
    "question": "During rivalry week, which student organization is best known for mounting round-the-clock guards of Tommy Trojan to prevent pranks?",
    "choices": {
      "A": "Skull and Dagger",
      "B": "Trojan Knights",
      "C": "Order of the Torch",
      "D": "Cardinal Key",
      "E": "Helenes"
    }
  },
  {
    "id": 10,
    "question": "Which famed figure earned a graduate degree from USC and later became the first human to walk on the Moon?",
    "choices": {
      "A": "Buzz Aldrin",
      "B": "John Glenn",
      "C": "Neil Armstrong",
      "D": "Alan Shepard",
      "E": "Pete Conrad"
    }
  }
];

if (typeof module !== 'undefined') module.exports = { questions };
