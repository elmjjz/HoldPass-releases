# HoldPass security design

How HoldPass encrypts your vault, what it defends against, and where its limits are.

## Keys

| Key | What it is | Where it lives |
|---|---|---|
| Vault key | A random 256-bit key that encrypts the database (SQLCipher). | In memory only while the vault is open. On disk only in wrapped form. |
| PIN key | Derived from your PIN with Argon2id: 64 MiB of memory, 3 passes, a 32-byte random salt. | Never stored. Derived at unlock, then wiped. |
| Device key | An AES-256-GCM key in the Android Keystore, hardware-backed where the phone supports it. | Inside the phone's secure hardware. It cannot be exported. |
| Biometric key | An AES-256-GCM key in the Android Keystore. Each use needs a fresh strong biometric. | Android Keystore. Invalidated when a new fingerprint or face is enrolled. |
| Autofill index key | An HMAC-SHA256 key in the Android Keystore, used only for the autofill index described below. | Inside the phone's secure hardware. It cannot be exported. |

The vault key is wrapped twice: first with the PIN key, then with the device key. When fingerprint unlock is on, a second copy is wrapped with the biometric key. Every AES-GCM operation uses a random 12-byte IV and a 128-bit tag.

## Why a 6-digit PIN holds up

A million combinations would be weak against someone who copies the vault and tests PINs on a fast computer. HoldPass closes that route:

- The outer layer is the device key, which never leaves the phone's secure hardware. A copy of the vault taken off the phone cannot be tested at all.
- Every guess has to run on the phone itself, through Argon2id (slow and memory-hungry by design) and through the lockout below.
- After 5 wrong PINs, entry pauses for 30 s, then 1 min, 5 min, 15 min, and 1 h for each mistake after that. The wait is measured by both the wall clock and the time since boot, so changing the phone's clock does not shorten it. At one guess an hour, trying every PIN takes more than a century.
- Easy PINs are refused: one digit repeated (111111), straight runs (123456, 987654) and repeated blocks (121212, 123123).

## Operations

- **Unlock with PIN.** The device key removes the outer layer, the PIN key removes the inner one, and the vault key opens the database. A failed tag check means a wrong PIN.
- **Unlock with fingerprint.** The system biometric prompt authorizes the biometric key, which unwraps the vault key.
- **Change PIN.** The vault key is unwrapped with the old PIN and wrapped again with a new salt. The database is not re-encrypted.
- **Lock.** The database is closed and the vault key is zeroed in memory.
- **Auto-lock.** "Immediately" locks as soon as the app leaves the screen. A delay locks that long after leaving. Time away is checked again on return and before every autofill request, so a phone that slept through the timer cannot hand out logins from a vault that should be locked. The vault never locks while the app is on screen; the delay starts only when you leave it. With "Immediately", the vault locks the moment the app leaves the screen for any reason, including when you open another app or turn the screen off.
- **Auto-lock "Never".** The open vault key is kept wrapped by a separate device key so the vault survives app restarts. That copy is deleted on lock and whenever another setting is chosen.
- **Wipe.** Deletes the database, the wrapped keys, the autofill index, all Keystore keys and the settings.

## Backup files

Backups are saved as `.hpass` files. Files from versions before 1.2.0 end in `.hpvault`; they hold the same content and restore the same way.

A backup leaves the phone, so it cannot use the device key. It has its own password of at least 6 characters.

The file holds the Argon2id parameters, a 32-byte salt, a 12-byte IV and the AES-256-GCM ciphertext of your categories and entries. Any change to the file makes the tag check fail, and the import is refused. The Argon2id settings stored in the file are checked against safe limits before anything is derived, so a tampered file cannot use up the phone's memory.

## Autofill

- Websites are matched by domain. An entry for `bank.com` is offered on `bank.com` and its subdomains, and never on `bank.com.evil.net`, `mybank.com` or a page that only mentions the bank's name.
- Sites that share a hosting address or a country suffix, such as `alice.blogspot.com` and `bob.blogspot.com`, or two names under `co.uk`, are treated as different owners, so a login saved for one is never offered on the other.
- A website address is trusted only when it comes from a known browser. Any app can label its own screens with a website, so inside other apps entries are matched by the app's exact package name.
- Suggestions appear only for an app or site that has at least one saved entry. Elsewhere HoldPass only offers to save a new password.
- While the vault is locked, the only suggestion is "Open HoldPass", and only where a saved entry exists. To know this without opening the vault, HoldPass keeps a small index of keyed hashes of each entry's site or app, made with the autofill index key. The index names no app or site, and copied off the phone it cannot be tested against guesses.
- A login you save while the vault is locked is kept encrypted with a key that never leaves the phone, and moves into the vault the next time you unlock. Until then, that app or site already shows "Open HoldPass".
- One-time codes and verification fields are never saved as passwords.
- Blank usernames or passwords are never filled, so they cannot erase what you typed.
- "Choose another account" fills only the entry you pick, that one time. Nothing is linked or saved, so later suggestions still come only from saved entries.
- Suggestions appear in the small list under the field, never in a sheet over the screen.

## Platform protections

- The only network use is an anonymous request to the public GitHub releases API to check for updates (at most once a day, after midday or right after an install, backup or restore, and when you tap "Check for updates"), plus the download when you choose to update. Nothing about you or your vault is sent. Automatic checks can be turned off.
- Updates go through Android's package installer, which accepts them only if they carry the same signature as the installed app.
- No analytics, ads or crash reporting.
- System backup is off, and the app's data is excluded from cloud backup and device transfer.
- Screenshots and screen recording are blocked by default, including on the PIN screens (toggle in Settings).
- Copied secrets are marked as sensitive and cleared after the delay you choose. The clipboard is first replaced with an empty clip, so keyboards with a "recently copied" suggestion drop it too. An exact system alarm repeats the clear on time if the phone slept, Android paused the app in the background, or the app was closed. Only something you copied later while HoldPass is open is left in place.
- On the account page, a password you reveal, or notes you marked as hidden, go back to dots after 7 seconds and whenever you leave the app.

## What HoldPass protects against

- Someone who picks up your phone while the vault is locked.
- A copy of the app's files taken off the phone.
- A stolen backup file without its password.
- Look-alike websites and apps trying to get a saved login through autofill.

## What it cannot protect against

- A rooted or compromised phone, malware with accessibility or screen-reading access, or a keylogger. On a rooted phone, the device key can be used by an attacker, and protection falls back to Argon2id and the PIN.
- Someone watching you enter your PIN.
- A weak backup password.
- Text shown on screen, which the system keeps in memory in a form that cannot be reliably wiped.

## Recovery

There is none. The PIN is never stored, and the device key cannot leave the phone. If you forget the PIN, or lose or reset the phone, the vault can only be restored from a backup file and its password.
