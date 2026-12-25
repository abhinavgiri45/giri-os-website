# Giri OS website evidence image mapping

This record maps public website image uses to source evidence. Original files on F: were copied; none were edited or removed.

## Discovery and review

- `F:\GiriOS-M1.5-VM\Evidence\` — 24 PNGs inventoried and visually reviewed as a contact sheet, then checked against `M1_5_EVIDENCE_INDEX.md`. This set contains BIOS/UEFI boot transitions, repeated live desktop captures, terminal/TTY captures, Giri Files, two blank Control Center capture attempts, and the Calamares welcome screen.
- `F:\GiriOS-M1.4-M1.5-Evidence\M1.4-A-visual-verification\ci-51725275771\giri-os-phase2-bookworm-evidence\` — component and desktop screenshots described by `GIRI_OS_M1_4_M1_5_SCREENSHOT_INDEX.md`. The GiriGlassKit image below is a controlled Debian 12 Xvfb/GLX CI visual test, not a booted operating-system screenshot.
- `F:\giri-os-m1-2-ii-polish\` — source and engineering reports checked for the C++ GiriGlassKit library and its rendering/fallback descriptions.
- `F:\giri-os-website\public\images\giri-desktop.jpg` — inspected old website hero image. Replaced because it was an older composed development preview, not the latest live VM capture.
- Related source/docs roots were also found at `F:\giri-os\`, `F:\GiriOS-M1.4-M1.5-Evidence\`, `F:\GiriOS-M1.5-VM\`, and `F:\GIRI OS ARTWORK\`. Branding artwork was not treated as runtime evidence.

## Selected website images

| Website asset | Source | What it shows and capture context | Why selected / caveat | Website use |
|---|---|---|---|---|
| `public/images/evidence/giri-space-live-uefi.png` | `F:\GiriOS-M1.5-VM\Evidence\04-live-desktop\vbox-uefi-live-desktop.png` | 1280 × 800 VirtualBox UEFI live desktop, 25 December 2026 | Newest full desktop capture in the M1.5 VM set; actual live-session evidence. Not an installed system. | Home hero, Giri Space page, gallery, Open Graph |
| `public/images/evidence/giri-files-live-bios.png` | `F:\GiriOS-M1.5-VM\Evidence\04-live-desktop\vbox-bios-files.png` | 1280 × 800 Giri Files window in a VirtualBox BIOS live session | Actual application capture. The evidence index explicitly notes mount clutter and sizing defects; the page states both. | Giri Space page and gallery |
| `public/images/evidence/calamares-live-bios-welcome.png` | `F:\GiriOS-M1.5-VM\Evidence\05-calamares-install\vbox-bios-calamares-welcome.png` | 1280 × 800 Calamares welcome screen in a VirtualBox BIOS live session | Genuine installer capture. A visible RAM error prevented install; it is not evidence of a completed install. | Installation page and gallery |
| `public/images/evidence/giri-glasskit-xvfb-validation.png` | `F:\GiriOS-M1.4-M1.5-Evidence\M1.4-A-visual-verification\ci-51725275771\giri-os-phase2-bookworm-evidence\01-compositor-glx-glass-dark.png` | 1920 × 1080 GiriGlassKit component UI under Debian 12 Xvfb/GLX | Useful for the native component’s surface design. It is clearly labelled as a CI component test, not a full OS screenshot. | Technology page and gallery |

## Not selected as product proof

- Early boot images show wallpaper, boot errors, Plymouth or text consoles rather than the full desktop.
- Repeated desktop captures were not duplicated on the site.
- M1.5 BIOS and UEFI Control Center captures show no mapped Control Center window; they are documented as a defect, not published as an app screenshot.
- M1.5 terminal capture does not show a mapped terminal window, so no Terminal screenshot is claimed.
- Lock-screen, login, completed install, installed first boot and persistence screenshots were absent from the M1.5 VM evidence index.
- Wallpaper artwork, icons and boot graphics remain separate design/branding assets and are not labelled as live screenshots.

All selected screenshots retain their pixel dimensions and PNG format. `<img>` elements use responsive width and `height: auto`; the gallery uses `object-contain` for desktop/installer captures to avoid cropping.
