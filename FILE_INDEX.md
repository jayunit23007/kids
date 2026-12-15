# Tower of London Scavenger Hunt - File Index

## 📂 Project Structure

```
c:\Temp\kids\
├── index.html              🎮 LAUNCH THIS FILE
├── styles.css              🎨 Styling
├── script.js               ⚙️ Game Logic
├── data.js                 📊 Questions
├── README.md               📖 Full Documentation
├── PROJECT_SUMMARY.md      📋 Project Details
├── QUICK_START.md          🚀 Quick Launch Guide
└── FILE_INDEX.md           📑 This file
```

---

## 🎮 Main Application Files

### **index.html** ⭐ START HERE
- **Purpose**: Main application page and HTML structure
- **What it does**: 
  - Displays the user interface
  - Loads CSS styling
  - Loads JavaScript logic
  - Contains start screen and game screen
- **Contains**:
  - Team selection interface
  - Game playing area
  - Settings modal
  - SVG map container
- **To run**: Open this file in any web browser

### **styles.css**
- **Purpose**: All visual styling and responsive design
- **What it contains**:
  - Color scheme (burgundy, gold theme)
  - Layout (flexbox and grid)
  - Responsive breakpoints
  - Animations and transitions
  - Mobile optimization
- **Key variables**:
  - Colors, fonts, spacing
  - Easy to customize

### **script.js**
- **Purpose**: Game logic and interactions
- **What it does**:
  - Handles team selection
  - Loads questions
  - Validates answers
  - Tracks score and progress
  - Updates UI in real-time
  - Manages hints system
  - Shows completion screen
- **Main functions**:
  - `startHunt()` - Start game
  - `loadQuestion()` - Display question
  - `submitAnswer()` - Validate answer
  - `showHint()` - Show hint
  - `updateProgress()` - Update score/progress
  - `updateMap()` - Update visual map

### **data.js**
- **Purpose**: All game content (questions, paths, locations)
- **What it contains**:
  - `huntData.teamPaths.teamA` - 6 questions for Team A
  - `huntData.teamPaths.teamB` - 6 questions for Team B
  - `huntData.locations` - Tower location data
- **Question fields**:
  - `id` - Question number
  - `part` - Section heading
  - `location` - Where to find answer
  - `clue` - The question text
  - `answers` - Array of acceptable answers
  - `points` - Points for this question (10)
  - `hint` - Help text
  - `x, y` - Map coordinates

---

## 📖 Documentation Files

### **README.md** (Full Documentation)
- Comprehensive user guide
- Feature descriptions
- How to use the application
- Customization instructions
- Technical details
- Browser compatibility
- Educational value
- Tips for best experience
- **Read this if**: You want complete documentation

### **PROJECT_SUMMARY.md** (Project Overview)
- Complete project summary
- Requirements checklist
- Testing results
- Features implemented
- Technical specifications
- Customization guide
- File descriptions
- **Read this if**: You want project details and overview

### **QUICK_START.md** (Quick Launch Guide)
- Fast startup instructions
- Playing the game step-by-step
- Tips and tricks
- Troubleshooting
- Two team routes
- Scoring system
- **Read this if**: You want to start quickly

### **FILE_INDEX.md** (This File)
- Directory structure
- File descriptions
- Purpose of each file
- How to customize
- **Read this if**: You need to understand file organization

---

## 🚀 How to Get Started

### Option 1: Quickest Start (1 minute)
1. Double-click `index.html`
2. Select team and enter name
3. Click "Start the Hunt!"
4. Have fun! 🎉

### Option 2: Read Documentation First (10 minutes)
1. Read `QUICK_START.md` - 3 minutes
2. Read `README.md` - 7 minutes
3. Then open `index.html`
4. Play and enjoy! 🏆

### Option 3: Full Understanding (20 minutes)
1. Read `QUICK_START.md`
2. Read `PROJECT_SUMMARY.md`
3. Scan `README.md`
4. Explore the code
5. Launch and test

---

## 🔧 Customization Guide

### Edit Questions
**File**: `data.js`

**Example**:
```javascript
{
  id: 1,
  part: "OUTER WARD & GATES",
  location: "River Gate (Traitors' Gate)",
  clue: "Look through the bars above the water: what animal sculpture sits waiting on the steps?",
  answers: ["raven", "wire raven", "sculpture"],
  points: 10,
  hint: "It's a symbolic bird from British history",
  x: 20,
  y: 25
}
```

**To change**:
- `clue` - Modify the question text
- `answers` - Add/remove acceptable answers
- `hint` - Change the help text
- `points` - Adjust points (usually keep at 10)

### Edit Styling
**File**: `styles.css`

**Key section**:
```css
:root {
  --primary-color: #8b1a1a;      /* Dark red */
  --secondary-color: #d4af37;    /* Gold */
  --accent-color: #ff6b6b;       /* Light red */
  /* ... more colors ... */
}
```

**Common changes**:
- Change colors (modify hex values)
- Adjust font sizes
- Modify spacing/padding
- Change button styles

### Edit Game Logic
**File**: `script.js`

**Key functions**:
- `startHunt()` - Runs when player clicks Start
- `loadQuestion()` - Displays current question
- `submitAnswer()` - Checks if answer is correct
- `showCompletion()` - Shows final score screen

---

## 📊 Content Organization

### Team A Path (Different from Team B)
```
1. Traitors' Gate (Outer Ward)
   ↓
2. Tower Green (Outer Ward)
   ↓
3. White Tower 2nd Floor (White Tower)
   ↓
4. Beauchamp Tower (Palaces)
   ↓
5. Jewel House (Palaces)
   ↓
6. East Wall Walk (Photo)
```

### Team B Path (Completely Different)
```
1. South Lawn (Outer Ward)
   ↓
2. White Tower - Line of Kings (White Tower)
   ↓
3. St John's Chapel (White Tower)
   ↓
4. Wakefield Tower (Palaces)
   ↓
5. Tower Grounds (Photo)
   ↓
6. Medieval Palace (Photo)
```

---

## 🎯 Key Features

✅ **Two different routes** - Team A and Team B explore different areas
✅ **Progressive unlocking** - Only one question at a time
✅ **Answer validation** - Smart checking of multiple acceptable answers
✅ **Interactive map** - Shows route with progress markers
✅ **Hint system** - One hint per question
✅ **Score tracking** - 10 points per question (120 total)
✅ **Progress visual** - Bar and counter updating in real-time
✅ **Mobile friendly** - Works on tablets and phones
✅ **No dependencies** - Pure HTML/CSS/JavaScript
✅ **Offline capable** - Works without internet

---

## 🌐 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Great |
| Safari | ✅ Full | Good |
| Edge | ✅ Full | Good |
| Mobile Safari | ✅ Full | Good for iPad |
| Chrome Mobile | ✅ Full | Good for Android |

---

## 📱 Device Compatibility

| Device | Support | Experience |
|--------|---------|------------|
| iPad | ✅ Excellent | Perfect for use at Tower |
| Android Tablet | ✅ Excellent | Perfect for use at Tower |
| iPhone | ✅ Good | Portrait mode recommended |
| Android Phone | ✅ Good | Portrait mode recommended |
| Laptop | ✅ Great | Full experience |
| Desktop | ✅ Great | Full experience |

---

## 🔐 Technical Notes

### No External Dependencies
- No libraries needed
- No internet required
- No server needed
- Works completely offline
- Self-contained in folder

### File Sizes
- index.html: 6.73 KB
- styles.css: 8.69 KB
- script.js: 8.29 KB
- data.js: 5.91 KB
- **Total: ~30 KB** (very small, fast loading)

### Performance
- Loads instantly
- No lag or delays
- Smooth animations
- Fast answer validation
- Efficient memory usage

---

## 🎓 Educational Features

### For 11-14 Year Olds
✅ Age-appropriate content
✅ Engaging interactive experience
✅ Educational about Tower of London
✅ Teamwork and collaboration
✅ Problem-solving skills
✅ Navigation and spatial awareness
✅ Observation and attention to detail

---

## 🛠️ Troubleshooting

### "Page won't load"
- Refresh browser (Ctrl+R)
- Try different browser
- Check file is in correct location

### "Questions won't appear"
- Refresh page
- Clear browser cache
- Try private/incognito mode

### "Answers won't validate"
- Answers are case-insensitive
- Try without extra spaces
- Check spelling

### "Need to restart game"
- Click ⚙️ settings button
- Click "Reset Game"
- Confirm when asked

---

## 📞 Support & Help

**Documentation**:
- README.md - Full guide
- QUICK_START.md - Quick start
- PROJECT_SUMMARY.md - Project details
- This file - File organization

**Common Issues**:
- See QUICK_START.md "If Something Goes Wrong"
- See README.md "Support" section

**Customization**:
- See PROJECT_SUMMARY.md "Customization Guide"
- Edit data.js for questions
- Edit styles.css for styling

---

## 🎉 You're All Set!

Everything you need is in this folder. Just:

1. **To play**: Open `index.html` in a browser
2. **To learn**: Read `README.md` or `QUICK_START.md`
3. **To customize**: Edit `data.js` or `styles.css`
4. **For details**: Check `PROJECT_SUMMARY.md`

---

## 📋 File Checklist

Before using, verify you have:
- ✅ index.html (main app)
- ✅ styles.css (styling)
- ✅ script.js (logic)
- ✅ data.js (questions)
- ✅ README.md (docs)
- ✅ QUICK_START.md (quick guide)
- ✅ PROJECT_SUMMARY.md (details)

**All files present?** You're ready to go! 🚀

---

**Version**: 1.0  
**Last Updated**: December 2024  
**Status**: ✅ Ready to Use  

🏰 **Happy Exploring!** 🏰
