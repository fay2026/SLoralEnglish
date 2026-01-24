# 🔧 Fix Chrome "Check your microphone" Error

## 🎯 Quick Solution (Do This First!)

### **Step 1: Increase Microphone Volume to MAXIMUM** 🔊

This is the #1 cause of "no speech detected" errors!

**On macOS:**

1. Click  **Apple menu** (top left)
2. **System Settings** → **Sound**
3. Click **Input** tab
4. Find **"Input volume"** slider
5. **Drag it ALL THE WAY to the right** (100%)
6. **Speak** and watch the bars - they should move!

**Screenshot guide:**
```
System Settings
    └── Sound
        └── Input
            ├── Select: MacBook Microphone
            └── Input volume: ████████████ (MAX!)
```

---

### **Step 2: Enable Chrome Microphone Access** ✅

**Method A: In Chrome (Quick)**

1. In Chrome address bar, click **🔒 lock icon**
2. Find **"Microphone"**
3. Change to **"Allow"**
4. **Refresh page** (Cmd + R)

**Method B: Chrome Settings**

1. Open new tab
2. Go to: `chrome://settings/content/microphone`
3. Under "Allowed", click **"Add"**
4. Enter: `http://localhost:3000`
5. Click **"Add"**
6. Refresh the app

---

### **Step 3: Enable Chrome in macOS Privacy** 🔐

**macOS System Settings:**

1. **System Settings** → **Privacy & Security**
2. Click **"Microphone"** (left sidebar)
3. Find **"Google Chrome"** in the list
4. **Check the box** ✅ to enable it
5. **Restart Chrome** completely:
   - Press **Cmd + Q** to quit
   - Reopen Chrome
6. Try the app again

---

## 🧪 **Test Your Microphone First!**

I've added a microphone test tool to the app!

### **How to Use:**

1. **Open:** http://localhost:3000
2. **Click** the blue **"🎤 Test Microphone"** button (top of page)
3. **Or go directly to:** http://localhost:3000/test-mic
4. **Click** "Start Microphone Test"
5. **Speak:** "Hello, testing, one, two, three"
6. **Watch the audio level bar**

**Good Result:** ✅
- Bar shows 30-100% (green)
- Says "Good level!" or "Excellent!"
- → Your mic works!

**Bad Result:** ❌
- Bar stays below 10% (red)
- Says "Too quiet!"
- → Increase volume in System Settings

---

## 📋 **Complete Checklist**

Work through these in order:

- [ ] **Step 1:** System Settings → Sound → Input → Volume to MAX
- [ ] **Step 2:** Chrome address bar → 🔒 → Microphone → Allow
- [ ] **Step 3:** System Settings → Privacy → Microphone → Enable Chrome
- [ ] **Step 4:** Restart Chrome (Cmd + Q, then reopen)
- [ ] **Step 5:** Test at http://localhost:3000/test-mic
- [ ] **Step 6:** If test passes, try main app recording

---

## 🎤 **Verify Mac Microphone Works**

Before blaming the app, test if your Mac mic works:

### **Test 1: Voice Memos**

```bash
open -a "Voice Memos"
```

1. Click red record button
2. Say "Testing one two three"
3. Stop and play back

**Can you hear yourself?**
- ✅ Yes → Mac mic works, issue is Chrome/app
- ❌ No → Mac mic broken or muted

### **Test 2: System Sound Check**

1. **System Settings** → **Sound** → **Input**
2. **Speak normally**
3. **Watch "Input level" bars**

**Do bars move?**
- ✅ Yes → Mic works!
- ❌ No → Mic is muted or broken

---

## 🔧 **Advanced Fixes**

### **Fix 1: Reset Chrome Permissions**

```bash
# Close Chrome completely
# Then delete Chrome preferences (this resets permissions)
rm -rf ~/Library/Application\ Support/Google/Chrome/Default/Preferences
```

Restart Chrome, visit app, allow microphone again.

### **Fix 2: Restart Audio System**

```bash
# Kill and restart macOS audio
sudo killall coreaudiod
```

Enter password. Audio restarts automatically.

### **Fix 3: Close Conflicting Apps**

These apps can lock your microphone:
- Zoom
- Skype
- Microsoft Teams
- FaceTime
- QuickTime Player

**Close them all**, then try the app.

### **Fix 4: Try Different Browser**

If Chrome keeps failing, try Safari:

```bash
open -a Safari http://localhost:3000
```

Safari also supports Web Speech API!

---

## 🎯 **Recording Best Practices**

Once mic is working, follow these tips:

### **DO:**
✅ Speak **immediately** after clicking "Start Recording"
✅ Speak **continuously** (no long pauses)
✅ Speak at **normal or slightly louder** volume
✅ Be in a **quiet room**
✅ **Face the microphone** (don't turn away)
✅ Keep Mac **6-12 inches** from your mouth

### **DON'T:**
❌ Don't wait after clicking record (start speaking within 1 second!)
❌ Don't speak too quietly
❌ Don't have TV/music in background
❌ Don't cover/block the microphone
❌ Don't pause for more than 2 seconds while recording

---

## 🆘 **Still Not Working?**

### **Collect Diagnostic Info:**

1. **Open Chrome DevTools:**
   - Press **F12** (or Cmd + Option + I)
   - Go to **Console** tab

2. **Try recording**

3. **Look for errors** (red text)

4. **Common errors:**

| Error | Meaning | Fix |
|-------|---------|-----|
| "NotAllowedError" | Permission denied | Allow mic in Chrome settings |
| "NotFoundError" | No mic detected | Check mic is plugged in |
| "no-speech" | No speech heard | Speak louder, increase volume |
| "audio-capture" | Can't access audio | Close other apps using mic |

### **Get Help:**

If still stuck, share:
- macOS version
- Chrome version
- Error messages from Console
- Result from microphone test tool
- Voice Memos test result

---

## ✅ **Success!**

You'll know it's working when:

1. ✅ Test tool shows 30%+ audio level (green)
2. ✅ Main app shows **live transcription panel**
3. ✅ Your words appear **in real-time** as you speak
4. ✅ No "no speech detected" error

**Then you're ready to practice!** 🎉

---

## 🔗 **Quick Links**

- **Microphone Test Tool:** http://localhost:3000/test-mic
- **Main App:** http://localhost:3000
- **Chrome Mic Settings:** chrome://settings/content/microphone
- **macOS Sound Settings:** System Settings → Sound → Input
- **macOS Privacy Settings:** System Settings → Privacy & Security → Microphone

---

**Most Common Fix:** Increase input volume to MAXIMUM in System Settings! 🔊

This solves 90% of "no speech detected" errors!

