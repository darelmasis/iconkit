import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookAltIconLight as BookAltIconLightClassic, BookAltIconRegular as BookAltIconRegularClassic, BookAltIconSolid as BookAltIconSolidClassic, BookAltIconThin as BookAltIconThinClassic } from "../static/classic/b.js";
import { BookAltIconDefault as BookAltIconDefaultDuotone, BookAltIconLight as BookAltIconLightDuotone, BookAltIconRegular as BookAltIconRegularDuotone, BookAltIconThin as BookAltIconThinDuotone } from "../static/duotone/b.js";
import { BookAltIconLight as BookAltIconLightSharp, BookAltIconRegular as BookAltIconRegularSharp, BookAltIconSolid as BookAltIconSolidSharp, BookAltIconThin as BookAltIconThinSharp } from "../static/sharp/b.js";
import { BookAltIconLight as BookAltIconLightSharpDuotone, BookAltIconRegular as BookAltIconRegularSharpDuotone, BookAltIconSolid as BookAltIconSolidSharpDuotone, BookAltIconThin as BookAltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookAltIconLightClassic,
    "regular": BookAltIconRegularClassic,
    "solid": BookAltIconSolidClassic,
    "thin": BookAltIconThinClassic,
  },
  "duotone": {
    "default": BookAltIconDefaultDuotone,
    "light": BookAltIconLightDuotone,
    "regular": BookAltIconRegularDuotone,
    "thin": BookAltIconThinDuotone,
  },
  "sharp": {
    "light": BookAltIconLightSharp,
    "regular": BookAltIconRegularSharp,
    "solid": BookAltIconSolidSharp,
    "thin": BookAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookAltIconLightSharpDuotone,
    "regular": BookAltIconRegularSharpDuotone,
    "solid": BookAltIconSolidSharpDuotone,
    "thin": BookAltIconThinSharpDuotone,
  },
};

export const BookAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
