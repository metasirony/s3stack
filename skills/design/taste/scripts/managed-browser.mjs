// CDP transport for existing Taste checks, executed under Executor Agent Browser.
// No browser executable, debug port, profile, or credential is opened here.
import { randomUUID } from 'node:crypto';

export const isManagedBrowser = process.env.TASTE_MANAGED_BROWSER === '1' && typeof process.send === 'function';
const awaitingReplies = new Set();
const updateChannelRef = () => {
  if (awaitingReplies.size) process.channel?.ref();
  else process.channel?.unref();
};
export function managedBrowserUrl() {
  if (!isManagedBrowser) throw new Error('Run this check through run-in-agent-browser.mjs inside the configured Agent Browser session.');
  return 'taste-managed://browser';
}

export function relayBrowserChild(child) {
  if (!isManagedBrowser) throw new Error('Browser checks require the managed Agent Browser runner.');
  const up = message => {
    if (message?.kind?.startsWith('taste-browser:') && process.connected) process.send(message);
  };
  const down = message => {
    if (message?.kind === 'taste-browser:message' && child.connected) child.send(message);
  };
  child.on('message', up);
  process.on('message', down);
  process.channel?.unref();
  child.once('close', () => { child.off('message', up); process.off('message', down); });
}

if (isManagedBrowser) {
  // Forked checkers must exit when their own work completes, even with IPC open.
  process.channel?.unref();
  globalThis.WebSocket = class ManagedBrowserSocket extends EventTarget {
    static OPEN = 1;
    static CLOSED = 3;
    readyState = 0;
    constructor(url) {
      super();
      if (url !== managedBrowserUrl()) throw new Error('The managed transport accepts only its configured browser session.');
      this.socketId = randomUUID();
      this.receive = message => {
        if (message?.kind !== 'taste-browser:message' || message.socketId !== this.socketId) return;
        if (message.message?.id) awaitingReplies.delete(`${this.socketId}:${message.message.id}`);
        const event = new MessageEvent('message', { data: JSON.stringify(message.message) });
        this.dispatchEvent(event);
        this.onmessage?.(event);
        updateChannelRef();
      };
      process.on('message', this.receive);
      updateChannelRef();
      setImmediate(() => {
        this.readyState = 1;
        const event = new Event('open');
        this.dispatchEvent(event);
        this.onopen?.(event);
      });
    }
    send(text) {
      if (!process.connected || this.readyState !== 1) throw new Error('Managed browser transport disconnected.');
      const message = JSON.parse(text);
      awaitingReplies.add(`${this.socketId}:${message.id}`);
      updateChannelRef();
      process.send({ kind: 'taste-browser:request', socketId: this.socketId, message });
    }
    close() {
      if (this.readyState === 3) return;
      this.readyState = 3;
      process.off('message', this.receive);
      for (const key of awaitingReplies) if (key.startsWith(this.socketId + ':')) awaitingReplies.delete(key);
      updateChannelRef();
      if (process.connected) process.send({ kind: 'taste-browser:close', socketId: this.socketId });
      const event = new Event('close');
      this.dispatchEvent(event);
      this.onclose?.(event);
    }
  };
}
