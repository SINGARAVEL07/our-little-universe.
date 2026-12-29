# Music Folder

Place optional MP3 audio files here, then update `MUSIC_CONFIG.tracks` in `src/data/config.ts`.

Example:
- `public/music/our-song.mp3`
- `public/music/soft-piano.mp3`

Music **never** autoplays unexpectedly. If no MP3 files exist yet, the music player will stay gentle and show a friendly placeholder note without any console errors. Subtle UI interaction chimes (envelope opening, sparkle, door chime) are generated safely using the browser's built-in Web Audio API and can be muted anytime.
