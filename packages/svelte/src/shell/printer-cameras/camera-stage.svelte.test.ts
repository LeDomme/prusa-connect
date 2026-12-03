import { describe, expect, it, onTestFinished } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import CameraStage from './camera-stage.svelte';
import { listingOf, picturesOf, PRINTER } from './cameras.fixtures';
import { expectNoViolations } from '../../test/axe';

const camera = listingOf()[0]!;
const props = {
  camera,
  pictures: picturesOf(camera),
  alt: camera.name,
  overview: true,
  declared: undefined,
  deviceId: PRINTER,
  writable: false,
  busy: false,
  onSave: () => undefined,
};

describe('camera overview workspace', () => {
  it('keeps advanced settings out of the overview and offers its detail action', async () => {
    let opened = 0;
    const { container } = await render(CameraStage, {
      props: {
        ...props,
        onOpenDetail: () => {
          opened++;
        },
      },
    });
    expect(
      container.querySelector('[data-camera-generic-settings]'),
    ).toBeNull();
    await page.getByRole('button', { name: 'Open camera details' }).click();
    expect(opened).toBe(1);
    await expectNoViolations(container);
  });

  it('opens complete settings in fullscreen and returns playing state and focus', async () => {
    await render(CameraStage, { props });
    await page.getByRole('button', { name: 'Play bed-cam live' }).click();
    await page
      .getByRole('button', { name: 'Full screen', exact: true })
      .click();
    const dialog = page.getByRole('dialog', { name: 'bed-cam' });
    await expect.element(dialog).toBeVisible();
    await expect
      .element(dialog.getByRole('button', { name: 'Stop bed-cam' }))
      .toBeVisible();
    await dialog.getByRole('button', { name: 'Camera settings' }).click();
    await expect
      .element(page.getByRole('dialog', { name: 'Camera settings' }))
      .toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(dialog).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(dialog).not.toBeInTheDocument();
    await expect
      .element(page.getByRole('button', { name: 'Stop bed-cam' }))
      .toBeVisible();
    await expect
      .element(page.getByRole('button', { name: 'Full screen', exact: true }))
      .toHaveFocus();
  });
});

it('keeps the bottom of settings reachable in a narrow fullscreen workspace', async () => {
  await page.viewport(320, 568);
  onTestFinished(() => page.viewport(414, 896));
  await render(CameraStage, { props });
  await page.getByRole('button', { name: 'Full screen', exact: true }).click();
  const workspace = page
    .getByRole('dialog', { name: 'bed-cam', exact: true })
    .element();
  await page.getByRole('button', { name: 'Camera settings' }).click();
  const panel = page.getByRole('dialog', { name: 'Camera settings' }).element();
  workspace.scrollTop = workspace.scrollHeight;
  await expect
    .poll(() => panel.getBoundingClientRect().bottom)
    .toBeLessThanOrEqual(innerHeight + 1);
  await userEvent.keyboard('{Escape}');
  await userEvent.keyboard('{Escape}');
  await expect
    .element(page.getByRole('button', { name: 'Full screen', exact: true }))
    .toHaveFocus();
});

it('opens camera problems and restores focus on Escape', async () => {
  await render(CameraStage, {
    props: { ...props, camera: { ...camera, serving: false } },
  });
  const trigger = page.getByRole('button', { name: 'Camera problems · error' });
  await expect.element(trigger).toBeVisible();
  await trigger.click();
  await expect
    .element(
      page.getByRole('listitem').filter({ hasText: 'Camera unavailable' }),
    )
    .toBeVisible();
  await expectNoViolations(document.body);
  await userEvent.keyboard('{Escape}');
  await expect
    .element(
      page.getByRole('listitem').filter({ hasText: 'Camera unavailable' }),
    )
    .not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});

describe('camera keys', () => {
  const second = { ...camera, name: 'rear-cam' };

  it('expands with F and plays with Space on the only camera that takes keys', async () => {
    await render(CameraStage, { props: { ...props, shortcuts: true } });
    await expect
      .element(page.getByRole('button', { name: 'Play bed-cam live' }))
      .toBeVisible();

    await userEvent.keyboard(' ');
    await expect
      .element(page.getByRole('button', { name: 'Stop bed-cam' }))
      .toBeVisible();

    await userEvent.keyboard('f');
    const dialog = page.getByRole('dialog', { name: 'bed-cam' });
    await expect.element(dialog).toBeVisible();
    await userEvent.keyboard(' ');
    await expect
      .element(dialog.getByRole('button', { name: 'Play bed-cam live' }))
      .toBeVisible();
    await userEvent.keyboard('f');
    await expect.element(dialog).not.toBeInTheDocument();
  });

  it('enters and leaves the browser full screen with F on a printer page', async () => {
    await render(CameraStage, {
      props: { ...props, overview: false, shortcuts: true },
    });
    await expect
      .element(page.getByRole('button', { name: 'Full screen', exact: true }))
      .toBeVisible();

    await userEvent.keyboard('f');
    await expect
      .poll(() => document.fullscreenElement?.getAttribute('data-part'))
      .toBe('camera-stage');
    await userEvent.keyboard('f');
    await expect.poll(() => document.fullscreenElement).toBe(null);
  });

  it('leaves the keys alone on a camera that does not take them', async () => {
    await render(CameraStage, { props });
    await userEvent.keyboard('f');
    expect(page.getByRole('dialog').elements()).toEqual([]);
  });

  it('leaves the keys to a text field', async () => {
    await render(CameraStage, { props: { ...props, shortcuts: true } });
    const field = document.createElement('input');
    field.setAttribute('aria-label', 'Note');
    document.body.append(field);
    onTestFinished(() => {
      field.remove();
    });
    field.focus();

    await userEvent.keyboard('f ');
    expect(page.getByRole('dialog').elements()).toEqual([]);
    expect(field.value).toBe('f ');
  });

  it('acts on the camera under the pointer when there are two', async () => {
    await render(CameraStage, { props: { ...props, shortcuts: true } });
    await render(CameraStage, {
      props: {
        ...props,
        shortcuts: true,
        camera: second,
        pictures: picturesOf(second),
        alt: second.name,
      },
    });
    await page.getByRole('img', { name: second.name }).hover();

    await userEvent.keyboard(' ');
    await expect
      .element(page.getByRole('button', { name: `Stop ${second.name}` }))
      .toBeVisible();
    await expect
      .element(page.getByRole('button', { name: 'Play bed-cam live' }))
      .toBeVisible();
  });
});
