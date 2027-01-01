# The Library

**You downloaded your ChatGPT data. Now what?**

A free, practical guide to preserving, organizing, searching, and updating your conversation history using tools you control.

Built by Jess & Eric Hale.

Tested on Frankenstein, an eleven-year-old resurrected laptop affectionately known as Frankie.

No paywall. No subscription to our software. No gatekeeping.

## Start with one conversation

1. Keep the original export ZIP untouched. Make a second copy somewhere private. Keep both outside the project folder and outside any public repository.
2. Extract a working copy. If it contains chat.html, open it locally and search for a phrase you remember. Check the date and nearby replies to confirm you found the right exchange. If you only have JSON, keep it intact for conversion.
3. Create a separate local Obsidian vault called Library Test. Create one note from [the conversation template](conversation-template.md). Copy a short exchange with speaker names and record the source filename, conversation ID if available, date and a distinctive phrase. Keep your own commentary separate from quoted text.
4. Close the note. Search the vault for that phrase. Open the result and compare it with the original. A good first test is finding the sentence immediately before and after it.
5. For later exports, compare conversation IDs and update times before adding copies. Preserve different versions separately until you verify which messages changed. Never delete the original based on matching titles.

## Updating a single conversation

[Frankie 5.5](Frankie-v5.5/README.txt) is an experimental Chrome DevTools extension. It observes pages you load for one selected chat. It cannot search your account or guarantee every version is available. Read the installation and checkpoint instructions before starting. Save the main ZIP and the separate versions reports privately. TXT is for reading, JSON preserves observed path order. A path with no text can still have a report.

This starter includes manual search and capture. Bulk import, vault synchronization and the optional bridge guide are still to come. The extension does not give an assistant access to your vault.

## Testing

With Node.js 18 or later, run `node tests/versions.cjs` from the repository root. It uses fictional data. For a live check use a disposable chat with known text and an edited reply. Compare both versions, pause after Saved locally, reopen and resume, then check TXT and JSON against the screen. Treat missing results as unresolved. Never post private transcripts, network logs or screenshots in an issue.

## Development hardware

Frankenstein, affectionately known as Frankie. An eleven-year-old HP Pavilion acquired for $0, resurrected using an old phone to install Linux.

Frankie deserves a raise.
