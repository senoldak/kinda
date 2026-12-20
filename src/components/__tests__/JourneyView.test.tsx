// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createInitialState } from '../../lib/defaults';
import { exportStateJson } from '../../lib/storage';
import { JourneyView } from '../JourneyView';

function createMockFile(content: string, name = 'backup.json'): File {
  const file = new File([content], name, { type: 'application/json' });
  Object.defineProperty(file, 'text', {
    value: async () => content,
  });
  return file;
}

describe('JourneyView backup import & validation', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('imports a valid v2 backup and notifies success', async () => {
    const state = createInitialState();
    state.settings.lang = 'tr';
    const imported = createInitialState();
    imported.settings.sound = true;

    const onImportState = vi.fn();
    const onNotify = vi.fn();

    const { container } = render(
      <JourneyView
        state={state}
        onImportState={onImportState}
        onNotify={onNotify}
        onOpenDay={() => {}}
      />,
    );

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(input).toBeTruthy();

    const file = createMockFile(exportStateJson(imported));
    Object.defineProperty(input, 'files', { value: [file], configurable: true });
    fireEvent.change(input);

    await waitFor(() => {
      expect(onImportState).toHaveBeenCalledTimes(1);
      expect(onImportState.mock.calls[0]![0].settings.sound).toBe(true);
      expect(onNotify).toHaveBeenCalledWith('Yedek başarıyla yüklendi');
    });
  });

  it('rejects malformed JSON backup and shows an error toast without mutating state', async () => {
    const state = createInitialState();
    state.settings.lang = 'tr';

    const onImportState = vi.fn();
    const onNotify = vi.fn();

    const { container } = render(
      <JourneyView
        state={state}
        onImportState={onImportState}
        onNotify={onNotify}
        onOpenDay={() => {}}
      />,
    );

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const badFile = createMockFile('{"version":1,"days":{"__proto__":{}}}');
    Object.defineProperty(input, 'files', { value: [badFile], configurable: true });
    fireEvent.change(input);

    await waitFor(() => {
      expect(onImportState).not.toHaveBeenCalled();
      expect(onNotify).toHaveBeenCalledWith('Geçersiz veya bozuk yedek dosyası');
    });
  });
});
