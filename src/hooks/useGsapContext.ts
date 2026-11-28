import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface ImportMetaEnv {
    readonly DEV: boolean;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

gsap.registerPlugin(ScrollTrigger);

interface MotionConditions {
  reduce: boolean;
  touch: boolean;
  small: boolean;
  desktop: boolean;
}

type MotionSetup = (scope: HTMLElement, conditions: MotionConditions) => void;

function useGsapContext(
  scopeRef: RefObject<HTMLElement>,
  setup: MotionSetup,
) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;

    if (!scope) {
      return;
    }

    let disposed = false;
    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    const context = gsap.context(() => {
      media = gsap.matchMedia(scope);
      media.add(
        {
          reduce: '(prefers-reduced-motion: reduce)',
          touch: '(hover: none), (pointer: coarse)',
          small: '(max-width: 767px)',
          desktop: '(min-width: 768px)',
        },
        (matchContext) => {
          const matches = matchContext.conditions;
          const conditions: MotionConditions = {
            reduce: Boolean(matches?.reduce),
            touch: Boolean(matches?.touch),
            small: Boolean(matches?.small),
            desktop: Boolean(matches?.desktop),
          };

          if (!conditions.reduce) {
            setup(scope, conditions);
          }
        },
      );
    }, scope);

    void document.fonts.ready.then(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      disposed = true;
      media?.revert();
      context.revert();
    };
  }, [scopeRef, setup]);
}

export default useGsapContext;
