# Project consolidation

The canonical working project is `../MyNoteApp` (the sibling folder). Continue mobile and backend development there.

Comparison against `myNoteApp-Claude` found that all shared files were byte-for-byte identical except these five:

- `MyNoteClient/App.js`: the working project uses its newer `src` navigation, context, and theme providers. Keep that entry point.
- `MyNoteClient/package.json`: the working project additionally declares `react-native-uuid`. Keep its manifest and lockfile together.
- `MyNoteClient/tsconfig.json`: keep the working project's TypeScript configuration.
- `MyNoteServer/package.json`: the working project runs its TypeScript backend under `src` and builds to `dist`. Keep its scripts and dependencies.
- `MyNoteServer/.gitignore`: keep the working project's ignore rules.

The only files unique to this folder were the four files under `MyNoteClient/preview`. These are copied into the working project as an optional standalone browser adaptation. The preview is not the native app, does not use the backend, and does not modify the mobile design. See its README for the local preview command.

The working project's Android/iOS folders, dependencies, environment files, native build outputs, and newer `src` implementation are preserved. The original `myNoteApp-Claude` folder is retained as a backup; no original files are removed.

Verification: compare SHA-256 hashes of the four copied preview files and confirm that all pre-existing source/configuration files retain their original hashes. This consolidation does not establish that a native build or backend runtime succeeds on this machine.
