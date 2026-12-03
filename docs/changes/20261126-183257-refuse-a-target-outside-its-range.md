### Fixed

- A temperature target typed outside what the printer allows is refused with a message, such as "At most 55°C" for a CORE One chamber. Set on the nozzle, bed and chamber targets waits for a figure in range instead of lowering it to the limit and reporting the change as done.
- A speed, flow, chamber fan or chamber light figure typed outside its range is refused with a message, such as "At most 200%", and nothing is sent. Enter or leaving the field no longer sends the nearest end of the range in its place.
