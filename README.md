# Tower of London: Secrets & Spies - Interactive Scavenger Hunt

🏰 A web-based scavenger hunt application for 11-14 year olds exploring the Tower of London.

## Features

✅ **Two Different Team Paths** - Each team (Team A & Team B) gets a different sequence of questions to explore different areas of the Tower

✅ **Progressive Question Unlocking** - Questions only appear after the previous one is correctly answered

✅ **Interactive Map** - Visual representation of the Tower of London showing the route as teams progress through the hunt
- Green markers = completed questions
- Red markers = current location
- Gray markers = upcoming questions

✅ **Answer Validation** - Smart answer checking that recognizes multiple acceptable responses for each question

✅ **Hint System** - Each question has a contextual hint that kids can request to help guide them in the right direction

✅ **Real-time Scoring** - Track points as they go (120 points total)

✅ **Progress Tracking** - Visual progress bar and counter showing how many questions remain

✅ **Mobile Friendly** - Works great on tablets and phones for use at the Tower

✅ **Completion Screen** - Celebratory finish screen with score-based messages and encouragement

## How to Use

### Starting the Game

1. Open `index.html` in a web browser
2. Choose your team (Team A or Team B) - each has a different route through the Tower
3. Enter your team name
4. Click "Start the Hunt!"

### During the Game

1. **Read the Clue** - Each question includes the location and a detailed clue
2. **Explore** - Find the item, location, or answer at the Tower
3. **Enter Answer** - Type your answer in the text box
4. **Submit** - Click "Submit Answer" or press Enter
5. **Get Feedback** - You'll see if your answer is correct
6. **Request Hints** - If stuck, click "Get Hint" for guidance
7. **Continue** - The next question automatically appears after a correct answer

Use **Questions & photo challenges** in the game header to expand or collapse the challenge lists and photo answer fields. The score and progress stay visible when collapsed.
Photo challenges answered in the header are skipped when the main question flow reaches them.

On mobile and tablet screens, tap **Tower Map & Route** to expand or collapse the map. It starts collapsed so the current question is easier to see.

Correct answers trigger fireworks and a cheering sound. With reduced motion enabled, the fireworks are shown without animation. Turn the sound off in **Game Settings** if needed.

The cheering sound is a shortened, faded excerpt of [Clapping hurray by starlite](https://commons.wikimedia.org/wiki/File:Clapping_hurray.ogg), released into the public domain.

### Scoring

- Each question is worth 10 points
- 6 questions total = 120 points maximum
- Different types of questions:
  - **Text answers** - Describe what you see
  - **Number answers** - Count items or find specific numbers
  - **Photo challenges** - Take pictures at specific locations

### Map Navigation

The left-side map shows:
- Your path through the Tower
- Red dot = where you are now
- Green dots = completed questions
- Gray dots = questions you haven't reached yet
- Hover over dots to see location names

## Team Paths

### Team A Route
1. River Gate (Traitors' Gate)
2. Tower Green - Scaffold Site
3. White Tower - Second Floor
4. Beauchamp Tower
5. Jewel House
6. East Wall Walk

### Team B Route
1. South Lawn - Royal Ravens
2. White Tower - Line of Kings
3. St John's Chapel
4. Lower Wakefield Tower
5. Tower Grounds - Beefeater Photo
6. Medieval Palace - Edward I's Bedchamber

## Questions & Answers

Each team has 6 unique questions worth 10 points each, covering:
- **Part 1: Outer Ward & Gates** - Explore the perimeter and gates
- **Part 2: The White Tower** - Discover the historic center and artifacts
- **Part 3: Palaces & Towers** - Visit prisoner areas and royal chambers
- **Part 4: Photo Challenges** - Capture memories and special moments

## Technical Details

### Files Included
- `index.html` - Main application page
- `styles.css` - All styling and responsive design
- `script.js` - Game logic and interaction handling
- `data.js` - Question data and team paths

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

### Responsive Design
The app works on:
- Desktop computers
- Tablets (iPad, Android tablets)
- Smartphones
- Any screen size from 320px to 1920px wide

## Tips for Best Experience

1. **At the Tower** - Use this app on tablets during your visit for the best interactive experience
2. **Camera Ready** - For photo challenges, make sure your device has a camera
3. **Answer Format** - Answers aren't case-sensitive and accept multiple valid variations
4. **Take Your Time** - You can use hints without penalty - they're there to help!
5. **Team Discussion** - Encourage all team members to work together
6. **Settings** - Use the ⚙️ button to reset the game if needed

## Customization

To modify the questions, locations, or points:

1. Open `data.js`
2. Edit the `huntData` object:
   - Change questions, answers, or hints
   - Adjust point values
   - Modify locations and coordinates

3. Example format:
```javascript
{
  id: 1,
  part: "OUTER WARD & GATES",
  location: "River Gate (Traitors' Gate)",
  clue: "Look through the bars above the water...",
  answers: ["raven", "wire raven", "sculpture"],
  points: 10,
  hint: "It's a symbolic bird from British history",
  x: 20,
  y: 25
}
```

## Educational Value

This scavenger hunt:
- 🏛️ Teaches Tower of London history and facts
- 🔍 Encourages observation and attention to detail
- 📍 Improves navigation and spatial awareness
- 👥 Promotes teamwork and collaboration
- 🧠 Challenges problem-solving skills
- 📱 Introduces digital learning tools

## Support

If questions don't appear or answers aren't working:
1. Refresh the page (Ctrl+R or Cmd+R)
2. Try a different browser
3. Check that you're answering in lowercase (don't worry about capitals!)
4. Use the Settings button (⚙️) to reset if needed

## Version

Tower of London Scavenger Hunt v1.0
Perfect for school groups, family visits, or independent exploration!

---

**Happy Exploring! 🏰**
