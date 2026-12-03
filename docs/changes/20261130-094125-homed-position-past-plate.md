### Changed
- The Controls tab steps 10 mm at a time unless another step is chosen. A 1 mm step barely shows on a printer.

### Fixed
- The Controls tab no longer turns its axis controls off when the printer stands just past the build plate. A step from there goes back toward the plate by its own size, never further out.
- The Controls tab no longer holds every control when the printer reports a height between two steps of the Z slider. An MK4 does that after Home, and a reload did not free the controls.
- The nozzle on the Controls tab's build plate is drawn where it stands on the grid, and on the plate's edge when it stands past it. It used to sit inside a smaller, squashed area and was missing past the plate.
