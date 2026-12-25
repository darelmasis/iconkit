import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookCopyIconLight as BookCopyIconLightClassic, BookCopyIconRegular as BookCopyIconRegularClassic, BookCopyIconSolid as BookCopyIconSolidClassic, BookCopyIconThin as BookCopyIconThinClassic } from "../static/classic/b.js";
import { BookCopyIconDefault as BookCopyIconDefaultDuotone, BookCopyIconLight as BookCopyIconLightDuotone, BookCopyIconRegular as BookCopyIconRegularDuotone, BookCopyIconThin as BookCopyIconThinDuotone } from "../static/duotone/b.js";
import { BookCopyIconLight as BookCopyIconLightSharp, BookCopyIconRegular as BookCopyIconRegularSharp, BookCopyIconSolid as BookCopyIconSolidSharp, BookCopyIconThin as BookCopyIconThinSharp } from "../static/sharp/b.js";
import { BookCopyIconLight as BookCopyIconLightSharpDuotone, BookCopyIconRegular as BookCopyIconRegularSharpDuotone, BookCopyIconSolid as BookCopyIconSolidSharpDuotone, BookCopyIconThin as BookCopyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookCopyIconLightClassic,
    "regular": BookCopyIconRegularClassic,
    "solid": BookCopyIconSolidClassic,
    "thin": BookCopyIconThinClassic,
  },
  "duotone": {
    "default": BookCopyIconDefaultDuotone,
    "light": BookCopyIconLightDuotone,
    "regular": BookCopyIconRegularDuotone,
    "thin": BookCopyIconThinDuotone,
  },
  "sharp": {
    "light": BookCopyIconLightSharp,
    "regular": BookCopyIconRegularSharp,
    "solid": BookCopyIconSolidSharp,
    "thin": BookCopyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookCopyIconLightSharpDuotone,
    "regular": BookCopyIconRegularSharpDuotone,
    "solid": BookCopyIconSolidSharpDuotone,
    "thin": BookCopyIconThinSharpDuotone,
  },
};

export const BookCopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
