---
layout: ../../../layouts/Guide.astro
lang: en
title: "Bitcoin calculator: how to use an independent tool to check what your wallet shows you | Bitcoin 21"
h1: "Bitcoin calculator: how to use an independent tool to check what your wallet shows you"
lead: "A guide to EntropyLab, a free Bitcoin calculator in a single web page, and to Ian Coleman's tool, an older one that does the same check: what they do, how to use them safely, and what they can prove."
authors: ["Bamskki", "Mr.Hodl"]
credit: "Typed by Bamskki, inspired by Mr.Hodl's articles, reviewed by Claude Opus 5.5"
written: "December 31, 2026"
updated: "Written for EntropyLab v1.1.134"
description: "What an offline HTML Bitcoin calculator is, how to check dice rolls, seed words, fingerprints and addresses with EntropyLab, or with Ian Coleman's tool."
altHref: /academy/html-calculator/
image: /og/calculator-guide-en.jpg
imageAlt: "A calculator with the EntropyLab logo and dice for keys, a tree of keys growing from the words to the master fingerprint and the addresses, and two dice beside it"
---

## What an HTML calculator is

An HTML calculator is a single file you download, check and open in a web browser. It needs no server, no install and no account. You give it an input, such as dice rolls or seed words, and it does the Bitcoin math: the same input gives the same answer every time, on any device.

That is why it is useful: you can check a wallet's work instead of trusting it. First copy the file to a device that is offline and stays offline, such as a spare phone you keep only for this. On that device you can type in what you already have, such as your seed words, your passphrase, the dice rolls you made your seed from, or a multisig wallet's backup, and compare what comes out with what your wallet shows: the words, the fingerprint and the first addresses. If they match, your backup really is the key to that wallet. When you finish, press the red power button at the top and choose **End Session**: it wipes every word and key from the page and closes it. Then close the browser too, and keep the device offline for good, because the device itself may have kept a copy without telling you. On any other device, practise only with the examples in this guide.

This guide covers two free calculators. You only need one:
- **[EntropyLab](https://github.com/OogaBoogaX/entropylab)** is the main one. It is new, it shows almost everything about a key (words, fingerprint, public keys, addresses, watch-only exports), it reads multisig wallets, and it has no button that makes up randomness for you. It is under heavy development: AI tools write all of its code, and five AI models review every change, and an AI red team tries to break it, before it goes in. At least three of its four maintainers sign each release.
- **[Ian Coleman's BIP39 tool](https://github.com/iancoleman/bip39)** is the classic one, around for about a decade. People wrote and checked it by hand, mostly before AI coding tools were common: its last change was in August 2023. It shows less, but it checks words and addresses just as well.

|  | EntropyLab | Ian Coleman's tool |
|---|---|---|
| Written in | Rust, with the math library Bitcoin Core uses | JavaScript |
| Address types | Legacy to Taproot | Legacy to native SegWit, no Taproot |
| Master fingerprint | Yes | No |
| Watch-only exports | xpub, zpub and the full descriptor | The account public key only |
| Makes up randomness for you | Never | It has a randomness generation button; don't use it |
| Latest release | [v1.1.134](https://github.com/OogaBoogaX/entropylab/releases/tag/v1.1.134), December 30, 2026 | [0.5.6](https://github.com/iancoleman/bip39/releases/tag/0.5.6), August 2023 |

Either one is a second opinion on your wallet. Neither shares code with your wallet, so a mistake in your wallet is very unlikely to show up as the same mistake in the calculator. EntropyLab shows more, and Ian Coleman's tool has been in use for longer. Pick the one you prefer.

## What you can check with it

A calculator is not a wallet. It keeps nothing, and neither tool signs transactions. Your coins stay on the network, and their keys are in your hot wallet app, in your cold signing device's memory, or in your backup. What a calculator gives you is a way to check the device's or the app's work:
- **Your dice rolls derived the right words.** On your offline device, type the rolls you gave your signing device and see if the calculator gives the same words.
- **Your backup is the right one.** On your offline device, type the words from your backup and compare the master fingerprint and the first two addresses with what your wallet shows. If they match, your wallet makes its addresses from these words, so your backup can bring your coins back. Do it once when you set up the wallet, and again after any restore. You don't need the calculator each time you receive: on a hardware wallet, check the address on the device's own screen.
- **What a passphrase changes.** The same words with a different passphrase give a different wallet, with a different fingerprint.
- **What your watch-only wallet needs.** The calculator shows the public key (xpub or zpub) and the full wallet descriptor that a watch-only app needs to see your balance.
- **Check a transaction before you send it (PSBT), in EntropyLab only.** Before you send a large amount from cold storage, open the signed transaction in EntropyLab's PSBT Inspector. It shows the amounts, the fee and the addresses, and warns you if your signing device used the same nonce twice, a mistake that lets anyone who sees the transaction work out your key. None of this needs your seed phrase. If you have your seed phrase (with Cypher Box's Seed-Signing, for example), typing it on the offline device adds two checks: that the change goes back to your wallet, and that each signature is exactly the one your seed phrase should produce. In a coming version, you'll be able to load your public key (xpub) instead of your seed phrase to check the change.

EntropyLab says about itself that it is experimental and meant for testing and learning. That fits how this guide uses it: to check and to learn, never to hold your savings.

## The one safety rule

**Practise with the example in this guide on any device. Real words, rolls or passphrases go only into a device that is offline and stays offline.**

A real seed typed into a phone or computer that goes online can end up in places you can't control: a cloud backup, a synced clipboard, a browser extension, or a file the system saved without asking. EntropyLab warns about this itself. On a device that never goes online, none of those copies can leave.

The simplest offline device is a spare Android phone that you reset and keep offline for good. Cypher Box's [Seed-Signing guide](https://cypherbox.io/offline-seed-signing-guide/) sets one up step by step, and its step 5 uses EntropyLab on that phone to check the words. An old computer that you cut off from the internet also works. The next section shows how to cut a device off.

## Keep the offline device offline

Airplane mode is a setting, and software can turn it back on. Where you can, take out the parts that connect: the Wi‑Fi and Bluetooth card in a laptop, or the SIM card in a phone, or pick a device that has no radios at all. Where you can't, turn off Wi‑Fi, Bluetooth and NFC, never join a network, and use a wired keyboard. Once real words have been on the device, don't connect it to anything again, and charge it only from a wall charger.

## Get the file and check it

Download the file of the calculator you chose on your everyday computer, check it, and then copy it to the offline device:
- **EntropyLab:** the file `entropylab.html` from the [v1.1.134 release page](https://github.com/OogaBoogaX/entropylab/releases/tag/v1.1.134). Its SHA-256 is:<br>`196c3631db359ecd183359cab478a438a8e92876aedfa0c256271ade3a4efb5c`
- **Ian Coleman's tool:** the file <span class="nowrap">`bip39-standalone.html`</span> from the [0.5.6 release page](https://github.com/iancoleman/bip39/releases/tag/0.5.6), not from the tool's website. Its SHA-256 is:<br>`129b03505824879b8a4429576e3de6951c8599644c1afcaae80840f79237695a`

The SHA-256 is a fingerprint of the file: change one letter in the file and it changes completely. To get it on a Mac, open Terminal, type `shasum -a 256` and a space, drag the file into the window and press Enter. On Windows, open PowerShell, type <span class="nowrap">`Get-FileHash`</span> and a space, drag the file in and press Enter. Then compare the result with the value above, character by character. If they differ, delete the file and download it again.

## Try EntropyLab with the example

To practise on any device, use these dice rolls. They are 100 rolls we picked as an example, and each digit is what the die showed on one roll (1 to 6), written in order:

`2464634245255211354122261464541354616312611142563442261421226656115454232543345434431126641415565255`

Every key in this guide's pictures comes from these rolls. They are public, so never send coins to their addresses.

**1. Open the file and choose dice.** Open `entropylab.html` in the browser. It first asks you to confirm that you understand it is experimental: type the number it asks for and press **I Understand**. In the **Keys** tab, under **Key Station**, pick **Dice rolls** and turn on **Secure entry**. Secure entry puts your rolls on a keypad instead of in the page text, so fewer copies of them stay in the browser's memory.

<figure class="shot">
<a href="/guides/html-calculator/el-secure-entry.webp"><img src="/guides/html-calculator/el-secure-entry.webp" width="883" height="270" loading="lazy" alt="EntropyLab Key Station: Derivation method set to Dice rolls, with Secure entry turned on." /></a>
<figcaption>Pick <strong>Dice rolls</strong> and turn on <strong>Secure entry</strong> before you type a single roll.</figcaption>
</figure>

**2. Pick the dice method.** Every tool turns dice into words its own way, so the same rolls give the same words in two tools only when both use the same method. Under **Dice roll options**:
- **To check a signing device,** pick the method that device uses and the same number of words it made. COLDCARD, Cypher Box Seed-Signing and SeedSigner all use **Base 10 [1-6] / Hashed rolls**.
- **To follow this guide's example,** pick **Base 6 [0-5] / Hashed rolls**.

Either way, type each roll as it landed, 1 to 6. In Base 6, the tool turns every 6 into a 0 on its own.

<figure class="shot">
<a href="/guides/html-calculator/el-dice-mode.webp"><img src="/guides/html-calculator/el-dice-mode.webp" width="889" height="406" loading="lazy" alt="EntropyLab dice roll options: Base 10 [1-6] / Hashed rolls, and Base 6 [0-5] / Hashed rolls, which is selected." /></a>
<figcaption>For this guide's example, pick <strong>Base 6 [0-5] / Hashed rolls</strong>, the method Ian Coleman's tool uses.</figcaption>
</figure>

**3. Type the rolls.** Type the 100 example rolls on the keypad. EntropyLab counts how much randomness they hold: 100 rolls give about 258 bits, more than the 256 bits that 24 words carry. With your own dice, use any ordinary die in a room with no cameras, type every roll exactly as it landed, and never roll again because you didn't like a number.

<figure class="shot">
<a href="/guides/html-calculator/el-dice.webp"><img src="/guides/html-calculator/el-dice.webp" width="883" height="645" loading="lazy" alt="EntropyLab dice pad with Secure entry on: 100 rolls recorded, about 258.5 bits estimated, and the rolls themselves not shown on the page." /></a>
<figcaption>With Secure entry on, each roll is one tap on the pad, and the rolls never appear on the page.</figcaption>
</figure>

**4. Read the words.** Press **Derive Key**. EntropyLab hides the words and other secret data until you switch off **Private data hidden**, and it reminds you to do that only offline. With the example rolls, the 24 words start with "catalog lazy crane" and end with "snake".

<figure class="shot">
<a href="/guides/html-calculator/el-words.webp"><img src="/guides/html-calculator/el-words.webp" width="889" height="860" loading="lazy" alt="The 24 words EntropyLab derived from the example rolls, starting with catalog lazy crane and ending with snake." /></a>
<figcaption>The 24 words EntropyLab derived from the example rolls.</figcaption>
</figure>

**5. Read the master fingerprint.** The master fingerprint is a short code of 8 characters that names your wallet. It is not secret. Write it next to your backup: when you restore the words one day, the same fingerprint proves you restored the right wallet. The example's fingerprint is b708d83f. Type any passphrase in the box above it and watch the fingerprint change: a passphrase makes a completely different wallet from the same words.

<figure class="shot">
<a href="/guides/html-calculator/el-fingerprint.webp"><img src="/guides/html-calculator/el-fingerprint.webp" width="889" height="620" loading="lazy" alt="EntropyLab showing the passphrase box, the master fingerprint b708d83f, the script type Native SegWit and the derivation path m/84'/0'/0'." /></a>
<figcaption>The passphrase box, the master fingerprint (b708d83f), the address type (Native SegWit) and the derivation path, which tells a wallet where to look for your coins.</figcaption>
</figure>

**6. Look at the watch-only exports.** Open **Watch-only exports**. Here are the public keys a watch-only wallet needs: the zpub and, better, the full wallet descriptor, which also carries the fingerprint and the path. They let an app see your balance and make receive addresses, but never spend.

<figure class="shot">
<a href="/guides/html-calculator/el-watch-only.webp"><img src="/guides/html-calculator/el-watch-only.webp" width="857" height="709" loading="lazy" alt="EntropyLab watch-only exports for the example seed: the account xpub, the zpub, a multisig co-signer key and the watch-only wallet descriptor." /></a>
<figcaption>The account xpub and zpub, the key for a multisig wallet, and the full descriptor. All of them are public.</figcaption>
</figure>

To see it work, paste the descriptor into a watch-only wallet. In Sparrow on a computer, choose **File**, then **New Wallet**, press **Edit…** next to Descriptor, paste it and press **Apply**. Sparrow shows the same fingerprint, b708d83f, and in the **Addresses** tab the same first two addresses EntropyLab shows:<br>`bc1qz0rccztf4fku55043y9gj9z2ntjlw9njlzftrs`<br>`bc1qgcrxh23qjaqs6zlkf548wnpknzl0gc40zmlxnv`<br> In Cypher Box on a phone, the [Seed-Signing guide](https://cypherbox.io/offline-seed-signing-guide/) shows where to scan or paste it.

<figure>
<a href="/guides/html-calculator/sparrow-watch-only.webp"><img src="/guides/html-calculator/sparrow-watch-only.webp" width="1316" height="904" loading="lazy" alt="Sparrow wallet settings after pasting the descriptor: a Watch Only Wallet with master fingerprint b708d83f, derivation m/84'/0'/0' and the same xpub." /></a>
<figcaption>Sparrow after pasting the descriptor: a Watch Only Wallet with the same fingerprint, b708d83f.</figcaption>
</figure>

<figure>
<a href="/guides/html-calculator/sparrow-addresses.webp"><img src="/guides/html-calculator/sparrow-addresses.webp" width="1568" height="566" loading="lazy" alt="Sparrow Addresses tab listing the example wallet's first receive addresses, starting with bc1qz0rccztf4fku55043y9gj9z2ntjlw9njlzftrs." /></a>
<figcaption>Sparrow's <strong>Addresses</strong> tab. Every character of the first two addresses must match what EntropyLab shows.</figcaption>
</figure>

**7. End the session.** When you finish, press the red power button at the top and confirm **End Session**. It wipes every key, word and field on the page, empties the clipboard if EntropyLab copied something, and asks the browser to close the tab. Then close the browser yourself.

<figure class="shot">
<a href="/guides/html-calculator/el-end-session.webp"><img src="/guides/html-calculator/el-end-session.webp" width="851" height="517" loading="lazy" alt="EntropyLab End this session dialog: it wipes every key, seed and field on the page, empties the clipboard if it copied something, and asks the browser to close the tab." /></a>
<figcaption>The power button opens <strong>End Session</strong>.</figcaption>
</figure>

## Or use Ian Coleman's tool

Ian Coleman's tool does the same check for your words and addresses, so you can use it instead of EntropyLab. It turns dice rolls into words its own way, which most signing devices don't use, so use it to check words and addresses, not dice rolls.

To check your backup:

1. Open <span class="nowrap">`bip39-standalone.html`</span> in the browser.
2. Type your words into the **BIP39 Mnemonic** box. If you use a passphrase, type it into **BIP39 Passphrase**.
3. Scroll down to **Derivation Path** and open the tab for your address type: **BIP84** for addresses that start with bc1q. Compare the first two addresses with the ones your wallet shows.

To try it with the example rolls instead, tick **Show entropy details**, pick **Dice [1-6]** under **Valid entropy values include**, type the example rolls into the **Entropy** box, and pick **24 Words** in **Mnemonic Length**. Don't pick Use Raw Entropy: it turns the rolls into words a different way. The tool shows the same 24 words as EntropyLab, and on the **BIP84** tab the same first two addresses:<br>`bc1qz0rccztf4fku55043y9gj9z2ntjlw9njlzftrs`<br>`bc1qgcrxh23qjaqs6zlkf548wnpknzl0gc40zmlxnv`

A red line under the word count will say the mnemonic will appear more secure than it really is. Don't let it worry you. Ian Coleman's tool counts dice randomness very cautiously, at about 160 to 170 bits for 100 rolls, where EntropyLab counts about 258. Even the cautious number is far above the roughly 128 bits that protect every Bitcoin key.

<figure class="shot">
<a href="/guides/html-calculator/ic-words.webp"><img src="/guides/html-calculator/ic-words.webp" width="843" height="798" loading="lazy" alt="Ian Coleman's tool after entering the example rolls: entropy type base 6 (dice), 100 events, 24 Words, and the same words EntropyLab gave." /></a>
<figcaption>Ian Coleman's tool gives the same 24 words as EntropyLab from the same rolls, in the same order.</figcaption>
</figure>

If anything differs, stop and find out why before you send any bitcoin to that wallet. Usually it is a typo, a forgotten passphrase, or the wrong address type tab.

## Check a multisig wallet's backup

A multisig wallet needs more than one key to spend, for example 2 of 3. Its backup has two parts: the seed words of each key, and the wallet descriptor, a line of text that lists every co-signer's public key, how many signatures a payment needs, and the address type. Keep the descriptor with every set of words: without it, the words alone may not find your coins. It holds no secret keys, but it shows all your addresses, so keep it private.

1. Export the descriptor from your multisig app. Most apps have it in the wallet's settings or under Export.
2. In EntropyLab, open the **MultiSig** tab, paste it under **Import existing multisig wallet** and press **Import Descriptor**. EntropyLab fills in how many signatures are needed, the address type and each co-signer's key.
3. Press **Derive Multisig** and compare the first two addresses under **Receive addresses** with the ones your app shows. If they match, this descriptor can rebuild your wallet.
4. Under **Co-signer 1**, **2** and **3**, EntropyLab shows each key's **Master fingerprint**, 8 characters long. Check that each of your signing devices shows one of them. That proves each of your keys really is one of the wallet's co-signers.

To practise, paste this example 2-of-3 wallet. We made its three keys from public example rolls, so never send coins to it:

`wsh(sortedmulti(2,[b708d83f/48h/0h/0h/2h]xpub6E2EeJHzVQ5NLjsmZAxkmRMuUcqDKaKGa8XeYNREx6itwdetg2LamS2UmsNtL5qafDMvDpRqvN5HScvUFUFxKA2J1R3PjHfgQVAMwstyYSo/<0;1>/*,[9388c038/48h/0h/0h/2h]xpub6FKoB4yt4niAs5m3SecQweC2pZrRryaHY3R2mgYkE5JVBS2LyN1TyjJoUHEJszKu6JviHFp1couVu3Xkx4LjL1MsaRepRXz2EzhjjvVbcJc/<0;1>/*,[6126eb90/48h/0h/0h/2h]xpub6EsYUHLiWadCoUxnAPb5AEnRCK39ttHF4WRvvbMnMHCQDm63xBwkdqSbcD6EoEkLG9KPTyQuKzFjoreq7hBYryhAiHLy5ouF4mzBh9JAq9x/<0;1>/*))#es3a3ey9`

Its first two receive addresses are:<br>`bc1qa09z7jntcy5y3adcjeqfr3f840ulmnr3ufhu6qjespffxmvzs32qycce63`<br>`bc1qk34rzsczxhe2seuacmptlc4ev06jtw0fxvy2t0uxtfm6eav2mk7svxz57v`

<figure class="shot">
<a href="/guides/html-calculator/el-multisig-import.webp"><img src="/guides/html-calculator/el-multisig-import.webp" width="940" height="605" loading="lazy" alt="EntropyLab MultiSig tab: the example descriptor pasted under Import existing multisig wallet, and the message Imported a 2-of-3 descriptor: Native SegWit, sorted key order." /></a>
<figcaption>After <strong>Import Descriptor</strong>, EntropyLab says what it read: a 2-of-3 wallet with Native SegWit addresses.</figcaption>
</figure>

<figure class="shot">
<a href="/guides/html-calculator/el-multisig-cosigner.webp"><img src="/guides/html-calculator/el-multisig-cosigner.webp" width="945" height="715" loading="lazy" alt="Co-signer 1 in EntropyLab: its extended public key, the BIP48 multisig path m/48'/0'/0'/2' and the master fingerprint b708d83f." /></a>
<figcaption>Each co-signer's master fingerprint. Co-signer 1 is the example key from earlier in this guide, b708d83f.</figcaption>
</figure>

<figure class="shot">
<a href="/guides/html-calculator/el-multisig-addresses.webp"><img src="/guides/html-calculator/el-multisig-addresses.webp" width="935" height="405" loading="lazy" alt="EntropyLab's receive addresses for the example 2-of-3 wallet, numbered from 0, starting with bc1qa09z7jntcy5y3adcjeqfr3f840ulmnr3ufhu6qjespffxmvzs32qycce63." /></a>
<figcaption>The receive addresses. Compare numbers 0 and 1 with your multisig app.</figcaption>
</figure>

## What a calculator can't do

- **It can't judge your input.** Two dice rolls give words, addresses and a wallet that look completely normal, and an attacker can guess them in seconds. How many rolls you make, and whether they are real, is up to you.
- **It doesn't keep or protect your keys.** It is a tool you use and close. Your backup on paper or steel, and the device that signs, are what keep your bitcoin.
- **It can't stop copies on an online device.** That is why real secrets go only into a device that stays offline.
- **EntropyLab is young.** Its first stable release came on October 12, 2026. Each release is now signed by three people and can be rebuilt from its source code byte for byte, but use the file you checked, and practise with the example before anything real.
- **Ian Coleman's tool is old.** Its last release was in August 2023. It has no Taproot and shows no fingerprint, which is why the address is the thing you compare there.

## Further reading

Mr.Hodl's EntropyLab articles, oldest first:
- [How Entropy Lab Was Born](https://x.com/MrHodl/status/2099170677245014304), September 13, 2026
- [Don't Trust the Calculator. Check the Answer](https://x.com/MrHodl/status/2107088418328965427), October 5, 2026
- [We pushed a single HTML file far beyond what most people expect](https://x.com/MrHodl/status/2107426681803669900), October 6, 2026
- [The environment is the security model](https://x.com/MrHodl/status/2109393711939616889), October 11, 2026

The tools: [EntropyLab](https://github.com/OogaBoogaX/entropylab) and its [guide to checking your download](https://github.com/OogaBoogaX/entropylab/blob/v1.1.134/docs/Verify_Your_Download.md), and [Ian Coleman's BIP39 tool](https://github.com/iancoleman/bip39). To keep a real seed on a spare offline phone, read Cypher Box's [Seed-Signing guide](https://cypherbox.io/offline-seed-signing-guide/).
