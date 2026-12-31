import {observable, runInAction} from 'mobx';

// Deliberately never persisted. A download already handed to iOS may finish.
export const catalogAccess = observable.box(false);
export function setCatalogAccess(value: boolean) {
  runInAction(() => catalogAccess.set(value));
}

export function catalogURL(address: string, method = 'GET'): string {
  const denied = new Error(
    'Offline. Enable Hugging Face in Models for downloads.',
  );
  if (!catalogAccess.get() || !['GET', 'HEAD'].includes(method.toUpperCase()))
    throw denied;
  const url = new URL(address);
  if (
    url.protocol !== 'https:' ||
    url.port ||
    url.username ||
    url.password ||
    !(
      url.hostname === 'huggingface.co' ||
      url.hostname.endsWith('.huggingface.co') ||
      url.hostname === 'hf.co' ||
      url.hostname.endsWith('.hf.co')
    )
  )
    throw denied;
  return address;
}

export function installNetworkPolicy() {
  const original = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (
    this: XMLHttpRequest,
    method: string,
    url: string | URL,
    ...rest: unknown[]
  ) {
    catalogURL(String(url), method);
    return Reflect.apply(original, this, [method, url, ...rest]);
  };
  const request = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const isRequest = typeof input === 'object' && 'url' in input;
    catalogURL(
      isRequest ? input.url : String(input),
      init?.method ?? (isRequest ? input.method : 'GET'),
    );
    return request(input, init);
  };
}
