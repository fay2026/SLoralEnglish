# 💾 Backup & Storage Guide

## Overview

Your recordings are stored in your browser's localStorage. This guide explains how to backup and restore your data.

## 🔍 Understanding Browser Storage

### What is localStorage?
- **Built-in browser storage** - No server needed
- **Persistent** - Data stays even after closing the browser
- **Browser-specific** - Chrome data won't appear in Safari
- **Limited space** - Usually 5-10MB per domain

### Limitations
⚠️ **Your recordings can be lost if:**
- You clear browser data/cache
- You uninstall the browser
- You use a different browser
- You use a different computer

## 💾 Backup Your Recordings

### Export to File (Recommended)

1. **Click "Export All"** button in the Practice History panel
2. A JSON file will download: `sloral-recordings-YYYY-MM-DD.json`
3. **Save this file** somewhere safe (Desktop, Documents, Cloud Drive)
4. This file contains ALL your recordings, transcriptions, and corrections

### When to Export?
- ✅ After every important practice session
- ✅ Before clearing browser data
- ✅ Before switching browsers
- ✅ Weekly as a backup routine

## 📥 Restore Your Recordings

### Import from File

1. **Click "Import"** button in the Practice History panel
2. Select your previously exported `.json` file
3. Your recordings will be merged with existing ones
4. Duplicates are automatically prevented

### Notes
- Importing **merges** data (doesn't replace)
- You can import multiple backup files
- Original data is preserved

## 🔄 Moving Between Browsers/Computers

### Step 1: Export from Old Browser
```
1. Open app in old browser
2. Click "Export All"
3. Save the JSON file
```

### Step 2: Import to New Browser
```
1. Open app in new browser
2. Click "Import"
3. Select the exported JSON file
```

## 💡 Best Practices

### Regular Backups
- **Daily users**: Export weekly
- **Casual users**: Export after each session
- **Important recordings**: Export immediately

### Safe Storage
- ✅ Save to cloud storage (Google Drive, iCloud, Dropbox)
- ✅ Keep multiple backup copies
- ✅ Name files with dates: `sloral-2026-01-21.json`

### Multiple Devices
If you practice on different devices:
1. Export from Device A
2. Transfer file (email, cloud, USB)
3. Import to Device B

## 🛠️ Technical Details

### File Format
The exported JSON file contains:
```json
[
  {
    "id": "unique-id",
    "date": "2026-01-21T10:30:00.000Z",
    "duration": 15.5,
    "originalText": "your transcription",
    "correctedText": "corrected version",
    "errors": [...],
    "audioUrl": "data:audio/webm;base64,..."
  }
]
```

### Storage Location
- **Windows**: `C:\Users\[Username]\AppData\Local\[Browser]\User Data\Default\Local Storage`
- **Mac**: `~/Library/Application Support/[Browser]/Default/Local Storage`
- **Linux**: `~/.config/[Browser]/Default/Local Storage`

⚠️ **Don't manually edit these files!** Use the Export/Import buttons instead.

## 🆘 Troubleshooting

### "Failed to import recordings"
- ✅ Make sure the file is a valid JSON export
- ✅ Check the file isn't corrupted
- ✅ Try exporting and importing again

### "Storage quota exceeded"
- ⚠️ localStorage is full (usually 5-10MB)
- 📋 Export old recordings
- 🗑️ Delete old recordings you don't need
- 🔄 Import only recent recordings

### Lost all recordings
If you didn't export before losing data:
- ❌ **Cannot be recovered** - localStorage doesn't have backups
- 💡 **Prevention**: Export regularly!

## 🎯 Quick Reference

| Task | Action |
|------|--------|
| Save recordings | Click "Export All" |
| Restore recordings | Click "Import" |
| Move to new browser | Export → Transfer file → Import |
| Free up space | Delete old recordings |
| Merge backups | Import multiple files |

## 📞 Need Help?

If you encounter issues:
1. Check the browser console for error messages (F12)
2. Try exporting to a different location
3. Verify the JSON file is valid (open in text editor)
4. Clear browser cache and try again

---

**Remember**: Regular exports are your best protection against data loss! 💾
