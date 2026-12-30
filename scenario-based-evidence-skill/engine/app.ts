import { mkdir, mkdtemp, realpath } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ownDirectory, runCommand, type Service, startService } from "./processes.ts";
import type { Project } from "./types.ts";

export type App = {
  readonly url: string;
  readonly directory: string;
  readonly tests?: string;
  readonly fresh: () => Promise<void>;
  readonly close: () => Promise<void>;
};

type Options = { readonly copy: (target: string) => Promise<void>; readonly withTests?: boolean };

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, () => {
      const address = server.address();
      server.close(() => (address && typeof address === "object" ? resolve(address.port) : reject(new Error("no free port"))));
    });
  });
}

export async function openApp({ root, config }: Project, { copy, withTests }: Options): Promise<App> {
  const temporary = await realpath(await mkdtemp(join(tmpdir(), "evidence-")));
  const removeTemporary = ownDirectory(temporary);
  const directory = join(temporary, "app");
  let service: Service | undefined;

  const close = async () => {
    await service?.stop();
    removeTemporary();
  };

  try {
    const port = await freePort();
    const url = `http://localhost:${port}`;
    const place = { cwd: directory, env: { PORT: String(port), APP_ROOT: root } };
    await mkdir(directory);
    await copy(directory);
    if (config.install) await runCommand(config.install, place);
    if (config.build) await runCommand(config.build, place);
    const tests = withTests && config.test ? await runCommand(config.test, place) : undefined;

    const fresh = async () => {
      if (service && !config.reset) return;
      await service?.stop();
      service = undefined;
      if (config.reset) await runCommand(config.reset, place);
      service = await startService(config.start, url, place);
    };
    return { url, directory, ...(tests !== undefined && { tests }), fresh, close };
  } catch (error) {
    await close();
    throw error;
  }
}
