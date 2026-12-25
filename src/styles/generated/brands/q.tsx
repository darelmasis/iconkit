import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QqIconDefault,
  QuinscapeIconDefault,
  QuoraIconDefault,
} from "../../../icons/static/brands/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QqVariants = {
  "default": QqIconDefault,
};

export const QqIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QqVariants[variant as keyof typeof QqVariants]
      ?? QqVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QqIcon instead. */
export { QqIcon as Qq };

const QuinscapeVariants = {
  "default": QuinscapeIconDefault,
};

export const QuinscapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuinscapeVariants[variant as keyof typeof QuinscapeVariants]
      ?? QuinscapeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuinscapeIcon instead. */
export { QuinscapeIcon as Quinscape };

const QuoraVariants = {
  "default": QuoraIconDefault,
};

export const QuoraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuoraVariants[variant as keyof typeof QuoraVariants]
      ?? QuoraVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuoraIcon instead. */
export { QuoraIcon as Quora };
