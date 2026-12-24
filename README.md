# QuietCue Lite

QuietCue is a rehearsal prompter for a speaker with both hands busy. Read a cue, pause and the next line appears. A short hesitation should leave the line in place. You can switch between Arabic and English, set a pause length and move manually. No speech recognition is used. The app cannot tell which words a speaker read.

## Watch a 32-second camera run

[Open the demo](demo/QuietCue_Demo_EN.mp4) or download the MP4. It shows an Arabic rehearsal with English captions. Watch the speech motion indicator on the left and the pause bar on the right. The excerpt starts on the second cue after one manual change. The next three changes are automatic.

| Clip time | What to watch |
| --- | --- |
| 00:05 | Cue 2 advances to 3 after a sustained pause. |
| 00:10 | Cue 4 appears. The manual count is still one. |
| 00:11–00:24 | Cue 4 stays visible through a long stretch of quiet. |
| 00:28 | A fresh burst of speech motion and a pause bring up cue 5. |

The clock inside the video belongs to the original recording. The clip keeps its original speed and contains only the rendered interface and translation. It cannot establish which words were spoken.

## Camera settings

Lite requests a 640 by 480 camera stream at 30 fps. The camera may negotiate a different format. Camera default leaves capture options to the SDK. No automatic retry occurs. The camera setup requests only TALKING. The diagram strip refreshes at a lower rate while the pause detector still sees each received sample. Video encoding is off by default.

Setup hints such as low light or low frame rate are translated locally from validation codes. On errors 5, 6 and 14 the page can prepare a support draft containing request time, selected mode, platform information for this Windows package and whether stable input arrived. It sends no email. Review the information before sharing.

## Desktop setup

Review [the SDK terms](https://presagetech.com/legal/terms-of-service), [the SDK privacy policy](https://presagetech.com/legal/privacy-policy), [portal terms](https://physiology.presagetech.com/tos) and the notice below before installing. Use your own developer account and confirm your available trial allowance. You do not need a paid subscription to use the offline simulation. Do not share any credential with another person or service.

For a source-only installation on a supported desktop with a default camera and Node.js 20+ (24 LTS suggested), run the following in a separate clean copy of the source tree. Windows x64, Apple Silicon and compatible Linux systems are listed in the [provider's Node guide](https://presagetech.com/docs/smartspectra-sdk/nodejs). Source installations obtain the proprietary SDK from npm. The download is large.

    npm ci --ignore-scripts --no-fund --no-audit
    npm test
    npm start

Use `node run.cjs --no-open` to print the local address and open it in Chrome or Edge. The server listens on 127.0.0.1 only. Stop the session in the page before exiting the process with Ctrl+C. For a quick offline walkthrough, `node --test tests/*.test.cjs` and the simulator work without installing the SDK. The latter is also available in QuietCue_Preview.html.

## How to test

Leave the camera selector on System default first. With more than one camera available, you can choose a numbered position in the SDK listing. These eight choices are possible positions, not detected cameras. The native process checks the chosen position only after consent. If it is absent the session ends without starting another device. Check what each camera can see before attempting this.

The end-of-session recap distinguishes simulation from camera input. It counts automatic changes and manual moves to a different line. The first automatic change time starts when the session begins. Use the video clock itself when referring to a moment in a clip, as recording starts later. Clear recap, restart, reset or close the page to remove the recap. Saved videos are independent.


Select a language and enter your own short lines. Keep any personal information out of the text. Open Camera mode. Two unchecked boxes cover camera use and external AI processing separately. Both permissions are required to enable a session. Leave either unchecked and cancel to stay in simulation. If you accept both, enter your own Presage developer key in the masked local field. Never paste it into a chat or commit it. The indicator shows SmartSpectra TALKING 1 for detected speech motion, 0 for rest, or a dash for unclear evidence. The camera is controlled by the native desktop process. Depending on your operating system, grant camera permission to that process, not a remote website.

Speak naturally for more than a second, pause briefly mid-phrase, then pause longer than the gate after finishing. A short break should leave the cue still. A sustained pause should advance exactly once. A long silence must not advance again. Verify loss of tracking and the stop button in person. If there is no stable signal, check lighting, the camera, your key, quota, device support and network. Do not use simulation as a replacement for a failed live test.

## Optional clip

The third checkbox opts in to recording for one live session. After the first stable reading, a canvas inside the app renders the current cue, elapsed time, pause threshold, TALKING state, recent binary signal and separate counts of automatic and manual cue changes. MediaRecorder captures only that view. There is no desktop capture, microphone, camera image, key or authentication screen in the video. The offline simulator cannot make a live clip. Stop or completion of the last cue opens the clip for local review. Check the result before sharing it. No automatic upload is made.

The preview is held in the browser session. Discard it, start another recording, reload or close the page to release it. Save video writes a WebM or MP4 file through the browser. Downloads persist until the user deletes them, and external copies and cloud sync are controlled separately. Shared clips disclose the cue text and timing of speech motion. Record generic cues only.

## Signal path

The local process calls SmartSpectra 3.5.0 using only MetricType.TALKING. Native camera frames do not enter the page. The adapter reads face.talking samples from decodeMetrics, discards duplicate timestamps, and forwards stable binary values with timestamps. An unreliable sample, a failed validation or a gap over 420 ms cancels an armed pause. A second face causes an immediate stop request. The browser needs 680 ms of visual speech before an adjustable 650–2400 ms quiet period can advance a cue. Keyboard navigation remains available. This is an approximate motion cue, not word recognition. Unrelated mouth movements may trigger it, and occlusion, poor lighting or head movement may prevent it from working.

## Privacy and rehearsal terms

For adults 18+ alone, with explicit consent only. No patients, bystanders or private work information. Use a computer you control. Do not expose the local server to a network. QuietCue never requests microphone access, records camera footage or writes API keys to disk. The app does not persist scripts or traces outside the optional clip. Volatile app data may remain in memory until the tab and local process close. The browser clears the activity strip at stop and keeps only the recap in the page, plus any optional clip. It does not send the text to the SDK. The key is supplied to the loopback process and to Presage for authentication. No operating-system level deletion or guarantee about extensions, device caches or third-party retention is implied.

Read the SmartSpectra SDK section of [Presage’s privacy policy](https://presagetech.com/legal/privacy-policy), especially sections 3, 4, 7, 10 and 11. The provider states that camera imagery stays on-device. Its US services receive authentication and device information, IP addresses and usage records. QuietCue disables optional telemetry and accumulated output. It makes no readiness report request, sends no rehearsal script or prompt, and does not display AI Insights.

**Automatic AI processing still applies.** Presage says derived measurements are automatically sent to its servers and shared with Anthropic to generate Insights during SDK sessions. This cannot currently be switched off. Its policy excludes camera images, audio and face data from Insights and does not specify exactly which values are transmitted for TALKING-only sessions. The app cannot independently verify the native SDK's network payload. If that uncertainty matters to you, stay in simulation.

Presage normally retains Insights requests and responses while the developer account is active and deletes them within 60 days of account closure. Usage records can be held for 365 days, security and audit records for seven years and backups for up to 90 days. De-identified or aggregate information may be kept indefinitely. Legal exceptions apply. Stopping a session does not delete provider records. Contact support@presagetech.com for an access or deletion request. The [telemetry guide](https://presagetech.com/docs/smartspectra-sdk/telemetry-and-privacy) separately explains diagnostic data.

For rehearsal only. These application terms govern your use of QuietCue. No diagnosis, treatment, monitoring other people or reverse engineering. To the extent allowed by law, Presage disclaims warranties and liability for the application. For application questions or consent withdrawal, contact the project maintainer privately. No accounts are created or transactions performed by QuietCue.

## Where to review the integration

- `app/capture.cjs` requests TALKING and converts stable samples from the SDK into time-stamped yes/no events.
- `app/beat.js` decides when to advance and resets on unknown readings.
- `run.cjs` enforces loopback access, both permissions and the session limit.
- `app/screen.js` presents the consent and controls, handles visibility and counts how cues changed.
- `app/clip.js` draws a separate canvas and makes the optional, silent recording.
- `tests/logic.test.cjs` uses synthetic readings and a test double. Tests do not verify a real camera, key or network.

AI assistance was used in the design, implementation, testing and documentation. The proprietary [SmartSpectra Node SDK](https://presagetech.com/docs/smartspectra-sdk/nodejs/metrics) and its dependencies remain subject to their own terms.
