### Changed
- The `starting` log line names the configuration file by its absolute path in `config=`, so the path to pass to `-config` can be copied from it.

### Fixed
- `admin list`, `admin reset-password` and `registrations` stop and print the absolute path of the database when it does not exist, instead of creating an empty one and reporting no accounts or registrations. They also say which configuration they read, and `admin list` with no accounts and `admin reset-password` with an unknown username name the database.
