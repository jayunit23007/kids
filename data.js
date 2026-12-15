// Tower of London Scavenger Hunt Data
// Two different team paths with updated coordinates for better map visualization

const huntData = {
  teamPaths: {
    teamA: [
      {
        id: 1,
        part: "OUTER WARD & GATES",
        location: "River Gate (Traitors' Gate)",
        clue: "Look through the bars above the water: what animal sculpture sits waiting on the steps?",
        answers: ["raven", "wire raven", "sculpture"],
        points: 10,
        hint: "It's a symbolic bird from British history",
        x: 200,
        y: 310,
        image: "🦅"
      },
      {
        id: 2,
        part: "OUTER WARD & GATES",
        location: "South Lawn",
        clue: "Legend says the kingdom falls if they leave. Check the signs near the South Lawn to find the name of one current raven.",
        answers: ["jubilee", "harris", "gripp", "poppy", "georgie"],
        points: 10,
        hint: "Look for the raven information sign",
        x: 250,
        y: 290,
        image: "🐦"
      },
      {
        id: 3,
        part: "OUTER WARD & GATES",
        location: "Tower Green - Scaffold Site",
        clue: "Find the glass pillow memorial on Tower Green. Count how many people were executed inside the walls rather than on Tower Hill.",
        answers: ["10", "ten"],
        points: 10,
        hint: "The memorial commemorates famous Tudor prisoners",
        x: 150,
        y: 230,
        image: "🕯️"
      },
      {
        id: 7,
        part: "PALACES & TOWERS",
        location: "Beauchamp Tower",
        clue: "Enter the Beauchamp Tower and find a carving left behind by a Tudor prisoner. What family crest is prominently carved?",
        answers: ["dudley", "dudley family", "lion bear"],
        points: 10,
        hint: "Look for a heraldic design on the first floor walls",
        x: 85,
        y: 85,
        image: "🗿"
      },
      {
        id: 8,
        part: "PALACES & TOWERS",
        location: "Lower Wakefield Tower",
        clue: "Find the replica of the 'Scavenger's Daughter'. What did this device do to prisoners?",
        answers: ["crush", "crushed", "compressed"],
        points: 10,
        hint: "It had a very different effect than the more famous device",
        x: 315,
        y: 130,
        image: "⚔️"
      },
      {
        id: 9,
        part: "PALACES & TOWERS",
        location: "Jewel House",
        clue: "Look at the Sovereign's Sceptre to see the Cullinan I Diamond. How many carats is it?",
        answers: ["530.2", "530", "5302", "five hundred thirty"],
        points: 10,
        hint: "It's one of the largest diamonds in the world",
        x: 260,
        y: 180,
        image: "💎"
      },
      {
        id: 4,
        part: "THE WHITE TOWER",
        location: "White Tower - Line of Kings",
        clue: "Inside the White Tower (Line of Kings), find Henry VIII's massive suit of armour. What unusual piece protects the lower front of the body?",
        answers: ["codpiece", "steel skirt", "tonlet"],
        points: 10,
        hint: "It's a distinctive piece of foot-combat armour",
        x: 200,
        y: 170,
        image: "🛡️"
      },
      {
        id: 5,
        part: "THE WHITE TOWER",
        location: "White Tower - Second Floor",
        clue: "Spot the giant sculpture made from antique weapons and armour on the second floor of the White Tower. What is it called?",
        answers: ["dragon of fire", "dragon", "fire dragon"],
        points: 10,
        hint: "It has a dramatic name related to fire",
        x: 200,
        y: 170,
        image: "🐉"
      },
      {
        id: 6,
        part: "THE WHITE TOWER",
        location: "St John's Chapel",
        clue: "Climb to the oldest room in the fortress (1080). What decorative shape is carved on the stone tops (capitals) of the Norman pillars?",
        answers: ["scallop", "leaf", "shell", "cushion", "floral"],
        points: 10,
        hint: "Look at the ornamental tops of the pillars",
        x: 200,
        y: 140,
        image: "⛪"
      },
      {
        id: 10,
        part: "PHOTO CHALLENGES",
        location: "Tower Grounds - Beefeater",
        clue: "Photo with 'Beefeater'",
        answers: ["beefburger", "beefeater", "photo", "done", "yes", "taken"],
        points: 10,
        hint: "Take a photo with a Yeoman Warder in their uniform!",
        x: 180,
        y: 150,
        image: "👮"
      },
      {
        id: 11,
        part: "PHOTO CHALLENGES",
        location: "East Wall Walk",
        clue: "Photo of you with Tower Bridge behind",
        answers: ["falling", "bridge", "photo", "done", "yes", "taken"],
        points: 10,
        hint: "Take a group photo with Tower Bridge in the background!",
        x: 340,
        y: 120,
        image: "📸"
      },
      {
        id: 12,
        part: "PHOTO CHALLENGES",
        location: "Medieval Palace Pose",
        clue: "Pose next to the Throne in St Thomas Tower",
        answers: ["bedpan", "bedroom", "photo", "done", "yes", "taken", "posed"],
        points: 10,
        hint: "Find Edward I's reconstructed throne room and pose next to it!",
        x: 315,
        y: 250,
        image: "👑"
      }
    ],
    teamB: [
      {
        id: 1,
        part: "OUTER WARD & GATES",
        location: "River Gate (Traitors' Gate)",
        clue: "Look through the bars above the water: what animal sculpture sits waiting on the steps?",
        answers: ["raven", "wire raven", "sculpture"],
        points: 10,
        hint: "It's a symbolic bird from British history",
        x: 200,
        y: 310,
        image: "🦅"
      },
      {
        id: 2,
        part: "OUTER WARD & GATES",
        location: "South Lawn",
        clue: "Legend says the kingdom falls if they leave. Check the signs near the South Lawn to find the name of one current raven.",
        answers: ["jubilee", "harris", "gripp", "poppy", "georgie"],
        points: 10,
        hint: "Look for the raven information sign",
        x: 250,
        y: 290,
        image: "🐦"
      },
      {
        id: 3,
        part: "OUTER WARD & GATES",
        location: "Tower Green - Scaffold Site",
        clue: "Find the glass pillow memorial on Tower Green. Count how many people were executed inside the walls rather than on Tower Hill.",
        answers: ["10", "ten"],
        points: 10,
        hint: "The memorial commemorates famous Tudor prisoners",
        x: 150,
        y: 230,
        image: "🕯️"
      },
      {
        id: 4,
        part: "THE WHITE TOWER",
        location: "White Tower - Line of Kings",
        clue: "Inside the White Tower (Line of Kings), find Henry VIII's massive suit of armour. What unusual piece protects the lower front of the body?",
        answers: ["codpiece", "steel skirt", "tonlet"],
        points: 10,
        hint: "It's a distinctive piece of foot-combat armour",
        x: 200,
        y: 170,
        image: "🛡️"
      },
      {
        id: 5,
        part: "THE WHITE TOWER",
        location: "White Tower - Second Floor",
        clue: "Spot the giant sculpture made from antique weapons and armour on the second floor of the White Tower. What is it called?",
        answers: ["dragon of fire", "dragon", "fire dragon"],
        points: 10,
        hint: "It has a dramatic name related to fire",
        x: 200,
        y: 170,
        image: "🐉"
      },
      {
        id: 6,
        part: "THE WHITE TOWER",
        location: "St John's Chapel",
        clue: "Climb to the oldest room in the fortress (1080). What decorative shape is carved on the stone tops (capitals) of the Norman pillars?",
        answers: ["scallop", "leaf", "shell", "cushion", "floral"],
        points: 10,
        hint: "Look at the ornamental tops of the pillars",
        x: 200,
        y: 140,
        image: "⛪"
      },
      {
        id: 7,
        part: "PALACES & TOWERS",
        location: "Beauchamp Tower",
        clue: "Enter the Beauchamp Tower and find a carving left behind by a Tudor prisoner. What family crest is prominently carved?",
        answers: ["dudley", "dudley family", "lion bear"],
        points: 10,
        hint: "Look for a heraldic design on the first floor walls",
        x: 85,
        y: 85,
        image: "🗿"
      },
      {
        id: 8,
        part: "PALACES & TOWERS",
        location: "Lower Wakefield Tower",
        clue: "Find the replica of the 'Scavenger's Daughter'. What did this device do to prisoners?",
        answers: ["crush", "crushed", "compressed"],
        points: 10,
        hint: "It had a very different effect than the more famous device",
        x: 315,
        y: 130,
        image: "⚔️"
      },
      {
        id: 9,
        part: "PALACES & TOWERS",
        location: "Jewel House",
        clue: "Look at the Sovereign's Sceptre to see the Cullinan I Diamond. How many carats is it?",
        answers: ["530.2", "530", "5302", "five hundred thirty"],
        points: 10,
        hint: "It's one of the largest diamonds in the world",
        x: 260,
        y: 180,
        image: "💎"
      },
      {
        id: 10,
        part: "PHOTO CHALLENGES",
        location: "Tower Grounds - Beefeater",
        clue: "Photo with 'Beefeater'",
        answers: ["beefburger", "beefeater", "photo", "done", "yes", "taken"],
        points: 10,
        hint: "Take a photo with a Yeoman Warder in their uniform!",
        x: 180,
        y: 150,
        image: "👮"
      },
      {
        id: 11,
        part: "PHOTO CHALLENGES",
        location: "East Wall Walk",
        clue: "Photo of you with Tower Bridge behind",
        answers: ["falling", "bridge", "photo", "done", "yes", "taken"],
        points: 10,
        hint: "Take a group photo with Tower Bridge in the background!",
        x: 340,
        y: 120,
        image: "📸"
      },
      {
        id: 12,
        part: "PHOTO CHALLENGES",
        location: "Medieval Palace Pose",
        clue: "Pose next to the Throne in St Thomas Tower",
        answers: ["bedpan", "bedroom", "photo", "done", "yes", "taken", "posed"],
        points: 10,
        hint: "Find Edward I's reconstructed throne room and pose next to it!",
        x: 315,
        y: 250,
        image: "👑"
      }
    ]
  },

  locations: {
    1: { name: "Traitors' Gate", x: 200, y: 310 },
    2: { name: "South Lawn", x: 250, y: 290 },
    3: { name: "Tower Green", x: 150, y: 230 },
    4: { name: "White Tower", x: 200, y: 170 },
    5: { name: "White Tower", x: 200, y: 170 },
    6: { name: "St John's Chapel", x: 200, y: 140 },
    7: { name: "Beauchamp Tower", x: 85, y: 85 },
    8: { name: "Wakefield Tower", x: 315, y: 130 },
    9: { name: "Tower Grounds", x: 180, y: 150 },
    10: { name: "East Wall Walk", x: 340, y: 120 },
    11: { name: "Medieval Palace", x: 315, y: 250 }
  }
};
