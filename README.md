<p align="center">
  <img alt="GitHub package.json version (subfolder of monorepo)" src="https://img.shields.io/github/package-json/v/bitfocus/companion-module-studiocoast-vmix">
  <img alt="GitHub Sponsors" src="https://img.shields.io/github/sponsors/thedist">
</p>

# Companion Module - Studiocoast vMix

Provides essential control over StudioCoast vMix.

For more information, look in [HELP.md](https://github.com/bitfocus/companion-module-studiocoast-vmix/blob/main/companion/HELP.md).  
Go over to [the vMix website](https://www.vmix.com/) to learn more about the software.

# Sponsors

This module, like Companion, will always be free and open source. Sponsorship helps make continued development and maintenance possible, not just for this module, but also for projects such as vMix, Google Sheets, Twitch, Discord, and more.

If you'd like to support my work, you can sponsor me on [GitHub](https://github.com/sponsors/thedist), buy me a coffee on [Ko-fi](https://ko-fi.com/thedist), or subscribe on [Twitch](https://www.twitch.tv/subs/dist).

**Sponsor Showcase**<br />
<a href="https://cloudflexbroadcast.com/" target="_blank"><img src="https://avatars.githubusercontent.com/u/198860892" width="48" alt="CLOUDflex Broadcast"></a><br>
<a href="https://cloudflexbroadcast.com/" target="_blank">CLOUDflex Broadcast</a><br>

# Recent Patches

**v5.1.3**
- Fixed variables for inputs that no longer exist, such as after opening a preset with fewer inputs, keeping their last value instead of being removed
- Improved the performance of the `Evaluate differences between past and current variables` debug option with large numbers of variables

**v5.1.2**
- Fixed any issue with Bus and Input gain variables

**v5.1.1**
- Fixed an issue with the `Tally - Preview state` and `Tally - Program state` feedbacks missing default style overrides for text colour and background colour

**v5.1.0**
- Update for vMix 30
- Actions
  - Added Audio Action: `Audio - Set Bus Gain`
  - Added General Action: `General - Set Production Clock Message / Type`
  - Added Layer Action: `Layer - Set Layer Dynamic`, `Layer - Set Custom Template`
  - Added List Actions: `List - Enable / Disable item by Index`, `List - Enable / Disable highlighted item`, `List - Highlight by Index`, `List - Highlight Next / Previous item in list`, `List - Select Highlighted'`
  - Added Replay Actions: `Replay - Set Event Cameras by ID`, `Replay - Select Events by ID`, `Replay - Jump Frames Accelerated`, `Replay - Set Event Text by Event ID and Camera`, `Replay - Camera Sync`
  - Added Zoom Action: `Zoom - Select Participant by Current Name`
- Variables
  - Added Audio variable: `bus_X_gain`,
  - Added Production Clock 1 and 2 variables: `production_clock_X_type`, `production_clock_X_message`, `production_clock_X_value`
  - Added List input Total duration/position/remaining variables: `input_X_total_duration`, `input_X_total_duration_mm.ss`, `input_X_total_duration_mm.ss.ms`, `input_X_total_position`, `input_X_total_position_mm.ss`, `input_X_total_position_mm.ss.ms`, `input_X_total_remaining`, `input_X_total_remaining_mm.ss`, `input_X_total_remaining_mm.ss.ms`
  - Added Replay variables: `replay_channel_a`, `replay_channel_b`, `replay_channel_CHANNEL_events`, `replay_channel_CHANNEL_playing`, `replay_channel_CHANNEL_camera`, `replay_channel_CHANNEL_clips`, `replay_channel_CHANNEL_remaining`, `replay_channel_CHANNEL_id`, `replay_channel_CHANNEL_in`, `replay_channel_CHANNEL_out`, `replay_channel_CHANNEL_timecode`, `replay_channel_CHANNEL_speed`, `replay_channel_CHANNEL_tag`, `replay_events_json`
- Updated Replay Actions/Feedbacks to support 16 cameras
- Updated `Replay - Export Last Event` to `Replay - Export Events` with support for exporting All events, Last event, or Selected events
- Updated `Output - Set Output Source` Action to support 8 Outputs
- Added a `/replay` HTTP endpoint to provide current replay data as JSON, allowing use as a data source in vMix for titles displaying vital replay data
- Added a `/replayEvents` HTTP endpoint to provide a full list of replay events, their tags, and enabled cameras, as well as an optional `flat` param to control if it should follow vMix's replay events data structure or a flat list for convenience in things such as adding as a Data Source

**v5.0.6**
- Fixed internal upgrade scripts resetting some `Layer - Set MultiView Overlay`, `Audio - Plugin`, and `Replay - Play Event` option values to defaults when upgrading from very old configs
- Fixed keep-alive PING no longer being sent after changing the vMix host/port, and repeated API Polling Interval changes not being applied
- Fixed inputs without a Short Title being reported as `undefined` in variables and the HTTP API
- Fixed Mix 2-16 Preview/Program tally comparisons for variables and feedbacks
- Fixed API polling stalling until a reconnect if a partially loaded Replay input caused a parse error
- Fixed `Audio - Set Volume Input Bus Mixer` sending the unresolved `Selected`/`Master` bus to vMix
- Fixed `Title - Adjust title text color` and `Title - Adjust title text visibility` not URL encoding Input names containing spaces or special characters
- Fixed `Replay - Set Speed` producing an invalid value when Max Speed is 0, and removed a non-existent 21st Events tab from `Replay - Move event`
- Fixed Overlay 2-8, Replay Channel B Camera, Transition 2-4 Duration, and Bus B-G Send to Master presets controlling or displaying the wrong target
- Fixed Audio Preset input filter using the bus filter text
- Fixed `mix_selected_*_layer_*` position variables never updating
- Fixed a Video Call input without an audio source aborting the update of all variables

**v5.0.5**
- Fixed an issue with an internal upgrade script not appropriately handling the upgrade of `Overlay - Functions` actions from very old configs
- Adjusted text size on Audio Meter presets to improve legibility

**v5.0.4**
- Fixed a bug with the `Util - Select Mix` Action and related performance issues with variable generation
- Added missing linear variables for input meters to allow easy use of Companion v5 gauges

**v5.0.3**
- Fixed a bug with the `Layer - Set Layer (Animated)` Action not working correctly
- Tweaked some presets to allow for better readability of the text and more accurate Feedbacks

**v5.0.2**
- Fixed a bug with the `Layers - check if X input is a Layer on input Y` Feedback not correctly updating
- Fixed a bug with the `Start / Stop / Toggle Streaming` Action where the incorrect stream values were being used

**v5.0.1**
- Fixed a bug with connecting to remote vMix machines
- Added more data to the TCP connection logs

**v5.0.0**
- BREAKING CHANGE: Removed the deprecated 'Button Shift' functionality, as it's now redundant with Companion v4.3 native Expression capabilities
- Many Actions/Feedbacks have been updated to support Companions new capability of toggling an option between standard and Expression modes
- Added documentation for a list of vMix Shortcuts and the corresponding Companion Actions, available at [https://github.com/bitfocus/companion-module-studiocoast-vmix/blob/main/docs/shortcut_list.md](https://github.com/bitfocus/companion-module-studiocoast-vmix/blob/main/docs/shortcut_list.md)
- Added more descriptions for Actions/Feedbacks and their options
- Actions:
  - `Output - MultiCorder / Recording / Streaming` Action has been replaced by individual actions for MultiCorder, Recording, Streaming, External, Fullscreen, and FTB
  - Renamed `Media` Actions to `Playback` to better explain their functionality
  - Added `Audio Preset` actions to store the current vMix audio states (such as bus routing, volume, etc...) in Companion which when loaded will send the necessary commands to set vMix back to the selected state
  - Added `General - vMix Connection`, `Config - Set Host`, and `Config - Set Port`, Actions to allow for easily swapping from one vMix instance to another.
  - Added 80 new Actions, resulting in 100% coverage of vMix Shortcut Functions (full list of new actions can be found at [https://github.com/bitfocus/companion-module-studiocoast-vmix/blob/main/docs/patch_notes.md](https://github.com/bitfocus/companion-module-studiocoast-vmix/blob/main/docs/patch_notes.md))
  - Updated `Audio - Route Bus to Master` with an option to choose between Toggle, On, or Off
  - Updated `Title - Start / Stop / Pause Countdown` to now also include an option to Suspend a Countdown
  - Updated `Input - Colour Correction` to include options for Auto and Resetting Colour Correction
  - Updated `Playback - Playback Actions` to include an option to Play/Pause a Live input (such as an NDI/OMT feed)
- Feedbacks:
  - Renamed `Media` Feedbacks to `Playback` to better explain their functionality
- Variables:
  - Added `input_X_position`, `mix_X_preview_position`, and `mix_X_program_position`, variables giving the current position in ms of an input
  - Added `dynamic_input_X_json`, `streams`, `recording`, `input_X_json`, `mix_X_preview_json`, `mix_X_program_json`, `output_X_json`, `overlay_X_json`, and `replay_json`, variables to give JSON data for use in Expressions

Older patch notes available in [docs/patch_notes.md](./docs/patch_notes.md)
