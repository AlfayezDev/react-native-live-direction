import type { ReactNode } from 'react';

export type Direction = 'rtl' | 'ltr';

export declare function useLiveDirection(): Direction;

export declare function LiveDirectionProvider(props: { children?: ReactNode }): ReactNode;

/**
 * Typed as a passthrough because the underlying NativeTabs props differ between
 * expo-router SDK ranges. It accepts NativeTabsProps and forwards everything.
 */
export declare function LiveNativeTabs(props: Record<string, unknown>): ReactNode;
