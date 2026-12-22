# Browser preview

A standalone browser adaptation of the mobile home screen and note editor. It uses sample notes and browser localStorage, with no backend connection. Native notifications, sharing, and device features are not simulated. Mobile source files are unchanged.

Run from the repository root on Windows:

```powershell
powershell -ExecutionPolicy Bypass -File MyNoteClient/preview/serve.ps1
```

Open http://localhost:4173 in a browser. Keep the command running while using the preview. Search, category filters, creation, rich-text editing, colors, importance, and deletion work locally. Refreshing preserves saved notes. Back and Escape offer to discard unsaved edits.

This preview has no build dependencies. It is a separate UI implementation, not a React Native web build; changes here do not automatically update the mobile app.
