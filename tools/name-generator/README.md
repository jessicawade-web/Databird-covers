# Business name generator

Small widget that shows a business name generator on Databird's business name posts
(databirdjournal.com/posts/food-truck-names and the nine other name pages).

- Runs fully in the browser. No API, nothing the visitor types is sent or stored.
- Word lists and patterns per niche live in `name-generator.js` (`NICHES`).
- Loaded by a short loader in the Webflow Posts template (footer custom code), only on the
  10 name slugs, from jsDelivr pinned to a commit:
  `https://cdn.jsdelivr.net/gh/jessicawade-web/Databird-covers@<commit>/tools/name-generator/name-generator.min.js`
  (jsDelivr minifies `.min.js` automatically from the source file.)
- The widget mounts after the "Free ... name generator" heading in the post body.

To change word lists: edit the file, commit, then update the commit hash in the Webflow loader.
