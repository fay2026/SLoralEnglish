# 🔧 Troubleshooting "No Speech Detected" Error

## 🎯 Quick Checklist

Try these in order:

### 1. ✅ Microphone Permission
- [ ] Click 🔒 icon in browser address bar
- [ ] Set "Microphone" to "Allow"
- [ ] Refresh page (Cmd + R)

### 2. ✅ Use Chrome Browser
- [ ] Open app in Chrome (not Safari/Firefox initially)
- [ ] Chrome has best Web Speech API support

### 3. ✅ Test Mac Microphone
- [ ] Open Voice Memos app
- [ ] Record 5 seconds
- [ ] Play back - can you hear yourself?

### 4. ✅ Increase Input Volume
- [ ] System Settings → Sound → Input
- [ ] Slide "Input volume" to MAXIMUM
- [ ] Speak and watch bars move

### 5. ✅ Speak Immediately
- [ ] Click "Start Recording"
- [ ] Start speaking IMMEDIATELY (within 1 second)
- [ ] Speak continuously for 5+ seconds
- [ ] Speak LOUDER than normal

## 🔍 Detailed Solutions

### Solution 1: Browser Console Check

1. Open browser (Chrome)
2. Press F12 (or Cmd + Option + I)
3. Click "Console" tab
4. Leave it open
5. Try recording
6. Look for error messages in red

**Common errors:**

| Error Message | Meaning | Fix |
|---------------|---------|-----|
| "no-speech" | No speech detected | Speak louder, closer to mic |
| "audio-capture" | Mic access failed | Grant permission, check settings |
| "not-allowed" | Permission denied | Allow microphone in browser |
| "aborted" | Recognition stopped | Speak immediately after starting |

### Solution 2: Microphone Selection

**Check which mic is selected:**

1. System Settings → Sound → Input
2. See list of input devices
3. Select: "MacBook Microphone" (or your preferred mic)
4. Test by speaking - watch "Input level" bars

**If using external mic:**
- Make sure it's plugged in
- Check physical mute button
- Select it in System Settings

### Solution 3: Browser Permissions

**Chrome:**
1. Chrome Settings → Privacy and Security → Site Settings
2. Click "Microphone"
3. Find "http://localhost:3000"
4. Make sure it's set to "Allow"

**Safari:**
1. Safari → Settings → Websites → Microphone
2. Find "localhost"
3. Change to "Allow"

### Solution 4: Web Speech API Compatibility

**Test if Web Speech API works in your browser:**

1. Open browser console (F12)
2. Paste this code:

```javascript
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-US';
recognition.start();
recognition.onresult = (event) => {
  console.log('Speech detected:', event.results[0][0].transcript);
};
recognition.onerror = (event) => {
  console.error('Recognition error:', event.error);
};
```

3. Press Enter
4. Speak into mic
5. Check console for output

**If this works:** App should work too - try again
**If this fails:** Browser doesn't support Web Speech API properly

## 🎤 Recording Best Practices

### DO:
✅ Use Chrome browser
✅ Speak immediately after clicking record
✅ Speak continuously (no long pauses)
✅ Speak at normal or slightly louder volume
✅ Be in quiet environment
✅ Hold Mac steady (don't move it)
✅ Face the microphone
✅ Speak for at least 5 seconds

### DON'T:
❌ Don't wait after clicking record
❌ Don't speak too quietly
❌ Don't have background noise (TV, music, fans)
❌ Don't cover/block the microphone
❌ Don't switch browser tabs while recording
❌ Don't pause for too long (>2 seconds)

## 🔄 Alternative Solutions

### Option 1: Try Safari (if Chrome fails)

Safari also supports Web Speech API:

```bash
open -a Safari http://localhost:3000
```

### Option 2: Switch to Azure Speech (Paid)

If Web Speech API keeps failing, you can switch to Azure:

1. Get Azure Speech API keys (5 hours free/month)
2. Add to .env.local:
   ```
   AZURE_SPEECH_KEY=your_key
   AZURE_SPEECH_REGION=your_region
   ```
3. In app/page.tsx, change line 6:
   ```typescript
   import AudioRecorder from '@/components/AudioRecorder';
   ```
4. Restart server

Azure is more reliable but costs after 5 hours/month.

### Option 3: Check macOS Microphone Privacy

1. System Settings → Privacy & Security
2. Click "Microphone"
3. Make sure your browser (Chrome/Safari) is checked ✅
4. If not listed, try to use mic in browser to trigger permission

## 🆘 Still Not Working?

### Last Resort Checks:

1. **Restart browser completely**
   - Quit browser (Cmd + Q)
   - Reopen
   - Try again

2. **Restart development server**
   ```bash
   # Stop server (Ctrl + C)
   npm run dev
   ```

3. **Clear browser cache**
   - Chrome: Settings → Privacy → Clear browsing data
   - Select "Cached images and files"
   - Clear data

4. **Try different browser**
   - Chrome → Safari → Edge

5. **Restart Mac**
   - Sometimes microphone drivers need restart

## 📊 Diagnostic Information

If still having issues, collect this info:

1. **Browser:** Chrome / Safari / Firefox / Edge
2. **macOS Version:** (System Settings → General → About)
3. **Browser Console Errors:** (F12 → Console → copy errors)
4. **Voice Memos Test:** Works / Doesn't work
5. **Input Level Bars:** Move / Don't move when speaking

Share this information for further help!

## ✅ Success Checklist

You know it's working when:

- [ ] Click "Start Recording (FREE)"
- [ ] Green "🆓 FREE Mode" badge visible
- [ ] **Live transcription panel appears**
- [ ] Your words appear in real-time as you speak
- [ ] Timer counts up
- [ ] Click "Stop"
- [ ] AI analysis completes
- [ ] Results show corrections

**Key indicator:** You should see live transcription text appearing as you speak!

If you see this, it's working correctly! ✨

