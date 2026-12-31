# Onyx
Personal iOS fork of [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai/tree/433b645) under the original MIT license. Independent of OpenAI and the PocketPal team.

Local GGUF inference, three dark palettes, adjustable context, hands-free voice and local API in the source build. Model search and voice downloads require enabling Hugging Face access. This switch controls new app requests and does not stop transfers already handed to iOS. Leave the local API stopped or bound to loopback for device-only use. This is an app-level policy, not a system firewall. Native components, external links, OS backups and the host app have separate trust boundaries.

The Actions workflow builds an unsigned arm64 IPA for sideloading. For local builds use a fresh checkout on macOS with Xcode 26, Node 22, Yarn Classic and CocoaPods. Run bash build-onyx.sh. This prepares local-only configuration and outputs build/Onyx.ipa. The build does not need signing secrets. LiveContainer controls entitlements, memory limits, and device permissions. Compatibility requires testing on your host.

See [upstream documentation](UPSTREAM.md) for the underlying engine. Some upstream account, network and store features do not apply here.
