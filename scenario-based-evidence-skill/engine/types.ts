import type { Expect, Page } from "@playwright/test";

export type Config = {
  readonly name: string;
  readonly logo?: string;
  readonly install?: string;
  readonly build?: string;
  readonly test?: string;
  readonly start: string;
  readonly reset?: string;
  readonly path?: string;
  readonly ready: string;
  readonly source: readonly string[];
  readonly firstVersion?: string;
  readonly workers?: number;
};

export type Tools = { readonly page: Page; readonly expect: Expect };

export type Scenario = {
  readonly id: string;
  readonly file: string;
  readonly title: string;
  readonly steps: string;
  readonly focus?: string;
  readonly viewport?: { readonly width: number; readonly height: number };
  readonly timezoneId?: string;
  readonly permissions?: readonly string[];
  readonly fullSpeed?: boolean;
  readonly run: (tools: Tools) => Promise<unknown>;
  readonly check: (tools: Tools, result: unknown) => Promise<void>;
};

export type Bug = {
  readonly scenario: string;
  readonly kind: string;
  readonly summary: string;
  readonly failure: string;
  readonly changes?: readonly string[];
  readonly fix?: string;
};

export type Project = {
  readonly root: string;
  readonly config: Config;
  readonly scenarios: readonly Scenario[];
  readonly bugs: readonly Bug[];
};

export type Status = "passed" | "failed" | "broken";
export type Result = { readonly status: Status; readonly observed: string };
export type Recording = Result & { readonly screenshot: string; readonly video: string };
export type Side = Recording & { readonly sha: string; readonly tests?: string };

export type BugEvidence = {
  readonly bug: Bug;
  readonly scenario: Scenario;
  readonly source: string;
  readonly base: Side;
  readonly fixed?: { readonly head: Side; readonly patch: string };
};

export type ScenarioRow = { readonly id: string; readonly title: string; readonly first?: Status; readonly last: Status };
