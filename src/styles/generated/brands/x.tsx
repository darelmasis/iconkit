import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  XTwitterIconDefault,
  XboxIconDefault,
  XingIconDefault,
  XmppIconDefault,
  XrpIconDefault,
  XrplIconDefault,
} from "../../../icons/static/brands/x.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const XTwitterVariants = {
  "default": XTwitterIconDefault,
};

export const XTwitterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XTwitterVariants[variant as keyof typeof XTwitterVariants]
      ?? XTwitterVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XTwitterIcon instead. */
export { XTwitterIcon as XTwitter };

const XboxVariants = {
  "default": XboxIconDefault,
};

export const XboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XboxVariants[variant as keyof typeof XboxVariants]
      ?? XboxVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XboxIcon instead. */
export { XboxIcon as Xbox };

const XingVariants = {
  "default": XingIconDefault,
};

export const XingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XingVariants[variant as keyof typeof XingVariants]
      ?? XingVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XingIcon instead. */
export { XingIcon as Xing };

const XmppVariants = {
  "default": XmppIconDefault,
};

export const XmppIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XmppVariants[variant as keyof typeof XmppVariants]
      ?? XmppVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XmppIcon instead. */
export { XmppIcon as Xmpp };

const XrpVariants = {
  "default": XrpIconDefault,
};

export const XrpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XrpVariants[variant as keyof typeof XrpVariants]
      ?? XrpVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XrpIcon instead. */
export { XrpIcon as Xrp };

const XrplVariants = {
  "default": XrplIconDefault,
};

export const XrplIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XrplVariants[variant as keyof typeof XrplVariants]
      ?? XrplVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XrplIcon instead. */
export { XrplIcon as Xrpl };
