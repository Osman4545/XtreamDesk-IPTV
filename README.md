# XtreamDesk IPTV

Windows desktop IPTV player for subscriptions and streams you are authorized to access.

## Features
- Xtream Codes login (`server URL`, username, password)
- Live TV, VOD and category listing
- HLS playback through hls.js
- MPEG-TS playback through mpegts.js
- Search and local favorites
- Windows NSIS installer build with GitHub Actions

## Run locally
Install Node.js 20 or newer, then:

```bash
npm install
npm start
```

## Build the Windows EXE on GitHub
1. Create a new GitHub repository.
2. Upload all files in this ZIP to the repository root (including `.github/workflows/build.yml`).
3. Open the **Actions** tab and select **Build Windows EXE**.
4. Click **Run workflow** (or push a commit to `main`).
5. Open the completed workflow run and download the `XtreamDesk-IPTV-Windows` artifact.
6. Extract the artifact ZIP; the `.exe` installer is inside.

## Notes
- Use only subscriptions and streams you have permission to access.
- Stream playback depends on your provider's supported formats and server configuration. Some providers block cross-origin HLS playback or use formats/codecs unsupported by the system.
- This starter version lists live channels and VOD. Series section is displayed, but episode browsing/playback is not implemented yet.
- Credentials are stored locally in the app's browser storage on this computer. Do not use this app on a shared or untrusted PC.
- No IPTV playlist, account, channel source, or subscription is included.
