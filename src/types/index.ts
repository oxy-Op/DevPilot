export interface SSHConfig {
  host: string;
  port?: number | undefined;
  username: string;
  password?: string | undefined;
  privateKeyPath?: string | undefined;
  passphrase?: string | undefined;
}

export interface VPSService {
  name: string;
  install: boolean;
  config?: Record<string, unknown>;
}

export interface VPSInitConfig {
  ssh: SSHConfig;
  services: {
    nodejs?: VPSService;
    pm2?: VPSService;
    rust?: VPSService;
    nginx?: VPSService;
    redis?: VPSService;
  };
  nginx?: {
    domain: string;
    port: number;
    ssl: boolean;
  };
  github?: {
    repoUrl: string;
    deployPath: string;
  };
}

export interface CommandResult {
  success: boolean;
  stdout: string;
  stderr: string;
  exitCode: number;
}

export interface DeployKey {
  publicKey: string;
  privateKey: string;
  fingerprint: string;
}

export interface GitHubAction {
  name: string;
  content: string;
  path: string;
}

export type LogLevel = 'error' | 'warn' | 'info' | 'debug';

export interface Logger {
  error(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  info(message: string, meta?: Record<string, unknown>): void;
  debug(message: string, meta?: Record<string, unknown>): void;
}
