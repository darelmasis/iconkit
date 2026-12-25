import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookTanakhIconLight as BookTanakhIconLightClassic, BookTanakhIconRegular as BookTanakhIconRegularClassic, BookTanakhIconSolid as BookTanakhIconSolidClassic, BookTanakhIconThin as BookTanakhIconThinClassic } from "../static/classic/b.js";
import { BookTanakhIconDefault as BookTanakhIconDefaultDuotone, BookTanakhIconLight as BookTanakhIconLightDuotone, BookTanakhIconRegular as BookTanakhIconRegularDuotone, BookTanakhIconThin as BookTanakhIconThinDuotone } from "../static/duotone/b.js";
import { BookTanakhIconLight as BookTanakhIconLightSharp, BookTanakhIconRegular as BookTanakhIconRegularSharp, BookTanakhIconSolid as BookTanakhIconSolidSharp, BookTanakhIconThin as BookTanakhIconThinSharp } from "../static/sharp/b.js";
import { BookTanakhIconLight as BookTanakhIconLightSharpDuotone, BookTanakhIconRegular as BookTanakhIconRegularSharpDuotone, BookTanakhIconSolid as BookTanakhIconSolidSharpDuotone, BookTanakhIconThin as BookTanakhIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookTanakhIconLightClassic,
    "regular": BookTanakhIconRegularClassic,
    "solid": BookTanakhIconSolidClassic,
    "thin": BookTanakhIconThinClassic,
  },
  "duotone": {
    "default": BookTanakhIconDefaultDuotone,
    "light": BookTanakhIconLightDuotone,
    "regular": BookTanakhIconRegularDuotone,
    "thin": BookTanakhIconThinDuotone,
  },
  "sharp": {
    "light": BookTanakhIconLightSharp,
    "regular": BookTanakhIconRegularSharp,
    "solid": BookTanakhIconSolidSharp,
    "thin": BookTanakhIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookTanakhIconLightSharpDuotone,
    "regular": BookTanakhIconRegularSharpDuotone,
    "solid": BookTanakhIconSolidSharpDuotone,
    "thin": BookTanakhIconThinSharpDuotone,
  },
};

export const BookTanakhIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
