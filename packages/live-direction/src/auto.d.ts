import type { Direction } from './expo-router';

export type { Direction };

export type DirectionChangeEvent = {
  direction: Direction;
};

export declare function setDirection(direction: Direction): void;
export declare function getDirection(): Direction;
export declare function addDirectionListener(
  listener: (event: DirectionChangeEvent) => void
): { remove: () => void };
export declare function subscribe(listener: () => void): () => void;
