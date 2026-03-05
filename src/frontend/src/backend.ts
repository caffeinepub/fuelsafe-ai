// Auto-generated stub — no Motoko canister for this frontend-only app
import type { Identity } from "@icp-sdk/core/agent";
import type { HttpAgent } from "@icp-sdk/core/agent";

export interface ExternalBlob {
  getBytes: () => Promise<Uint8Array>;
  onProgress?: (percentage: number) => void;
}

export namespace ExternalBlob {
  export function fromURL(_url: string): ExternalBlob {
    return {
      getBytes: async () => new Uint8Array(),
    };
  }
}

export interface backendInterface {
  _initializeAccessControlWithSecret: (token: string) => Promise<void>;
}

export interface CreateActorOptions {
  agentOptions?: {
    identity?: Identity | Promise<Identity>;
    host?: string;
  };
  agent?: HttpAgent;
  processError?: (e: unknown) => never;
}

export function createActor(
  _canisterId: string,
  _uploadFile: (_file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (_bytes: Uint8Array) => Promise<ExternalBlob>,
  _options?: CreateActorOptions,
): backendInterface {
  return {
    _initializeAccessControlWithSecret: async (_token: string) => {
      // stub
    },
  };
}
