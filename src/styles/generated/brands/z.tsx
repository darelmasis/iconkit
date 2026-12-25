import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ZhihuIconDefault,
  ZoomIconDefault,
  ZulipIconDefault,
} from "../../../icons/static/brands/z.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ZhihuVariants = {
  "default": ZhihuIconDefault,
};

export const ZhihuIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ZhihuVariants[variant as keyof typeof ZhihuVariants]
      ?? ZhihuVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ZhihuIcon instead. */
export { ZhihuIcon as Zhihu };

const ZoomVariants = {
  "default": ZoomIconDefault,
};

export const ZoomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ZoomVariants[variant as keyof typeof ZoomVariants]
      ?? ZoomVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ZoomIcon instead. */
export { ZoomIcon as Zoom };

const ZulipVariants = {
  "default": ZulipIconDefault,
};

export const ZulipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ZulipVariants[variant as keyof typeof ZulipVariants]
      ?? ZulipVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ZulipIcon instead. */
export { ZulipIcon as Zulip };
