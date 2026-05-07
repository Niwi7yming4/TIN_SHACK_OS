# Source Layout (Migration Target)

This folder is the modular target architecture for your game.

## Structure

- `core/`
  - Cross-cutting runtime utilities (audio, state helpers, effects)
- `data/`
  - Data dictionaries and card pools
- `components/`
  - Reusable UI components
- `chapters/`
  - Tutorial and chapter flows
- `styles/`
  - CRT and theme styles

## Migration Order

1. Move data constants first (`ENDINGS`, `TRAITS`, `KNOWLEDGE_BASE`, cards).
2. Move shared helpers (`playTone`, `sfx`, utility functions).
3. Move reusable components.
4. Move chapter components.
5. Keep app root (`App`) in index until all dependencies are imported from `src/`.
