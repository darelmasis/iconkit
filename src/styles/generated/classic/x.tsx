import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  XIconLight,
  XIconRegular,
  XIconSolid,
  XIconThin,
  XRayIconLight,
  XRayIconRegular,
  XRayIconSolid,
  XRayIconThin,
  XmarkLargeIconLight,
  XmarkLargeIconRegular,
  XmarkLargeIconSolid,
  XmarkLargeIconThin,
  XmarksLinesIconLight,
  XmarksLinesIconRegular,
  XmarksLinesIconSolid,
  XmarksLinesIconThin,
} from "../../../icons/static/classic/x.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const XVariants = {
  "light": XIconLight,
  "regular": XIconRegular,
  "solid": XIconSolid,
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
  "light": XRayIconLight,
  "regular": XRayIconRegular,
  "solid": XRayIconSolid,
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
  "solid": XmarkLargeIconSolid,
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
  "light": XmarksLinesIconLight,
  "regular": XmarksLinesIconRegular,
  "solid": XmarksLinesIconSolid,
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
