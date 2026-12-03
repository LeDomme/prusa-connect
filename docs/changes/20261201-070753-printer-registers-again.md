### Security
- In printer connector mode `token` and `both`, a printer that already has a token and registers again gets a new code, which an operator approves. Before, a caller that knew a printer's fingerprint, shown as `unit_uid` by `GET /api/v1/devices`, could collect that printer's token from `/p/register`. A printer that was factory reset no longer gets its token back by itself, so approve its new code in the list of new printers.
- A printer connector in mode `none` or `fingerprint` writes a warning to the log at start, because a caller that knows a printer's fingerprint can connect as that printer there. The first-run wizard says the same beside the choice that admits every printer.

### Changed
- A server older than this version refuses to start on a database this version has opened, and says the database was migrated by a newer build. To go back to an older version, restore the backup taken before the upgrade.

### Added
- `GET /api/v1/registrations` and the `com.prusa.connect.device.registration.announced` event carry `replaces`, the id of the device a waiting printer is already on this server as. The Add a printer page warns that approving such a request takes away the access that printer has now.
- [sdk] `event.RegistrationAnnounced` has the field `Replaces`, so a struct converted to it needs that field too.

### Fixed
- A printer whose registration code ran out after 24 hours can register again. Before, `POST /p/register` answered 500 for that printer until the server restarted.
