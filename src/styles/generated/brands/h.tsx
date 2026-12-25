import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HackerNewsIconDefault,
  HackerNewsSquareIconDefault,
  HackerrankIconDefault,
  HashnodeIconDefault,
  HipsIconDefault,
  HireAHelperIconDefault,
  HiveIconDefault,
  HooliIconDefault,
  HornbillIconDefault,
  HotjarIconDefault,
  HouzzIconDefault,
  Html5IconDefault,
  HubspotIconDefault,
  HuggingFaceIconDefault,
} from "../../../icons/static/brands/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HackerNewsVariants = {
  "default": HackerNewsIconDefault,
};

export const HackerNewsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HackerNewsVariants[variant as keyof typeof HackerNewsVariants]
      ?? HackerNewsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HackerNewsIcon instead. */
export { HackerNewsIcon as HackerNews };

const HackerNewsSquareVariants = {
  "default": HackerNewsSquareIconDefault,
};

export const HackerNewsSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HackerNewsSquareVariants[variant as keyof typeof HackerNewsSquareVariants]
      ?? HackerNewsSquareVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HackerNewsSquareIcon instead. */
export { HackerNewsSquareIcon as HackerNewsSquare };

const HackerrankVariants = {
  "default": HackerrankIconDefault,
};

export const HackerrankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HackerrankVariants[variant as keyof typeof HackerrankVariants]
      ?? HackerrankVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HackerrankIcon instead. */
export { HackerrankIcon as Hackerrank };

const HashnodeVariants = {
  "default": HashnodeIconDefault,
};

export const HashnodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HashnodeVariants[variant as keyof typeof HashnodeVariants]
      ?? HashnodeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HashnodeIcon instead. */
export { HashnodeIcon as Hashnode };

const HipsVariants = {
  "default": HipsIconDefault,
};

export const HipsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HipsVariants[variant as keyof typeof HipsVariants]
      ?? HipsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HipsIcon instead. */
export { HipsIcon as Hips };

const HireAHelperVariants = {
  "default": HireAHelperIconDefault,
};

export const HireAHelperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HireAHelperVariants[variant as keyof typeof HireAHelperVariants]
      ?? HireAHelperVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HireAHelperIcon instead. */
export { HireAHelperIcon as HireAHelper };

const HiveVariants = {
  "default": HiveIconDefault,
};

export const HiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HiveVariants[variant as keyof typeof HiveVariants]
      ?? HiveVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HiveIcon instead. */
export { HiveIcon as Hive };

const HooliVariants = {
  "default": HooliIconDefault,
};

export const HooliIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HooliVariants[variant as keyof typeof HooliVariants]
      ?? HooliVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HooliIcon instead. */
export { HooliIcon as Hooli };

const HornbillVariants = {
  "default": HornbillIconDefault,
};

export const HornbillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HornbillVariants[variant as keyof typeof HornbillVariants]
      ?? HornbillVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HornbillIcon instead. */
export { HornbillIcon as Hornbill };

const HotjarVariants = {
  "default": HotjarIconDefault,
};

export const HotjarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HotjarVariants[variant as keyof typeof HotjarVariants]
      ?? HotjarVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HotjarIcon instead. */
export { HotjarIcon as Hotjar };

const HouzzVariants = {
  "default": HouzzIconDefault,
};

export const HouzzIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouzzVariants[variant as keyof typeof HouzzVariants]
      ?? HouzzVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouzzIcon instead. */
export { HouzzIcon as Houzz };

const Html5Variants = {
  "default": Html5IconDefault,
};

export const Html5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Html5Variants[variant as keyof typeof Html5Variants]
      ?? Html5Variants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Html5Icon instead. */
export { Html5Icon as Html5 };

const HubspotVariants = {
  "default": HubspotIconDefault,
};

export const HubspotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HubspotVariants[variant as keyof typeof HubspotVariants]
      ?? HubspotVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HubspotIcon instead. */
export { HubspotIcon as Hubspot };

const HuggingFaceVariants = {
  "default": HuggingFaceIconDefault,
};

export const HuggingFaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HuggingFaceVariants[variant as keyof typeof HuggingFaceVariants]
      ?? HuggingFaceVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HuggingFaceIcon instead. */
export { HuggingFaceIcon as HuggingFace };
