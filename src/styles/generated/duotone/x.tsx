import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  XIconLight,
  XIconRegular,
  XIconThin,
  XRayIconDefault,
  XRayIconLight,
  XRayIconRegular,
  XRayIconThin,
  XmarkLargeIconLight,
  XmarkLargeIconRegular,
  XmarkLargeIconThin,
  XmarksLinesIconDefault,
  XmarksLinesIconLight,
  XmarksLinesIconRegular,
  XmarksLinesIconThin,
} from "../../../icons/static/duotone/x.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const XVariants = {
  "light": XIconLight,
  "regular": XIconRegular,
  "thin": XIconThin,
};

export const XIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XVariants[variant as keyof typeof XVariants]
      ?? XVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XIcon instead. */
export { XIcon as X };

const XRayVariants = {
  "default": XRayIconDefault,
  "light": XRayIconLight,
  "regular": XRayIconRegular,
  "thin": XRayIconThin,
};

export const XRayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XRayVariants[variant as keyof typeof XRayVariants]
      ?? XRayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XRayIcon instead. */
export { XRayIcon as XRay };

const XmarkLargeVariants = {
  "light": XmarkLargeIconLight,
  "regular": XmarkLargeIconRegular,
  "thin": XmarkLargeIconThin,
};

export const XmarkLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XmarkLargeVariants[variant as keyof typeof XmarkLargeVariants]
      ?? XmarkLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XmarkLargeIcon instead. */
export { XmarkLargeIcon as XmarkLarge };

const XmarksLinesVariants = {
  "default": XmarksLinesIconDefault,
  "light": XmarksLinesIconLight,
  "regular": XmarksLinesIconRegular,
  "thin": XmarksLinesIconThin,
};

export const XmarksLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = XmarksLinesVariants[variant as keyof typeof XmarksLinesVariants]
      ?? XmarksLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use XmarksLinesIcon instead. */
export { XmarksLinesIcon as XmarksLines };
