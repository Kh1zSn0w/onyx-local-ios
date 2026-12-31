import 'react-native-url-polyfill/auto';
import {catalogURL, setCatalogAccess, installNetworkPolicy} from '../network';
import {onyxColors} from '../palettes';
afterEach(() => setCatalogAccess(false));
const hub = 'https://huggingface.co/api/models?search=gguf';
test('offline on first launch and again after switching back', () => {
  expect(() => catalogURL(hub)).toThrow();
  setCatalogAccess(true);
  expect(catalogURL(hub)).toBe(hub);
  setCatalogAccess(false);
  expect(() => catalogURL(hub)).toThrow();
});
test.each([
  'http://huggingface.co',
  'https://example.com',
  'https://huggingface.co.example.org',
  'https://user@huggingface.co',
  'https://huggingface.co:8443',
  'file:///tmp',
  'https://api.openai.com/v1/chat/completions',
])('blocks %s with catalog on', url => {
  setCatalogAccess(true);
  expect(() => catalogURL(url)).toThrow();
});
test('allows file metadata and prohibits writes', () => {
  setCatalogAccess(true);
  expect(catalogURL(hub, 'HEAD')).toEqual(hub);
  expect(() => catalogURL(hub, 'POST')).toThrow();
});
test('blocks fetch and XHR before dispatch', async () => {
  const request = globalThis.fetch;
  const xhr = globalThis.XMLHttpRequest;
  const transport = jest.fn();
  globalThis.XMLHttpRequest = class {
    open(...args: unknown[]) {
      transport(...args);
    }
  } as unknown as typeof XMLHttpRequest;
  const send = jest.fn();
  try {
    globalThis.fetch = send;
    installNetworkPolicy();
    await expect(fetch(hub)).rejects.toThrow();
    expect(() => new XMLHttpRequest().open('GET', hub)).toThrow();
    setCatalogAccess(true);
    await expect(fetch(hub, {method: 'POST'})).rejects.toThrow();
    expect(send).not.toHaveBeenCalled();
    expect(transport).not.toHaveBeenCalled();
    new XMLHttpRequest().open('GET', hub);
    expect(transport).toHaveBeenCalledTimes(1);
    await fetch(hub);
    expect(send).toHaveBeenCalledTimes(1);
  } finally {
    globalThis.fetch = request;
    globalThis.XMLHttpRequest = xhr;
  }
});
test('true black with three distinct surfaces', () => {
  expect(onyxColors('oled').background).toBe('#000000');
  expect(
    new Set([
      onyxColors('oled').background,
      onyxColors('charcoal').background,
      onyxColors('gray').background,
    ]).size,
  ).toBe(3);
});
