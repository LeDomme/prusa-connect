### Added

- Cameras that receive images can declare their minimum image interval with the optional min_interval setting. The Cameras tab displays this value when it is set.
- `GET /api/v1/devices` takes `sort=camera`, which lists first the printers that have a camera the caller may see and orders each group by name. With `order=desc` the printers without a camera come first.
- [sdk] A module draws controls over the picture of a camera of a type it offers with the slot `camera-overlay`, wherever the core draws the picture. It is handed the camera's name, and only the module that offers the camera's type is drawn there.
- The Printers page sorts by Cameras first, which lists the printers with a camera first over every page. Each page keeps a printer's cameras together in the grid.
- On a printer's Now and Cameras tabs, F opens the camera in full screen and closes it, and Space starts or stops its live view. With several cameras the keys act on the one under the pointer. They also work in the full screen view of the Printers page and the dashboard.

### Changed

- The Cameras view groups a printer's cameras under one name and print progress, with playback, fullscreen controls and a link to each camera detail.
- Cards hide the sort control when no choices are available.
- Print percentages appear beside the job filename in the shared footer. Camera previews have no bottom name strip.
- The Now tab and dashboard camera cards share the same camera workspace. Now shows the selected camera name above its picture.
- A camera problem indicator opens all known causes and leaves healthy cameras unmarked.
- Camera settings open within the frame and keep supported module controls available in the fullscreen workspace.
- The Add camera dialog starts with the camera type and shows only the connection fields that type needs. It keeps the current printer, labels the input Name and places Add camera below the empty list message.

### Fixed

- A tooltip shows above an open popover or dialog. Before, an open popover covered the name of the control under the pointer.
