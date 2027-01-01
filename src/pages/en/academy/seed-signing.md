---
layout: ../../../layouts/Guide.astro
lang: en
title: "Offline Seed-Signing: cold storage on a spare Android phone | Bitcoin 21"
h1: "Offline Seed-Signing: cold storage on a spare Android phone."
lead: "The Cypher Box guide to turning a spare Android phone into a signing device that never goes online: a seed from your own dice, and no secret left on the phone."
authors: ["the Cypher Box team"]
written: "December 28, 2026"
updated: "Updated December 31, 2026"
description: "Turn a spare Android phone into a signing device that never goes online: a seed from your own dice, no secret left on the phone, and an independent check in EntropyLab."
altHref: /academy/seed-signing/
image: /og/seed-signing-cover-en.jpg
imageAlt: "Offline Seed-Signing: cold storage on a spare Android phone"
---

<figure class="guide-video">
<video controls preload="none" playsinline poster="/guides/seed-signing/en/video-poster.webp" width="1920" height="1080" aria-label="Offline Seed-Signing video tutorial">
<source src="https://cypherbox.io/media/seed-signing-tutorial-en.mp4" type="video/mp4" />
</video>
<figcaption>A 6-minute video walkthrough, in English.</figcaption>
</figure>

A hardware wallet asks you to trust what you can't see inside it. If its random number generator is weak, someone could guess your seed (your recovery words). If someone tampers with it before it reaches you, a hidden radio can send your words out while the wallet still looks genuine.

Offline Seed-Signing mode in Cypher Box is another way to do cold storage: a spare Android phone that stays offline for good signs for a watch-only wallet on your everyday phone, and you can check its work at every stage. This guide takes you from a factory-reset phone to your first signed payment, naming every button you tap, in the same order as the video. Cypher Box is free and open source.

This guide comes from the Cypher Box team, and you can also find it on [cypherbox.io](https://cypherbox.io/offline-seed-signing-guide/).

<figure class="shot">
<a href="/guides/seed-signing/en/how-it-works.webp"><img src="/guides/seed-signing/en/how-it-works.webp" width="1760" height="1220" loading="lazy" alt="How Offline Seed-Signing works: the online phone shows the payment to sign as a QR code, the offline signing phone scans it and your SeedQR, and the online phone scans the signed payment back" /></a>
</figure>

## How it works

You use two phones. The offline phone is the signing phone: it makes your seed, shows you what a payment does, and signs it, and it never goes online. The online phone holds a watch-only cold vault: it sees your balance and prepares payments, but it can't spend. The two phones only talk through QR codes. The online phone shows the payment to sign, the signing phone scans it, and then the online phone scans the signed payment back and sends it.

The signing phone never saves your seed. The seed stays on paper, as 12 words and as a SeedQR code, and you scan the SeedQR each time you sign, so the seed is in the phone's memory only while it signs. A thief who steals the signing phone finds no seed and no private key on it, so there is nothing to spend with. Still, if your signing phone is ever lost or stolen, it is best to move your coins to a new seed.

It works with a single key, or as one key of a multisig wallet in Sparrow or Nunchuk.

## Why a spare phone instead of a hardware wallet

A hardware wallet is a closed box. You can't easily see how it makes your seed, and you can't tell whether someone opened it on its way to you. Offline Seed-Signing takes both questions away: your seed comes from dice you roll yourself, the signing phone keeps no secret, and a separate open-source tool can redo its work and check it.

### A spare phone makes you harder to find

Buying a hardware wallet leaves a trail that says you hold bitcoin. Your name, home address, email and phone number all go into a shop's customer list, a card payment and a courier's records, and then a box with the maker's name on it arrives at your door. A list of hardware wallet buyers is a list of people who hold bitcoin, with their home addresses. If that list leaks, or someone inside sells it, everyone on it becomes a target for phishing messages, fake replacement wallets and worse.

A spare Android phone says nothing about bitcoin. Billions of people use one, many have an old one in a drawer, and you can buy a used one with cash in any phone shop. No shop, courier or database learns that you are going to store bitcoin with it.

It is also much harder to tamper with in advance. Someone who wants to plant a hidden radio in a hardware wallet knows exactly which model to buy, open and resell, and which parcels to watch. Nobody knows which of thousands of phone models, from which shop, will become your signing phone. And the factory reset and the maker's own updates replace the software that runs on it.

At home or when you travel, the phone looks like a phone, while a hardware wallet looks like what it is. Even someone who knows what your signing phone is finds no seed on it.

Two things stay visible: your coins on the blockchain, and your online phone. That is why this guide connects the online phone to your own node before it loads anything, so no public server learns your addresses and balance. Your paper backup is now the thing to hide, so keep it as carefully as you would keep the coins themselves.

## What you need

- A spare Android phone with a working camera. It stays offline for good, so pick a phone you won't need again.
- Your everyday phone with the latest Cypher Box from Google Play or the App Store. This is the online phone.
- A real six-sided die, a pen and paper.
- The printable [backup sheet](https://cypherbox.io/downloads/cypher-box-seedqr-sheet-en.pdf) (one A4 page with 2 cards for the SeedQR and 2 cards for your 12 words).

  <figure class="shot">
  <a href="/guides/seed-signing/en/backup-paper.webp"><img src="/guides/seed-signing/en/backup-paper.webp" width="1760" height="1334" loading="lazy" alt="The backup sheet: print it empty, cut along the dashed lines, and colour in the squares you see filled in the app" /></a>
  </figure>

- If you want a metal plate, choose one with a grid of 25 by 25 squares, such as [ColdQR 25x25](https://www.gobrrr.me/product/coldqr-titanium-backup/) or [SteelQR C24](https://novasapien.com/product/steelqr/). Check the size before you buy: plates made for 12 words are usually 21 by 21, and they don't fit this code.

  <figure class="shot">
  <a href="/guides/seed-signing/en/backup-metal.webp"><img src="/guides/seed-signing/en/backup-metal.webp" width="1760" height="1334" loading="lazy" alt="Two metal plates: one with 25 by 25 squares fits the SeedQR, one with 21 by 21 squares does not" /></a>
  </figure>

- A copy of EntropyLab, the free checking tool. Step 5 explains where to get it.
- Ideally, your own Bitcoin node with an Electrum server, so your balance stays private. You connect it in step 6.
- About an hour. Copying the SeedQR by hand takes about 20 minutes of that.

## Step 1: Prepare the offline phone

Factory-reset the spare phone. Connect it to the internet one last time to install every system update and Cypher Box, either from Google Play or as an APK file from the releases page on GitHub. How to check either one is explained near the end of this guide, under "Check that your app is the real one". Save your copy of EntropyLab on the phone as well (step 5). Then turn on Airplane Mode, make sure Wi-Fi and Bluetooth are off too, and leave them that way for good.

Now open Cypher Box, tap **Add wallet**, scroll down and tap **Offline Seed-Signing**, the green option at the bottom. Read the screen, type <strong class="nowrap">SEED-SIGNING</strong> and tap **Turn on for good**. The app only allows this on a fresh install with the phone offline. There is no way back: from now on, this app is a signing phone and nothing else. If you ever want to use Cypher Box as a normal wallet on that phone again, you have to delete it and install it fresh.

<figure class="shot">
<a href="/guides/seed-signing/en/1-turn-on.webp"><img src="/guides/seed-signing/en/1-turn-on.webp" width="1760" height="1334" loading="lazy" alt="Turning on Offline Seed-Signing: tap Add wallet, then Offline Seed-Signing, then type SEED-SIGNING and tap Turn on for good" /></a>
</figure>

### For experienced users: no internet and no radios at all

You can keep the phone off the internet from the very first minute. Install system updates from a computer over a USB cable, with the phone maker's computer tool or from the phone's recovery mode: the phone checks the maker's signature before it installs anything, so the cable can't change the update. Bring Cypher Box (the APK file from GitHub) and EntropyLab over on an SD card or a USB stick, and check each file before you install or open it. Many phones, Pixels included, have no SD card slot, and a USB-C stick does the same job. Don't use Bluetooth or Wi-Fi to move the files: those are radios you decided to keep off for good.

You can also take the radio parts out. Remove the SIM card, unplug the antennas and the NFC coil, and, if you can do fine soldering, remove the Wi-Fi, Bluetooth and mobile network chips. Keep the camera and the screen, because the signing phone needs them. All of this is optional, it can break the phone, and a damaged battery can catch fire.

## Step 2: Make your seed from dice

On the signing phone's home screen, tap **Create a Seed**, then **Add your own dice rolls**. Roll a real die, tap the face that lands, and write every roll on paper as you go. The screen counts your rolls.

From 50 rolls of a six-sided die, your rolls alone make the seed. The app takes the SHA-256 of the numbers you rolled, the same method SeedSigner and COLDCARD use, so any tool that follows this method gives the same words from the same rolls. The app never uses the phone's random number generator, so a weakness in it can't weaken your seed. The app recommends 77 rolls or more, which leaves a margin for a die that isn't perfectly even. With fewer than 50 rolls, or rolls that follow a pattern, the app mixes them with the phone's own randomness and tells you so. The seed is still fine then, but your rolls alone can no longer prove where it came from.

When you are done, tap **Continue**. Back on the Create a Seed screen, the app confirms that your rolls alone make the seed.

<figure class="shot">
<a href="/guides/seed-signing/en/2-dice.webp"><img src="/guides/seed-signing/en/2-dice.webp" width="1760" height="1334" loading="lazy" alt="Making a seed from dice: tap Create a Seed, then Add your own dice rolls, then tap the face of every roll and tap Continue" /></a>
</figure>

## Step 3: Add a passphrase, if you want one

A passphrase is an extra phrase that turns your words into a different wallet. With a passphrase, the SeedQR alone is not enough to spend: you type the passphrase each time you sign. Make it long but easy to remember, like five random words, write it on paper, and keep it away from the SeedQR. If you lose it, the coins are gone. The signing phone does not keep it either.

To add one, turn on **Add a passphrase (optional)** on the Create a Seed screen, type it twice and tap **Generate Seed**. If you don't want a passphrase, just tap **Generate Seed**.

<figure class="shot">
<a href="/guides/seed-signing/en/3-passphrase.webp"><img src="/guides/seed-signing/en/3-passphrase.webp" width="1760" height="1334" loading="lazy" alt="Adding a passphrase: turn on Add a passphrase (optional), type it twice, tap Generate Seed, then View" /></a>
</figure>

## Step 4: Back it up, then check your copy

The phone shows your words only this once. Tap **View** when no one can see your screen, and write the words on paper, in order. Then open the **SeedQR** tab and copy each filled square onto a SeedQR card or a metal plate. The app lets you zoom into each quarter of the code, and copying takes about 20 minutes. Never photograph the words or the SeedQR, and never type them into anything that is online.

Tap **I've backed it up**, then **Scan my SeedQR copy**, and scan the copy you just made. The phone only shows the seed's public key once your copy checks out, so no coins can go to a seed whose backup has a mistake. When you leave this screen, the phone forgets the seed: from now on it exists only in your backup. The backup screen also has a **Cross-check** tab with your rolls and the EntropyLab settings for the next step.

<figure class="shot">
<a href="/guides/seed-signing/en/4-backup.webp"><img src="/guides/seed-signing/en/4-backup.webp" width="1760" height="1334" loading="lazy" alt="Backing up: copy the SeedQR and tap I've backed it up, scan your copy, and the phone shows the public key" /></a>
</figure>

## Step 5: Check the seed in EntropyLab

Now check the phone's work. [EntropyLab](https://entropylab.online) is a free, open-source Bitcoin key calculator: a single web page that works on a device cut off from the internet. Its Bitcoin code is written in Rust and runs as WebAssembly, while Cypher Box is a JavaScript app, so the two share no code. That makes it a true second opinion: from the same dice rolls it must give the same seed and the same addresses, and later you can use it to inspect the transactions you sign. Any bug or hidden trick in the signing phone would show.

Download the file `entropylab.html` from its official site, [entropylab.online](https://entropylab.online), or from its [releases page on GitHub](https://github.com/OogaBoogaX/entropylab/releases), and compare the file's fingerprint (SHA-256) with the one published there. EntropyLab's own guide, [Verify your download](https://github.com/OogaBoogaX/entropylab/blob/rock/docs/Verify_Your_Download.md), shows how to do this on Windows, Linux and Mac. The simplest way is to download the file and check it on a computer, then copy it to the signing phone with a USB cable.

On the signing phone, open `entropylab.html` from the Files app in the browser. In **Keys**, choose **Dice rolls** and 12 words, and under Dice roll options pick **Base 10 \[1-6\] / Hashed rolls**. Type the same rolls from your paper, and the same words appear. Add your passphrase if you use one and tap **Derive Key**: the master fingerprint and the first addresses match the ones the signing phone showed with the public key.

<figure class="shot">
<a href="/guides/seed-signing/en/5-entropylab-check.webp"><img src="/guides/seed-signing/en/5-entropylab-check.webp" width="1760" height="1334" loading="lazy" alt="Checking the seed in EntropyLab: choose Dice rolls, then Base 10 1-6 / Hashed rolls, and the same words and the same fingerprint appear from the same rolls" /></a>
</figure>

Then wipe everything from EntropyLab. Tap the red power button at the top right, confirm with **End Session**, and close the tab. End Session wipes every key, seed and field on the page, and empties the clipboard if the page copied something to it. A phone's browser won't close a tab you opened yourself, so the page says Session ended and asks you to close it: closing the tab, or quitting the browser, is what erases the copies the browser keeps for itself.

Finally, destroy the paper with your rolls, or keep it as safely as your seed, because anyone who has the rolls can rebuild the seed.

<figure class="shot">
<a href="/guides/seed-signing/en/6-entropylab-wipe.webp"><img src="/guides/seed-signing/en/6-entropylab-wipe.webp" width="1760" height="1334" loading="lazy" alt="Wiping EntropyLab: tap the red power button, then End Session, then close the tab" /></a>
</figure>

## Step 6: Connect the online phone, and your node first

Your online phone only needs the signing phone's public key. In Cypher Box on the online phone, switch the home screen to **Cold Storage**, tap **Unlock Cold Vault**, then **Explore Cold Storage** and **Connect Device**.

Before you scan anything, connect your own Bitcoin node. Without one, a public server sees every address, payment and balance in this vault as soon as the key is loaded, and adding a node later can't undo what it saw. Tap the yellow box **Privacy-security measure - connect node (optional)**, type your node's address and port under Electrum Server (the port is usually 50001), and tap **Save**. Back on the screen for connecting the signing device, the box turns blue and says the node is connected. No node yet? You can choose **Ignore**, but you lose that privacy.

Then tap **Scan** and scan the public key shown on the signing phone. If you have left that screen, tap **Show a Seed's Public Key** on the signing phone and scan your SeedQR to show it again. You now have a watch-only vault: check that its first address matches the first address the signing phone showed.

<figure class="shot">
<a href="/guides/seed-signing/en/7-connect-node.webp"><img src="/guides/seed-signing/en/7-connect-node.webp" width="1760" height="1308" loading="lazy" alt="Connecting your node on the online phone: tap the yellow connect node box, type your node's address and port and tap Save, then scan the signing phone's key" /></a>
</figure>

### Check every receive address on the signing phone

The online phone shows your next receive address on its **Vault** tab, with a warning not to use it before you check it on your signing device. To check it, tap **Receive - Check Address** on the signing phone, then **Scan Address**, and scan it. The first time, the signing phone asks for your passphrase, if you use one, and then **Scan SeedQR**. If you don't use a passphrase, it remembers the public key after that, so later checks don't need the SeedQR. If it says "Receive address #0 of this seed" (or another number), the address is yours. Start with a small amount.

<figure class="shot">
<a href="/guides/seed-signing/en/8-check-address.webp"><img src="/guides/seed-signing/en/8-check-address.webp" width="1760" height="1334" loading="lazy" alt="Checking a receive address on the signing phone: Scan Address, then the passphrase and Scan SeedQR, and the signing phone says Receive address #0 of this seed" /></a>
</figure>

## Step 7: Spend

On the online phone, open the cold vault and go to **Capsules**. Tick the capsules (coins) you want to spend in the Select column, tap **Send**, paste the address you are paying, check the amount and the network fee, and tap **Next**. The phone shows the payment as a moving QR code.

On the signing phone, tap **Sign a Transaction (PSBT)**, then **Scan QR**, and scan that code. If you use a passphrase, type it first, then tap **Scan SeedQR** and scan your SeedQR: the signing phone reads the passphrase at the moment it scans the code.

<figure class="shot">
<a href="/guides/seed-signing/en/9-sign.webp"><img src="/guides/seed-signing/en/9-sign.webp" width="1760" height="1334" loading="lazy" alt="Signing on the offline phone: tap Sign a Transaction (PSBT), then Scan QR, then type your passphrase and tap Scan SeedQR" /></a>
</figure>

Now read what you are about to sign: who gets paid, the change coming back to your wallet, and the network fee. If all three are right, tap **Sign**. The signing phone shows the signed payment as a QR code, and it has already forgotten your seed.

Back on the online phone, tap **Next**, then **Scan**, and scan the signed code. Cypher Box checks that it matches the payment it prepared and shows you the details again. If they match what you approved, **Slide to Send**.

<figure class="shot">
<a href="/guides/seed-signing/en/10-send.webp"><img src="/guides/seed-signing/en/10-send.webp" width="1760" height="1378" loading="lazy" alt="Reading, signing and sending: check who gets paid, the change and the fee and tap Sign, scan the signed QR code with the online phone, then Slide to Send" /></a>
</figure>

### Sending a large amount? Check the signature first

Before you scan the signed payment with the online phone, you can inspect it in EntropyLab on the signing phone. Tap **Copy** on the Signed screen of the signing phone, open EntropyLab, go to **Txns** and open the **Nonce Inspector**, paste the signed transaction, add your words and passphrase, and tap **Inspect Nonces**. Check that the output coming back to you is marked as change, and that every signature says Matches RFC 6979 (plain deterministic nonce). A signature made in this standard way can't carry hidden data about your seed. Then end the EntropyLab session the same way as before.

## Multisig: one key of several

The signing phone can also be one key of a Native SegWit multisig wallet with 2 to 15 keys. We tested it with [Sparrow](https://sparrowwallet.com) and [Nunchuk](https://nunchuk.io) as the wallet coordinator. To give your multisig app the signing phone's key, tap **Show a Seed's Public Key** on the signing phone, scan your SeedQR, and add the multisig key it shows to your app.

Once your multisig app has made the wallet, export it for a signing device, as a wallet file, a BSMS file or an output descriptor. On the signing phone, open **Multisig Wallets**, add the wallet by scanning its QR code or opening the file, compare each key's fingerprint with the device or app that holds that key, compare the first address with your multisig app, and then tap **Confirm with your SeedQR**. From then on, the signing phone signs that wallet's transactions the same way, shows you what each one does first, and refuses multisig transactions from wallets it does not have.

## Can I use an iPhone as the signing phone?

Yes. Offline Seed-Signing is in the iPhone app too, and an iPhone is a secure phone: it checks its own system software every time it starts, runs every app in a tightly sealed space, and gets security updates for years.

The trade-off is that you can't check the app itself. Apple encrypts App Store apps for your account and signs them again, so nobody can compare the Cypher Box app on an iPhone with one built from our published code. You have to trust that the app Apple delivers was built from that code. On Android you don't need that trust, as the next section shows.

A few practical differences follow. An iPhone has to be activated online, and Cypher Box only comes from the App Store or TestFlight, so you can't keep an iPhone off the internet from the start, and you can't take its radio parts out. Turn Wi-Fi and Bluetooth off in Settings, because the Control Center buttons only disconnect them and don't turn them off. The app hides your seed from the app switcher, but it can't block screenshots, so never take one. EntropyLab runs on an iPhone as a web app on the Home Screen: open entropylab.online in Safari while the phone is still online and add it to the Home Screen, as EntropyLab's own instructions explain. Offline Seed-Signing is in the App Store version, so use that version for the signing phone.

## Check that your app is the real one (Android)

On Android you can check the Cypher Box app yourself, at two levels: that it really comes from us, and that it was built from our published code.

### The signature: is it really from Cypher Box?

Every Android app is signed, and Android refuses any update that isn't signed with the same key as the app you installed. So once your first install is the real one, nothing else can replace it. Which signature you should see depends on where you installed it from.

- From Google Play, the app carries the signing key that Google Play holds for Cypher Box. Its fingerprint (SHA-256) is `25:5C:92:A4:55:9E:96:28:D2:97:F5:BE:EA:8B:F8:A8:7E:EF:BE:77:B5:9E:69:18:5B:DE:76:16:B6:4F:36:BA`
- The APK file on the [releases page on GitHub](https://github.com/CypherBoxLLC/Cypher-Box/releases), for people who don't use Google Play, is signed with our upload key. Its fingerprint (SHA-256) is `F0:85:82:11:0E:05:7A:F7:CA:A1:80:5A:2F:47:0D:73:12:F3:AF:6D:62:3A:A2:6A:AD:28:6C:2E:23:CE:3F:46`. Each release also lists the SHA-256 fingerprint of the APK file itself.

Because the two signatures differ, you can't install one over the other: to switch, you delete the app first. To check the APK file before you install it, download it on a computer that has Android's build tools and run these two commands on it (on Linux, `sha256sum cypherbox.apk` replaces the first):

1. `certutil -hashfile cypherbox.apk SHA256`
2. `apksigner verify --print-certs cypherbox.apk`

The first must print the APK's SHA-256 fingerprint from the release notes, and the second must show the upload key's fingerprint above (apksigner prints it in lower case and without the colons). To check a Google Play install, copy the app off the phone with the adb tool and run the same apksigner check. The full commands are in our [SECURITY.md](https://github.com/CypherBoxLLC/Cypher-Box/blob/main/SECURITY.md#verifying-a-published-android-release) file.

### The build: is it made from the published code?

Cypher Box releases for Android are reproducible: anyone can rebuild any release from the published source code and get the same bytes as our reference build. For every release, our build system builds it twice, on two different machines, in a build container with fixed versions, and fails if the two builds differ by a single byte. Each release on GitHub lists the source commit, a signed git tag that GitHub marks as Verified, and the SHA-256 fingerprint of that reference build, so you can check out the tag and run `make repro-verify` (it needs Docker) to rebuild it yourself.

The app you install differs from that reference build in only two places, where two settings go in at build time: the key for our notification relay service and the ID for Google Drive sign-in. The release notes list exactly which files those two settings land in, and the build system checks that nothing else differs.

## The rules, and what if the signing phone is lost

Keep the signing phone offline for good. If it ever connects to the internet, treat its seed like a hot wallet and plan to move your coins to a new seed. The app tells you the same. Keep two backups of the words and the SeedQR, in two places, with the passphrase kept away from them. Update both phones on purpose: the online phone from its app store, and the signing phone only the offline way, with a system update from a computer over a USB cable or an APK file you checked on an SD card or USB stick. Never put it back online.

If the signing phone is lost or stolen, there is no seed and no private key on it to spend with. What it keeps is public information: the public keys it has shown, unless you asked it to forget them, and the multisig wallet files you registered on it. So whoever has it could see your addresses and balance. Treat a lost signing phone as a warning anyway, and move your coins to a new seed.

## Links

- Cypher Box on [Google Play](https://play.google.com/store/apps/details?id=io.cypherbox.btc), and the [releases page on GitHub](https://github.com/CypherBoxLLC/Cypher-Box/releases) with the APK file, the fingerprints and the signed tags
- The [source code](https://github.com/CypherBoxLLC/Cypher-Box) of Cypher Box
- Cypher Box for iPhone: the [App Store](https://apps.apple.com/app/cypher-box/id6752903978), and the [TestFlight beta](https://testflight.apple.com/join/m1Ry1CJa) for early releases
- EntropyLab: [entropylab.online](https://entropylab.online), its [source code](https://github.com/OogaBoogaX/entropylab) and [releases](https://github.com/OogaBoogaX/entropylab/releases), and the guide [Verify your download](https://github.com/OogaBoogaX/entropylab/blob/rock/docs/Verify_Your_Download.md)
- Multisig coordinators: [Sparrow](https://sparrowwallet.com) and [Nunchuk](https://nunchuk.io)

Have a question? Find us on [Telegram](https://t.me/cypher_box) or [X](https://x.com/Cypher_Box).
