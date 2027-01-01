# The Library

**You downloaded your ChatGPT data. Now what?**

A free, practical guide to preserving, organizing, searching, and updating your conversation history using tools you control.

Built by Jess & Eric Hale.

Tested on Frankenstein, an eleven-year-old resurrected laptop affectionately known as Frankie.

No paywall. No subscription to our software. No gatekeeping.

## Start here

Imagine remembering a line from a conversation but having no idea what you called the chat. By the end of the first four sections, you can type that line into a search box, open the conversation and read what came before and after it.

**You can follow this page in your browser.** You do not need a GitHub account, coding experience, a subscription to Obsidian Sync or the green Code button. Use a computer for this walkthrough.

| What you want to do | Start here |
| --- | --- |
| Get a copy of your conversations | [1. Download your data](#1-download-your-data) |
| I already have my ZIP | [2. Make a vault](#2-make-a-vault) |
| I have a vault but no conversations | [3. Install Nexus and import one chat](#3-install-nexus-and-import-one-chat) |
| Find a message and bring in the rest | [4. Check and search](#4-check-and-search) |
| Back up or add newer conversations | [5. Keep your library current](#5-keep-your-library-current) |
| Put selected notes in Google Drive or let ChatGPT look one up | [Optional Drive bridge](DRIVE.md) |
| Capture one recent chat between exports | [Optional Frankie 5.5 guide](FRANKIE.md) |

Obsidian is the reading and search app. A **vault** is simply a folder it opens. **Nexus AI Chat Importer** is a community add-on that turns the chats inside your export into readable text files ending in `.md` (Markdown). You install Nexus inside Obsidian. Frankie the laptop was our test machine. The optional extension named after it comes much later.

## 1. Download your data

1. Sign in to [ChatGPT](https://chatgpt.com/) in a browser. Check that you can see the chats you want under this account.
2. Open your profile menu. Choose **Settings → Data controls → Export data → Export**. Choose **Confirm export**.
3. Wait for the email or text message. Delivery can take up to seven days. Check spam. Follow the download link within 24 hours of receiving it. If it expires, request a fresh export. If the option is missing, check account eligibility and the Privacy Portal route in [OpenAI's export guide](https://help.openai.com/en/articles/7260999-how-do-i-export-my-chatgpt-history-and-data).
4. Open **Downloads** in File Explorer (Windows), Finder (Mac) or Files (Linux). A ZIP is a package containing many files. **Leave the ChatGPT ZIP closed.** If your browser opened it automatically, look for the original ZIP in Downloads or Trash. If necessary, disable automatic opening and download it again.
5. Make a folder called **Chat Exports** in a private location. Inside it make a folder named for today's date. Copy the ZIP there. Keep another copy on a private backup drive if possible. Leave the original untouched.

**Privacy check:** This archive may contain everything you discussed, including information about other people. Keep it out of GitHub, shared folders and online conversion sites. Check whether Desktop or Documents already syncs to a cloud account. Choose a local folder outside those services if you want the archive to stay on this computer.

## 2. Make a vault

1. Go to [Obsidian's download page](https://obsidian.md/download). Choose your computer's operating system.
   - **Windows:** Open the downloaded installer, follow its prompts and launch Obsidian from Start.
   - **Mac:** Open the downloaded disk image, drag Obsidian into Applications and open it there.
   - **Linux Mint:** Open Software Manager, search for Obsidian and check the app details before installing. If unavailable, use the [official Linux installation instructions](https://help.obsidian.md/install) for your package.
2. On the welcome screen, choose **Create** beside **Create new vault**. If you already see notes, click the vault name at bottom left, open **Manage vaults** or **Open another vault**, then choose **Create**.
3. Type **The Library** as the vault name. For **Location**, browse to a private parent folder such as your home folder. Obsidian creates the folder named The Library for you. Keep it separate from Chat Exports and other vaults.
4. Choose **Create**. Write down the location. If you see an empty workspace with The Library as the vault name, you're there. You can decline optional account or Sync setup.

## 3. Install Nexus and import one chat

1. Click the gear at bottom left in Obsidian. Open **Community plugins**. Community plugins are third-party software with access to your notes. Review the [Nexus listing and author](https://community.obsidian.md/plugins/nexus-ai-chat-importer) before enabling them.
2. Choose **Turn on community plugins** if prompted (some versions call this turning off Restricted mode). Choose **Browse**. Search for **Nexus AI Chat Importer** by Superkikim. Click its listing, **Install**, then **Enable**. Close the listing and check that its switch is on under installed plugins.
3. Keep the default folder settings for this walkthrough. Close Settings. Press **Ctrl+P** on Windows or Linux, or **Command+P** on Mac. This opens Obsidian's command search. If you see a print dialog, click inside Obsidian first.
4. Type **Import AI conversations** and select the Nexus command. Choose the **ChatGPT export ZIP** from step 1. Nexus identifies ChatGPT automatically. If you downloaded a recognized Privacy Portal package, try its outer ZIP first.
5. Choose **Select Specific → Continue**. Search for a familiar conversation by title. Tick the box beside **one** chat you can still check against the original. Confirm the import using the button at the bottom. Leave any **Rebuild** or **Reprocess** option **off**.
6. Wait for completion. Click **View Report**. Look for one created conversation and check any warnings. If nothing was selected, run the command again and tick the box. **Select All** can include matches on other pages too.

**Can't find the command?** Check the enabled switch in this vault, restart Obsidian and try again. If the archive isn't recognized, confirm it's a complete download of the ChatGPT export. A GitHub source ZIP, a single JSON file and an extracted folder are different things. Check [supported ChatGPT formats](https://github.com/Superkikim/nexus-ai-chat-importer/blob/master/docs/user/providers/chatgpt.md).

## 4. Check and search

1. Click the folder icon in the left sidebar. Expand **Nexus → Conversations → ChatGPT**, then the year and month folders. Click the note. If your names differ, use Search below or check the folder paths in Nexus settings.
2. Compare the opening exchange, a line near the middle and the last reply against the original chat. Check anything you particularly want to keep, including photos and alternate replies. A successful import alone cannot prove every item survived. Look under **Nexus → Reports** for omissions and **Nexus → Attachments** for saved files.
3. Close the note. Press **Ctrl+Shift+F** or **Command+Shift+F**. Search for a short, distinctive phrase in double quotes, for example `"ten-foot boards"`. Replace the example with words in your chat. Click the matching line. If nothing appears, try one uncommon word without quotes. Search covers the current vault.
4. Once that works, run **Import AI conversations** again with the same ZIP. Choose **Import All → Continue** for the rest, or **Select Specific** for a subset. Keep reprocessing off. Review the new report. Your first chat can appear as unchanged.
5. Close and reopen Obsidian, then find a second chat by searching for a phrase. If you see a different vault, choose **Open folder as vault** and point to the existing The Library folder.

**You now have a searchable local library.** You can stop here. To save a favorite moment, create a separate note with the pencil icon, copy the [conversation template](conversation-template.md) and type `[[` followed by the imported note's title. Select the suggestion to make a link back to the conversation.

## 5. Keep your library current

1. Close Obsidian. Copy the entire **The Library** folder to a separate, dated backup location outside the vault. Copying the folder itself includes its hidden settings folder. Open a copied note in a text editor to check it. Keep this backup and your original ZIP.
2. Request a fresh export. Save it in a new dated folder. Reopen **the same vault** and use the same Nexus import command. Select **New** and **Updated** in the selection screen, or use **Import All** with reprocessing off.
3. Nexus compares conversation IDs. Normal updates append new messages. An unchanged or older export can be skipped, including changes within the same timestamp minute. Keep personal annotations in separate notes. Rebuilding can replace the imported note body.
4. Read the report and search for a specific new sentence. If you see apparent duplicates, compare the notes' `conversation_id` properties and endings before removing anything. Different chats can share a title. Keep both copies until you've verified them.
5. If an import looks wrong, stop. Close Obsidian and open your backup copy as a separate vault to compare. Don't overwrite the only working copy. If you use the Drive bridge, wait to update it until the local notes look right.

## Where to go next

- [Google Drive bridge](DRIVE.md) — copy chosen notes privately and test retrieval.
- [Frankie](FRANKIE.md) — capture one chat between exports. Version 5.5 passed its first live Chrome-to-Obsidian test on January 1, 2027. Nexus reported 1,893 messages and zero failed imports.
- [Obsidian vaults](https://help.obsidian.md/vault) · [Search](https://help.obsidian.md/plugins/search) · [Nexus setup](https://github.com/Superkikim/nexus-ai-chat-importer/tree/master/docs/user) · [Nexus import and update behavior](https://github.com/Superkikim/nexus-ai-chat-importer/blob/master/docs/user/importing.md)

## Development hardware

Frankenstein, affectionately known as Frankie. An eleven-year-old HP Pavilion acquired for $0, resurrected using an old phone to install Linux.

Frankie deserves a raise.
