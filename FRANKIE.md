# Frankie 5.5 · Optional single-chat capture

[Return to the beginner guide](README.md) · [Detailed behavior and limitations](Frankie-v5.5/README.txt)

Use this when you want one conversation between full exports. Start with the official ChatGPT export and Nexus first. This experimental desktop Chrome extension reads the supported text of one saved chat as you load it. It depends on the format ChatGPT sends to your browser. That format can change. Offline tests and the first live end-to-end test passed.

## Live test results · January 1, 2027

We captured one conversation in Chrome, reopened Developer Tools, resumed the saved checkpoint and imported the restored main ZIP into a separate Obsidian vault using Nexus AI Chat Importer.

| Check | Result |
| --- | --- |
| Main transcript | 200 linked pages, 934 user messages and 959 assistant messages |
| Recovery | All 1,893 messages matched the earlier reference export in content and order |
| Alternate paths | Three of 12 flagged selections tested. A readable branch, a hidden-only path and a mixed-media prompt were handled as expected |
| Separate downloads | The TXT report matched the readable rendering of the JSON report |
| Nexus import | One note created, 1,893 messages reported, zero failed imports |
| Obsidian search | Both previously missed commentary messages, a middle exchange and the ending were found |

The message count matched. We spot-checked the imported note rather than comparing every line. The main ZIP contains text only, with 260 placeholders for omitted non-text items in this test. Nexus listed four attachments. We have not confirmed what it counted. Keep original files and full exports for media and untested branches.

## Install separately

1. If using an earlier version, finish and save its capture there. Leave that folder and extension in place until you've checked your downloads. Each installation may have separate storage.
2. On [the repository home page](https://github.com/jess-eric/The-Library), click **Code → Download ZIP**. **Extract this GitHub ZIP.** The ChatGPT export ZIP in the main tutorial stays closed. On Windows right-click and choose **Extract All**. On Mac double-click. On Linux right-click and choose **Extract Here**.
3. Open the extracted folder. Move **Frankie-v5.5** to a permanent local folder. Open it and confirm you see **manifest.json**. Keep private data outside it.
4. Review the source before installing. In Chrome type `chrome://extensions` into the address bar. Turn on **Developer mode**, choose **Load unpacked** and select the folder containing manifest.json. Look for **Frankie • The Library**. If managed-device policies prevent installation, use the normal export route.

## Try a harmless chat first

1. Create a short, saved ChatGPT conversation with a recognizable first and last line. Let the final reply finish. Copy the chat's normal address from the address bar. A public share link won't work.
2. On that tab open Chrome's **⋮ → More tools → Developer tools**. This opens a panel in the browser. Find **Frankie** among the tabs or under **»**. If missing, close and reopen Developer Tools after installing.
3. Paste the chat address into **Chat address** and click **Start capture**. Reload the chat once. Leave Developer Tools open. Wait for a page count, then scroll toward the start of the conversation. Stay on the same chat. Avoid editing, sending messages or switching branches during the main capture.
4. Look for **pages linked from end to beginning**. Check the first and last lines and review a middle exchange. Inspect the commentary and exclusion counts. If they don't match the screen, keep this test separate and retain the original export.
5. Click **Save main ZIP** when enabled. Check Downloads. Leave this new ZIP closed for Nexus. It contains a reconstructed text transcript for the loaded path. Files and alternate branches are separate concerns.
6. Optional branch check after saving the main ZIP: if a message offers **Versions**, open it and return to the current version. Check **Review alternate paths**. Save **paths TXT** for reading and **paths JSON** for the ordered references. Keep both beside the ZIP, outside the vault. Do not import them as ChatGPT exports. An empty sequence can represent hidden records, media or unsupported content. No flag or a cached response can leave versions undiscovered.
7. Wait for **Saved locally**, then click **Pause**. A checkpoint is one local, unencrypted recovery slot. To resume, reopen the same unchanged chat and panel, paste the address and choose **Resume saved**. If needed, reload and scroll again. Verify the files before using **Delete checkpoint**. Deletion is permanent. Never share raw network data.

## Verify the result in isolation

Create a second vault named **Library Test** following [steps 2 and 3](README.md#2-make-a-vault). Enable Nexus in that vault too. Choose the Frankie main ZIP and import the test conversation. Compare the beginning, middle, ending and speaker order with Chrome. Check the report. If the import fails, use an official export and leave the working vault unchanged.

If the test passes, repeat with the chat you want, still in Library Test. Back up your main vault before importing a verified ZIP there. If the chat already exists, check its conversation ID, use a normal update with rebuilding off and confirm the new lines appear once. Keep different branch versions separate. An official export remains your fallback.

**Stuck?** If the count stays at zero, check the tab and address, then reload once with capture active. If a page conflicts, keep your saved files and avoid deleting the checkpoint. If reporting an issue, share the extension version and a redacted status message. Leave out conversation titles, identifiers, screenshots of private text and downloads.
