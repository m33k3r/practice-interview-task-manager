export type Task = { id: number; title: string; owner: string; done: boolean };
export const label = (done: boolean) => (done ? "Done" : "Open");
