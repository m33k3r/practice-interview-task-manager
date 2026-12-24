import { it, expect } from "vitest";
import * as domain from "./domain";
it("labels unfinished tasks", () => expect(domain.label(false)).toBe("Open"));
