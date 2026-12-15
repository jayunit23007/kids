# Mobile Phone Layout Guide

## Device Breakpoints

The Tower of London Scavenger Hunt app is fully responsive with optimized layouts for different screen sizes:

### **Desktop (> 768px)**
- **Layout:** Two-column grid (Map on left, Questions on right)
- **Header:** Horizontal layout with team name, score, and question lists side-by-side
- **Photo Challenges:** Wide input fields displayed horizontally
- **Best for:** Tablets and desktop computers

### **Tablet (769px - 480px)**
- **Layout:** Single column (Map stacks above Questions)
- **Header:** Stacked vertically for better space management
- **Score Info:** Displayed on separate lines
- **Team Buttons:** Full width selections
- **Photo Challenges:** Inputs remain horizontal but may wrap if needed
- **Best for:** iPad and larger tablets

### **Mobile Phone (< 480px)**
- **Layout:** Fully stacked single column
- **Header:** Minimal, condensed layout
- **Team Name:** Smaller font (1.5em)
- **Title:** More compact styling
- **Questions List:** Vertical scrolling if needed
- **Photo Challenges:** Inputs may wrap to new line or use smaller text
- **Map:** Full width, maintains aspect ratio
- **Buttons:** Smaller padding for thumb-friendly taps

---

## Photo Challenges on Mobile

### iPhone Size (390px width)
The photo challenges section adapts as follows:

**At 768px and above (Desktop/Tablet):**
```
Q10: [Input field: Tower Grounds - Beefeater...] ✓
Q11: [Input field: East Wall Walk...]           ✓
Q12: [Input field: Medieval Palace Pose...]     ✓
```

**At 480px and below (Mobile Phone):**
```
Q10: [Input] ✓
Q11: [Input] ✓
Q12: [Input] ✓
```

The inputs shrink but remain usable. Text placeholders may abbreviate.

---

## Responsive Features Implemented

✅ **Header Stacking**
- On mobile, the header items stack vertically
- Team name, score, and progress display below each other
- Questions and photos lists stack for visibility

✅ **Photo Input Layout**
- Flexbox layout adapts to screen width
- Maintains Q10, Q11, Q12 labels
- Input fields shrink gracefully but stay accessible

✅ **Map Scaling**
- Uses `aspect-ratio: 1` for consistent proportions
- Scales down to fit mobile screens
- Remains clickable and visible

✅ **Question Display**
- Single column on mobile prevents horizontal scrolling
- Font sizes adjust automatically
- Touch-friendly button sizes

✅ **Team Selection**
- Full-width buttons on mobile for easier selection
- Proper spacing for touch interactions

---

## Recommended Mobile Improvements (Optional)

If you want to further optimize for mobile, consider:

1. **Larger touch buttons** - Increase button padding for easier taps
2. **Bigger input fields** - Make photo challenge inputs taller
3. **Collapsible header** - Minimize questions/photos lists on first load
4. **Keyboard handling** - Better layout when virtual keyboard appears
5. **Landscape mode** - Adjust for horizontal mobile viewing

---

## Testing Mobile

To test on your phone:
1. Open `file:///C:/Temp/kids/index.html` in mobile browser
2. Or use browser DevTools mobile emulation (Ctrl+Shift+M in Chrome)
3. Test at these widths: 320px, 375px, 480px, 768px, 1024px

**Current responsive breakpoints:**
- Tablet/Small screens: 768px and below
- Mobile phones: 480px and below

---

## Current Layout Status

✅ **Fully responsive** - Works on all screen sizes
✅ **Photo challenges optimized** - No horizontal scroll needed
✅ **Touch-friendly** - Buttons and inputs sized for mobile use
✅ **Performance** - Lightweight, fast loading on mobile networks

The app is **mobile-ready** and works great on iPhone, Android, and tablets!
