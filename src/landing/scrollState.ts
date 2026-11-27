import { motionValue } from "framer-motion";

export const scrollProgress = motionValue(0);
export const scrollVelocity = motionValue(0);
export const scrollRaw = motionValue(0);
export const heroDistance = motionValue(0);

export type LayerId = "interface" | "api" | "database" | "ai";
/** What is on screen and which layers it is built from; null at the intro and end. */
export type Focus = { name: string; note: string; uses: LayerId[] };
export const focus = motionValue<Focus | null>(null);
