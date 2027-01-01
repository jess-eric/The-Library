# Optional Google Drive bridge

[Return to the beginner guide](README.md)

The bridge is a one-way copy of notes you select. Your vault stays on your computer. Drive gets a second copy of the text. This does not automatically give ChatGPT access, install anything in your vault or make an assistant remember every conversation.

**Choose one route.** Use A for occasional copies with no commands. Use B for repeatable updates. Then try C if you want to look up a note from ChatGPT. Each route needs a Google account with enough space. Skip this page entirely to keep everything local.

## A. Upload one note by hand

1. In Obsidian create a new note named **Library Test**. Type a harmless sentence containing a made-up word and a few random digits. Keep the digits to yourself so you can test retrieval.
2. Right-click the note in the file list and choose **Show in system explorer** or **Reveal in Finder**. If unavailable, open the vault folder on your computer and search for `Library Test.md`.
3. Sign in to [Google Drive](https://drive.google.com/). Check the account picture. In **My Drive** choose **New → New folder** and name it **Library Manual**. Open the folder. Check **Share → General access** is **Restricted** and review who has access, including inherited access.
4. Choose **New → File upload**, select the test note and wait for the upload to finish. Open the file or download a copy and open it in a text editor. Check the sentence.
5. Repeat only for notes you want in Drive. If asked about an existing file, check its folder and contents before replacing it. Renaming a note can leave an older copy behind.

## B. Repeatable copies with rclone

rclone is a file transfer program. A **remote** is a saved connection to your Drive. We will name it **LibraryDrive**. Its destination folder is **Library Bridge**. Keep this separate from the manual folder because the limited permission used here can miss files made by other apps.

### Install on the computer that holds your vault

Open **Terminal** from the application menu on Linux, **Terminal** via Spotlight on Mac, or **PowerShell** from Start on Windows. Paste one command at a time and press Enter. Use only the installation steps for your system.

- **Linux Mint or Ubuntu:** Run `sudo apt update` followed by `sudo apt install rclone`. Enter your computer password if asked. It may stay invisible as you type. Review the package list and press Y to install.
- **Windows:** Run `winget install Rclone.Rclone`. Close PowerShell and open it again after installation.
- **Mac with Homebrew:** Run `brew install rclone`. Without Homebrew use [rclone's macOS instructions](https://rclone.org/install/#macos) or use route A.

Run `rclone version`. If you see a version number, continue. If the command isn't found, reopen the terminal and check the [installation guide](https://rclone.org/install/).

### Connect a personal Google Drive

1. Run `rclone config`. Choose **n** for a new remote. Enter `LibraryDrive`. If that name already exists, quit and check what it points to before continuing.
2. For storage type enter `drive` for Google Drive. Leave client ID and secret blank by pressing Enter at each prompt to use the built-in client.
3. Choose the scope labeled **drive.file**. Use its label because menu numbers change. This limits rclone to files it creates or has been granted access to. It does not limit a separate ChatGPT connection.
4. Leave any root folder ID and service account file blank. Decline advanced configuration. Choose browser authentication on this computer. In the browser, verify the account and permissions before allowing access. Return to the terminal after approval.
5. For a personal My Drive, answer **No** to Shared Drive. Confirm the configuration with **Yes**, then **q** to quit. Never share a configuration file, token, authorization link or screenshot of that screen. See [rclone's Drive instructions](https://rclone.org/drive/) if prompts differ.

### Test without sending your archive

In your home folder (the folder named for your computer login), create **Library Outbox**. Copy only the harmless Library Test note from A into it. Use your file manager's Copy and Paste so the original stays in the vault. The folder should contain exactly one Markdown file.

The following commands work in PowerShell and standard Mac or Linux terminals. Leave `$HOME` as written. If your home folder is already cloud-synced, use another private location and replace the entire quoted local path consistently.

Preview the transfer first. This should list your test file as skipped because of the dry run.

```sh
rclone copy "$HOME/Library Outbox" "LibraryDrive:Library Bridge" --include "*.md" --dry-run -v
```

If the source can't be found, check the folder location and spelling. If other notes appear, stop and inspect the outbox. Once the preview matches your intent, run these commands separately.

```sh
rclone copy "$HOME/Library Outbox" "LibraryDrive:Library Bridge" --include "*.md" --progress
rclone check "$HOME/Library Outbox" "LibraryDrive:Library Bridge" --include "*.md" --one-way
```

Look for zero differences **and** a matching file. Open Drive in your browser and check the new folder, its sharing settings and the test sentence. rclone creates the destination during the real copy. If you see two folders with the same name, identify which contains the test before uploading more.

### Update chosen notes or an entire collection

- **Selected notes:** Copy the latest versions into the outbox, preserving subfolders for notes with the same name. Repeat the preview, copy and check above. The outbox contains snapshots. Editing the original vault note won't refresh them automatically.
- **All imported ChatGPT notes:** Only do this if you want every note in that folder stored in Drive. Right-click an imported note in Obsidian and reveal it on disk. Locate the ChatGPT folder above the year folders. Use its actual path. The example below assumes the vault sits directly in your home folder and uses Nexus defaults. If your path differs, replace the first quoted path on all three lines. Use a separate destination to avoid mixing with the outbox.

Run the first line alone. Review filenames and the destination before running the next two.

```sh
rclone copy "$HOME/The Library/Nexus/Conversations/ChatGPT" "LibraryDrive:Library Bridge/Archive" --include "*.md" --dry-run -v
rclone copy "$HOME/The Library/Nexus/Conversations/ChatGPT" "LibraryDrive:Library Bridge/Archive" --include "*.md" --progress
rclone check "$HOME/The Library/Nexus/Conversations/ChatGPT" "LibraryDrive:Library Bridge/Archive" --include "*.md" --one-way
```

Repeat after each verified import. [Copy](https://rclone.org/commands/rclone_copy/) can replace changed files at matching paths. It leaves destination-only files alone. Avoid editing the Drive copies. Don't add `--ignore-existing` because it skips later edits. Avoid `sync` because it can remove files. The filter excludes attachment files, but sensitive text and links inside notes still travel. Check for stale copies in Drive after local renames or deletions. A one-way check ignores extra destination files.

## C. Ask ChatGPT to find the test note

1. Open ChatGPT's plugin or app directory from Settings. Search for **Google Drive**. If offered, install or connect it and sign in to the Google account used above. Review permissions. Access may extend beyond your bridge folder. If you don't want that access, stop here or use a separate account containing only approved files.
2. Start a fresh chat. Select Google Drive from the tools menu if needed. Ask, “Search Google Drive for Library Test.md. Open it and quote the test sentence with the digits. Link the source. If you cannot read it, say so.”
3. Compare the answer and source link with the actual note. If search fails, check the account, try the direct private Drive link in chat and allow time for indexing. A filename alone does not demonstrate content access. If the connection or Markdown reading is unavailable, attach a copy of the approved note for that conversation instead. Only share text you want processed in chat.
4. Review or disconnect the app in ChatGPT Settings. To stop future rclone transfers, stop running the commands and revoke rclone access in your Google account if desired. Disconnecting does not remove previously uploaded files.

[ChatGPT connection guidance](https://help.openai.com/en/articles/11487775-connectors-in-chatgpt) · [rclone check](https://rclone.org/commands/rclone_check/)
