# Without internet

At the public address the guide keeps itself on the reader's device. It then opens without internet, and with a poor connection it does not
wait. The Claude artifact and the single file do none of this. `sw.js` does the work, `js/ui/offline.js` starts it and talks to the reader.

- There is no list of files to maintain. The copy holds `index.html` and everything that `index.html` and the styles name, so a file that is
  added, renamed or split is included by itself. A file loaded in another way (by a script, on demand) would be missing without internet.
  `node tools/check.mjs` reports such a file, and what `index.html` or a style loads from another address; `node tools/offline.mjs` opens
  every page without internet and would find the rest.
- A new version: at each opening the guide appears from the copy, and `sw.js` asks in the background whether `index.html` changed on the
  server. If it did, all files are fetched and compared. A new copy replaces the old one only when it is complete. The reader then sees a
  message with the button Update; without a tap the next opening shows the new version. During the opening animation it takes over by itself.
  Even a change without a new version number arrives this way.
- One file that cannot be fetched stops the whole update, and readers keep the version they have. The same happens when a network answers with
  a page of its own, or when GitHub still hands out some old files in the first minutes after a publication. The next opening tries again.
  After publishing, open the public page twice: the second time it must show the new version.
- `index.html` must keep its title with ` v` and the number: a page without it is not taken for the guide.
- The copy is the same for everyone and says nothing about what was opened. The storage is shared with the other sites of
  `paridox149.github.io`; `sw.js` touches only its own part.
- On an iPhone the app on the home screen has a storage of its own, so it must be opened once with internet. Safari can delete what a site
  stored after about a week of use without a visit; Apple exempts the home screen.
- Do not simply delete `sw.js`: it would stay on the readers' devices. To end this, publish the following as `sw.js`, and take
  `js/ui/offline.js`, its line in `index.html` and `h(Offline, …)` in `js/ui/panels.js` out:

```js
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e =>
  e.waitUntil(
    caches
      .keys()
      .then(all => Promise.all(all.filter(n => n.startsWith("guide " + self.registration.scope + " ")).map(n => caches.delete(n))))
      .then(() => self.registration.unregister())
  )
);
```
