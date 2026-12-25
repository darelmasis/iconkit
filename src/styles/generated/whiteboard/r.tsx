import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RadioIconSemibold,
  RectangleIconSemibold,
  RectangleCodeIconSemibold,
  RectanglePortraitIconSemibold,
  RectangleTallIconSemibold,
  RectangleWideIconSemibold,
  RocketLaunchIconSemibold,
} from "../../../icons/static/whiteboard/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RadioVariants = {
  "semibold": RadioIconSemibold,
};

export const RadioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RadioVariants[variant as keyof typeof RadioVariants]
      ?? RadioVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RadioIcon instead. */
export { RadioIcon as Radio };

const RectangleVariants = {
  "semibold": RectangleIconSemibold,
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVariants[variant as keyof typeof RectangleVariants]
      ?? RectangleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIcon instead. */
export { RectangleIcon as Rectangle };

const RectangleCodeVariants = {
  "semibold": RectangleCodeIconSemibold,
};

export const RectangleCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleCodeVariants[variant as keyof typeof RectangleCodeVariants]
      ?? RectangleCodeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleCodeIcon instead. */
export { RectangleCodeIcon as RectangleCode };

const RectanglePortraitVariants = {
  "semibold": RectanglePortraitIconSemibold,
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePortraitVariants[variant as keyof typeof RectanglePortraitVariants]
      ?? RectanglePortraitVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePortraitIcon instead. */
export { RectanglePortraitIcon as RectanglePortrait };

const RectangleTallVariants = {
  "semibold": RectangleTallIconSemibold,
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTallVariants[variant as keyof typeof RectangleTallVariants]
      ?? RectangleTallVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTallIcon instead. */
export { RectangleTallIcon as RectangleTall };

const RectangleWideVariants = {
  "semibold": RectangleWideIconSemibold,
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleWideVariants[variant as keyof typeof RectangleWideVariants]
      ?? RectangleWideVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleWideIcon instead. */
export { RectangleWideIcon as RectangleWide };

const RocketLaunchVariants = {
  "semibold": RocketLaunchIconSemibold,
};

export const RocketLaunchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RocketLaunchVariants[variant as keyof typeof RocketLaunchVariants]
      ?? RocketLaunchVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RocketLaunchIcon instead. */
export { RocketLaunchIcon as RocketLaunch };
