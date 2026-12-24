---
title: "Introducing Grocery List: one shared list, no account"
description: "Grocery List is a free shared grocery list for iOS and Android. Add an item on your way home and it shows up on everyone's phone, with no account, no ads, and no server of mine holding your data."
dek: "A grocery list the whole household keeps in sync, with no sign-up and no ads."
app: "grocery-list"
kind: "launch"
competitors: ["Bring!", "AnyList", "OurGroceries"]
published: "2026-07-09"
updated: "2026-12-23"
---

Grocery List is out on iPhone and Android. It does one thing: it keeps a shopping list that your whole household shares, live, so the person at the store and the person at home are always looking at the same list.

## What it does

Make a list, add items as they come to mind, and check them off at the store. Tap share and you get a link or a QR code. The other person opens it, and from that moment both phones are looking at the same list. Add milk on your way home and it appears on your partner's list. They check off bread and it clears on yours. That is the whole app, and all of it is free.

There is no account. You do not sign up, you do not hand over an email, and you do not build a profile to share a list with the person you live with. Pairing happens through a link or a QR code, phone to phone.

## How the syncing works, plainly

This is the part most apps use to justify an account or a subscription, so it is worth being clear about. Your lists live on your phone. When you share one, the changes pass between your phones encrypted end to end, through free public relays that I do not run and cannot read. The merging happens on each device, so you both see the same list without a server of mine in the middle. The relays can see your phone's internet address and when it syncs, and they keep the latest scrambled copy so a phone that was closed can catch up. I never see what is on your list.

That is a real decision with a real cost to me: I put no analytics in it, so I cannot watch what people do with the app. I made that trade on purpose. It means I depend on you to tell me what is broken or missing.

Kits work differently. A kit is a bundle of items you save so you can add them in one tap, and your kits belong to your phone, not to one list. When you share or join any list, everyone on it gets all of your kits, and you get all of theirs. Everyone's phone passes kits on to anyone else they share a list with, so yours can reach people you never shared with. If anyone edits or deletes a kit, the same happens for the others.

Two more things. Version 1.0.15 and earlier ask Expo, the company that makes their update tool, whether there is a new version each time they start. Expo gets your internet address, the app version, whether you are on iPhone or Android, and a random ID for your copy of the app. Later versions don't contact Expo. And a file you exported from version 1.0.15 or earlier holds the key to every shared list in it. Anyone who has that file can open those lists, change them, and get your kits, even after you update the app. The [privacy page](https://github.com/Josh-Approved/grocery-list/blob/main/PRIVACY.md) covers all of this, including the other companies involved.

## Why I built it

I kept running into the same thing. The shared list is the feature everyone actually wants, and it is the feature every popular grocery app attaches something to. If you have used Bring!, AnyList, or OurGroceries and bounced off the forced sign-up, the ads, or the version that adds items you never put there, this is the same shape of tool with none of that. Nothing gets on your list unless you or someone you share it with puts it there. No advertiser items, no suggestions pushed from a server, no upsell for the part you came for.

## Get it

Grocery List is on the App Store and Google Play, free. The whole app is the free app. It is open source, so you do not have to take my word for any of the privacy claims: the code is on GitHub with my name on it.

Grocery List is supported by the people who use it. No ads, no subscriptions, no data harvest. What keeps it going is whether it turns out to be worth a few dollars to you. If it is, there is a tip jar in the app, and the app is the same either way.
