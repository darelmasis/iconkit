import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RadioIconDuoSemibold,
  RadioIconFillSemibold,
  RadioIconSemibold,
  RectangleIconDuoSemibold,
  RectangleIconFillSemibold,
  RectangleIconSemibold,
  RectangleCodeIconDuoSemibold,
  RectangleCodeIconFillSemibold,
  RectangleCodeIconSemibold,
  RectanglePortraitIconDuoSemibold,
  RectanglePortraitIconFillSemibold,
  RectanglePortraitIconSemibold,
  RectangleTallIconDuoSemibold,
  RectangleTallIconFillSemibold,
  RectangleTallIconSemibold,
  RectangleWideIconDuoSemibold,
  RectangleWideIconFillSemibold,
  RectangleWideIconSemibold,
  RocketLaunchIconDuoSemibold,
  RocketLaunchIconFillSemibold,
  RocketLaunchIconSemibold,
} from "../../../icons/static/utility/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RadioVariants = {
  "duo-semibold": RadioIconDuoSemibold,
  "fill-semibold": RadioIconFillSemibold,
  "semibold": RadioIconSemibold,
};

export const RadioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RadioVariants[variant as keyof typeof RadioVariants]
      ?? RadioVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RadioIcon instead. */
export { RadioIcon as Radio };

const RectangleVariants = {
  "duo-semibold": RectangleIconDuoSemibold,
  "fill-semibold": RectangleIconFillSemibold,
  "semibold": RectangleIconSemibold,
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVariants[variant as keyof typeof RectangleVariants]
      ?? RectangleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIcon instead. */
export { RectangleIcon as Rectangle };

const RectangleCodeVariants = {
  "duo-semibold": RectangleCodeIconDuoSemibold,
  "fill-semibold": RectangleCodeIconFillSemibold,
  "semibold": RectangleCodeIconSemibold,
};

export const RectangleCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleCodeVariants[variant as keyof typeof RectangleCodeVariants]
      ?? RectangleCodeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleCodeIcon instead. */
export { RectangleCodeIcon as RectangleCode };

const RectanglePortraitVariants = {
  "duo-semibold": RectanglePortraitIconDuoSemibold,
  "fill-semibold": RectanglePortraitIconFillSemibold,
  "semibold": RectanglePortraitIconSemibold,
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePortraitVariants[variant as keyof typeof RectanglePortraitVariants]
      ?? RectanglePortraitVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePortraitIcon instead. */
export { RectanglePortraitIcon as RectanglePortrait };

const RectangleTallVariants = {
  "duo-semibold": RectangleTallIconDuoSemibold,
  "fill-semibold": RectangleTallIconFillSemibold,
  "semibold": RectangleTallIconSemibold,
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTallVariants[variant as keyof typeof RectangleTallVariants]
      ?? RectangleTallVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTallIcon instead. */
export { RectangleTallIcon as RectangleTall };

const RectangleWideVariants = {
  "duo-semibold": RectangleWideIconDuoSemibold,
  "fill-semibold": RectangleWideIconFillSemibold,
  "semibold": RectangleWideIconSemibold,
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleWideVariants[variant as keyof typeof RectangleWideVariants]
      ?? RectangleWideVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleWideIcon instead. */
export { RectangleWideIcon as RectangleWide };

const RocketLaunchVariants = {
  "duo-semibold": RocketLaunchIconDuoSemibold,
  "fill-semibold": RocketLaunchIconFillSemibold,
  "semibold": RocketLaunchIconSemibold,
};

export const RocketLaunchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RocketLaunchVariants[variant as keyof typeof RocketLaunchVariants]
      ?? RocketLaunchVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RocketLaunchIcon instead. */
export { RocketLaunchIcon as RocketLaunch };
