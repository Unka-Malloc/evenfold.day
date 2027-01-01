# EvenFold Privacy Notice

**Effective Date:** January 1, 2027 · **Last Updated:** January 1, 2027 · **Version:** 1.3

EvenFold (晨昏报) is an independent personal newspaper application. It has no account and no server of its own, and carries no advertising, analytics or telemetry. To write your paper it sends material from the sources you turn on to the AI model provider you choose. Section 1 says what that is, because it matters most.

## 1. What is sent to your AI model provider

EvenFold has no model of its own. You choose a provider, such as DeepSeek, OpenAI, Anthropic or another compatible service, and give EvenFold your own API key for it. Requests go straight from your device to that provider.

- **To write an edition:** the complete text of the messages, calendar entries, reminders, notes and other records from the sources you turned on, with their senders, recipients and dates; what earlier editions said about matters still open; and a short summary of the feedback you gave. On a Mac, editions are also written by themselves at 06:00 and 18:00 while EvenFold is open. After you have read an edition through, it may be continued with the messages it left out.
- **To translate, to answer a question about a story or to review a pull request:** the edition, the story with its originals, or the code changes.
- **To file what you put into EvenFold:** its text or picture, once, for a title, a summary and a subject.
- **When a search finds nothing and you press "Let the model look":** your words, and the titles, summaries, subjects and dates of what you kept and read. Originals are not sent.

Before the first request EvenFold names the provider and its address and asks for your consent, and it asks again when you change the provider. The provider handles what it receives under your own account with it and under its own terms and privacy policy, which decide how long it is kept and whether it is used for training. Please read them before you connect a mailbox. Your API key is kept in the system Keychain and is sent only to that provider.

If you connect a model that runs on your own computer, these requests stay on that computer.

## 2. What stays on your device

Your editions, source quotations, annotations, the things you put into EvenFold, reading preferences and followed matters are stored on your device. We cannot see them. Every edition is kept until you clear the library or delete all data. Searching happens on your device, and so does learning from what you read and keep.

If you choose iCloud Drive in Settings, the current edition, annotations and the things you put in are stored in your own private iCloud container, which Apple synchronizes between your devices. Earlier editions, credentials, source permissions and followed matters stay on the device.

## 3. Sources you connect

Every source is off until you turn it on.

- **Apple Mail, local folders, Downloads, Desktop and Documents, Safari Reading List, Calendar and Reminders (macOS):** read on your device under the permissions you grant. Removing a folder never deletes your files.
- **Obsidian (macOS):** recently changed notes from the vaults you turn on.
- **Agent records (macOS):** recent prompts and final answers of AI coding agents on your Mac.
- **GitHub, Gmail and Microsoft mail:** connected directly with the service. Access tokens stay in the system Keychain. Mail is only read. EvenFold comments, marks a pull request ready or merges it only when you tell it to.
- **Feeds, calendar subscriptions, weather, exchange rates, market quotes and the public list of free models:** fetched from their public addresses. Such a service sees your network address and what is asked for, for example a city or a stock symbol, and nothing about you or your papers.

What these sources bring is used to write your paper and is then sent to your model provider as Section 1 describes.

## 4. Pictures and links

Pictures in stories, and the pages behind links you put in, are fetched from their own sites over HTTPS without cookies.

## 5. Deleting your data

You can turn off any source, withdraw permissions in System Settings, remove API keys, or erase all local data and credentials under Settings, Storage. What a model provider has already received is deleted by asking that provider.

## 6. Contact

Questions about privacy: **support@evenfold.day** · https://evenfold.day/support/
