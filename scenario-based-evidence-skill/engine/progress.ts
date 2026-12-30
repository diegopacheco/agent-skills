export type Progress = {
  readonly now: (text: string) => void;
  readonly done: (text: string) => void;
  readonly stop: () => void;
};

const REPEAT_MS = 10_000;

export function startProgress(total: number): Progress {
  let step = 0;
  let current = "starting";
  const print = (text: string) => process.stdout.write(`Progress ${step}/${total}: ${text}\n`);
  const timer = setInterval(() => print(`still on ${current}`), REPEAT_MS);
  return {
    now: (text) => {
      current = text;
      print(text);
    },
    done: (text) => {
      step += 1;
      print(text);
    },
    stop: () => clearInterval(timer),
  };
}
