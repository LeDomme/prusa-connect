import type { PairedCamera, Status } from './api';
import { cardStatusHealthy, storageOf } from './storage';
export interface CameraProblem {
  id: string;
  severity: 'error' | 'warning';
  key: string;
}
export const cameraProblems = (
  camera: PairedCamera | undefined,
  module: Status | undefined,
  readFailed: boolean,
): CameraProblem[] => {
  const problems: CameraProblem[] = [];
  const add = (
    id: string,
    severity: 'error' | 'warning',
    key: string,
  ): void => {
    problems.push({ id, severity, key });
  };
  if (readFailed) add('buddy-read', 'warning', 'buddy3d.problemStatus');
  if (module && (!module.ready || !module.listening || module.problem))
    add('buddy-module', 'error', 'buddy3d.problemModule');
  if (!camera) return problems;
  if (!camera.bound) add('buddy-pairing', 'warning', 'buddy3d.problemPairing');
  else if (!camera.connected) add('buddy-offline', 'error', 'buddy3d.offline');
  if (camera.problem) add('buddy-picture', 'error', 'buddy3d.problemPicture');
  if (!camera.connected) return problems;
  const storage = storageOf(camera);
  const recording = camera.status?.timelapse === true;
  const severity = recording ? 'error' : 'warning';
  if (!storage.card)
    add('buddy-sd-unknown', 'warning', 'buddy3d.sdUnavailable');
  else if (!storage.card.detected)
    add('buddy-sd-missing', severity, 'buddy3d.sdMissing');
  else {
    if (storage.card.status && !cardStatusHealthy(storage.card.status))
      add('buddy-sd-error', severity, 'buddy3d.sdCheck');
    if (storage.free === 0) add('buddy-sd-full', severity, 'buddy3d.sdFull');
    else if (storage.low) add('buddy-sd-low', 'warning', 'buddy3d.sdLow');
    if (storage.free === undefined || storage.total === undefined)
      add('buddy-sd-capacity', 'warning', 'buddy3d.spaceUnknown');
  }
  return problems;
};
