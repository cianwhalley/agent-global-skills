/**
 * Laptop-only Workspace admin token and the shared GCP client.
 * Mac Keychain. Never print the values. Never write the client JSON to disk.
 * Never copy the admin token to Silas or Agent Vault.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, unlinkSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';

export const ADMIN_SERVICE = 'google-oauth.workspace-admin';
export const ADMIN_ACCOUNT = 'token-json';
export const CLIENT_SERVICE = 'google-oauth.workspace-client';
export const CLIENT_ACCOUNT = 'installed-json';

const DISK_TOKEN = resolve(
  homedir(),
  '.config/claude-skills/credentials/connected-tutors-workspace-admin-token.json',
);

function decodeKeychainPassword(raw) {
  const text = raw.trim();
  if (!text) throw new Error('empty keychain password');
  if (text.startsWith('{') || text.startsWith('[')) return text;
  return Buffer.from(text, 'hex').toString('utf8');
}

export function readKeychain(service, account) {
  const raw = execFileSync(
    'security',
    ['find-generic-password', '-s', service, '-a', account, '-w'],
    { encoding: 'utf8' },
  );
  return decodeKeychainPassword(raw);
}

export function writeKeychain(service, account, value) {
  execFileSync(
    'security',
    [
      'add-generic-password',
      '-U',
      '-s',
      service,
      '-a',
      account,
      '-l',
      service,
      '-w',
      value,
    ],
    { stdio: 'ignore' },
  );
}

export function readWorkspaceClient() {
  const data = JSON.parse(readKeychain(CLIENT_SERVICE, CLIENT_ACCOUNT));
  const client = data.installed ?? data.web ?? data;
  if (!client.client_id || !client.client_secret) {
    throw new Error('Workspace OAuth client in Keychain is missing client_id or client_secret');
  }
  return client;
}

export function readAdminToken() {
  return JSON.parse(readKeychain(ADMIN_SERVICE, ADMIN_ACCOUNT));
}

export function writeAdminToken(token) {
  writeKeychain(ADMIN_SERVICE, ADMIN_ACCOUNT, `${JSON.stringify(token, null, 2)}\n`);
  if (existsSync(DISK_TOKEN)) unlinkSync(DISK_TOKEN);
}

/** Keychain first. One-time move off the old disk file, then delete that file. */
export function loadAdminToken() {
  try {
    return readAdminToken();
  } catch {
    if (!existsSync(DISK_TOKEN)) {
      throw new Error(
        'Workspace admin token is not in the Mac keychain. Re-auth: node ~/.claude/skills/google-workspace/scripts/auth-workspace-admin.mjs --listen',
      );
    }
    const token = JSON.parse(readFileSync(DISK_TOKEN, 'utf8'));
    writeAdminToken(token);
    return token;
  }
}
