# 📚 Vocabulary List Feature Guide

## Overview
Your SLoralEnglish app now has a powerful vocabulary management and practice system! You can save words from errors, track your progress, and practice them repeatedly.

---

## ✨ Key Features

### 1️⃣ **Add Words from Errors**
- After AI analysis, each error card now has an **"Add to Vocabulary"** button
- Click it to save the word to your personal vocabulary list
- Already added words show "Added to Vocabulary" (gray, disabled)

### 2️⃣ **Vocabulary Panel** (Right Sidebar)
Located below the History Panel on the main page:

**Stats Dashboard:**
- **Total**: All vocabulary words
- **Learning**: Words you're still practicing
- **Mastered**: Words you've mastered (5+ practices)

**Filter Tabs:**
- **All**: View all words
- **Learning**: Only unmastered words
- **Mastered**: Only mastered words

**Each Word Card Shows:**
- Error type badge (Grammar/Vocabulary/Pronunciation/Structure)
- Wrong phrase (crossed out)
- Correct phrase
- Explanation
- Practice count & last practice date
- Action buttons:
  - **Practice**: Increment practice count
  - **Master/Unmark**: Toggle mastered status
  - **Delete (trash icon)**: Remove from list

### 3️⃣ **Practice Mode** (Dedicated Page)
Click **"Practice Mode"** button in the Vocabulary Panel to start!

**Session Stats:**
- Practiced count (this session)
- Mastered count (this session)
- Progress (current word / total words)

**Practice Modes:**
- **Learning Words Only**: Practice only unmastered words (default)
- **All Words**: Practice all vocabulary including mastered

**Practice Flow:**
1. See the **wrong phrase**
2. Click **"Show Answer"**
3. See the **correct phrase** + **explanation**
4. Choose your response:
   - **Need More Practice** (❌): Mark as practiced but not mastered
   - **I Know It!** (✓): Mark as practiced
   - **Mastered!** (🏆): Mark as mastered + practiced

**Auto-Mastery:**
- Words automatically become "mastered" after **5 practices**
- You can manually mark/unmark at any time

**Shuffle:**
- Words are randomly shuffled each session for better learning

---

## 📊 How It Works

### Storage
- All vocabulary is stored in browser `localStorage`
- Key: `sloralenglish_vocabulary`
- Data persists across sessions (until you clear browser data)

### Data Tracked Per Word
```typescript
{
  id: string              // Unique identifier
  word: string            // Wrong phrase
  correct: string         // Correct phrase
  type: ErrorType         // grammar/vocabulary/pronunciation/structure
  explanation: string     // Why it's wrong and how to fix
  addedDate: string       // When added
  practiceCount: number   // How many times practiced
  lastPracticed: string   // Last practice timestamp
  mastered: boolean       // Mastered status
}
```

---

## 🎯 Recommended Workflow

1. **Record & Analyze** your speech
2. **Review errors** in the results
3. **Add difficult words** to vocabulary using the button
4. **Practice regularly** using Practice Mode
5. **Track progress** in the Vocabulary Panel
6. **Master words** over time through repeated practice

---

## 🔄 Practice Tips

1. **Focus on Learning Words**: Use "Learning Words Only" mode to concentrate on unmastered words
2. **Regular Practice**: Practice 5-10 words daily for best results
3. **Honest Self-Assessment**: 
   - Choose "Need More Practice" if you're still uncertain
   - Choose "I Know It!" if you recognized it quickly
   - Choose "Mastered!" only if you're 100% confident
4. **Review Mastered Words**: Occasionally practice "All Words" to reinforce mastered vocabulary
5. **Delete Irrelevant Words**: Clean up your list by removing words you no longer need

---

## 🎉 Benefits

✅ **Personalized Learning**: Only practice YOUR specific errors  
✅ **Spaced Repetition**: Track practice counts for effective learning  
✅ **Progress Tracking**: See your improvement over time  
✅ **Focused Practice**: Filter by learning status  
✅ **Flexible**: Practice anytime, anywhere  
✅ **Motivation**: Visual progress and mastery badges  

---

## 🚀 Quick Start

1. **Add your first word**:
   - Record speech → Analyze → Click "Add to Vocabulary" on any error

2. **View your vocabulary**:
   - Scroll to "My Vocabulary" panel on the home page

3. **Start practicing**:
   - Click "Practice Mode" button
   - Study and mark your progress

4. **Build your learning habit**:
   - Add 5-10 new words weekly
   - Practice 10-15 minutes daily
   - Track your mastery progress

---

## 💡 Pro Tips

- **Don't add too many at once**: Start with 10-20 most common errors
- **Practice in batches**: 5-10 words per session for best focus
- **Mix error types**: Include grammar, vocabulary, and pronunciation errors
- **Celebrate milestones**: When you master 10, 25, 50 words!
- **Regular cleanup**: Remove words you've truly mastered after consistent success

---

## 📱 Navigation

- **Home Page**: Main recording/analysis + Vocabulary Panel (sidebar)
- **Practice Page**: `/practice` - Dedicated practice interface
- **Back to Home**: Click "Back to Home" in Practice Mode header

---

## 🔧 Management Actions

**In Vocabulary Panel:**
- **Practice button**: Quick practice increment
- **Master/Unmark button**: Manual mastery toggle
- **Trash icon**: Delete word
- **Clear All**: Remove all vocabulary (with confirmation)

**In Practice Mode:**
- **Show Answer**: Reveal correct phrase and explanation
- **Need More Practice**: Practice count +1
- **I Know It!**: Practice count +1
- **Mastered!**: Practice count +1, mastered = true
- **Restart Practice Session**: Shuffle and restart

---

## 🎓 Learning Best Practices

1. **Immediate Addition**: Add words right after analysis while fresh in memory
2. **Daily Practice**: 10-15 minutes daily beats 1 hour weekly
3. **Active Recall**: Try to remember before clicking "Show Answer"
4. **Context Review**: Read the explanation every time, not just the correct form
5. **Use in Speech**: Try to use mastered words in your next recordings
6. **Track Trends**: Notice which error types you struggle with most

---

**Happy Learning! 🚀📚**

Your vocabulary list is your personal English improvement roadmap. Use it consistently, and you'll see real progress in your spoken English!

