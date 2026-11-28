# Short Video Blocker

A browser extension for Microsoft Edge that blocks short-form video content: YouTube Shorts, TikTok and Instagram Reels.

## What it blocks

- YouTube: any page under youtube.com/shorts. Regular videos, the home page and channels still work.
- TikTok: the whole tiktok.com domain, including subdomains and TikTok videos embedded on other sites.
- Instagram: instagram.com/reels, individual reels (instagram.com/reel/...) and the Reels tab on user profiles. The feed, posts and direct messages still work.

When you open a blocked link, the extension shows its own "blocked" page with a Back button instead.

## How it works

The extension uses two layers of blocking:

1. Network rules (rules.json, declarativeNetRequest API) catch page loads when a link is opened from the address bar, in a new tab or from another website.
2. A content script (content.js) handles navigation inside YouTube and Instagram. Both are single-page applications, so moving to Shorts or Reels from within the site does not load a new page and the network rules cannot see it. The script intercepts these clicks and URL changes and redirects to the blocked page.

## Installation

1. Download or clone this repository.
2. Open edge://extensions in Microsoft Edge.
3. Turn on Developer mode (bottom left of the page).
4. Click "Load unpacked" and select the project folder (the one containing manifest.json).

The extension also works in Google Chrome and other Chromium-based browsers: install it the same way from chrome://extensions.

## Disabling

There is no toolbar button. To turn blocking off, use the toggle next to the extension on edge://extensions.

## Project structure

- manifest.json: extension manifest (Manifest V3)
- rules.json: network blocking rules
- content.js: blocks navigation inside YouTube and Instagram
- blocked.html, blocked.js: the page shown instead of blocked content
- icons/: extension icons
