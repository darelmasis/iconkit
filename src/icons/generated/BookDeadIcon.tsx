import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookDeadIconLight as BookDeadIconLightClassic, BookDeadIconRegular as BookDeadIconRegularClassic, BookDeadIconSolid as BookDeadIconSolidClassic, BookDeadIconThin as BookDeadIconThinClassic } from "../static/classic/b.js";
import { BookDeadIconDefault as BookDeadIconDefaultDuotone, BookDeadIconLight as BookDeadIconLightDuotone, BookDeadIconRegular as BookDeadIconRegularDuotone, BookDeadIconThin as BookDeadIconThinDuotone } from "../static/duotone/b.js";
import { BookDeadIconLight as BookDeadIconLightSharp, BookDeadIconRegular as BookDeadIconRegularSharp, BookDeadIconSolid as BookDeadIconSolidSharp, BookDeadIconThin as BookDeadIconThinSharp } from "../static/sharp/b.js";
import { BookDeadIconLight as BookDeadIconLightSharpDuotone, BookDeadIconRegular as BookDeadIconRegularSharpDuotone, BookDeadIconSolid as BookDeadIconSolidSharpDuotone, BookDeadIconThin as BookDeadIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookDeadIconLightClassic,
    "regular": BookDeadIconRegularClassic,
    "solid": BookDeadIconSolidClassic,
    "thin": BookDeadIconThinClassic,
  },
  "duotone": {
    "default": BookDeadIconDefaultDuotone,
    "light": BookDeadIconLightDuotone,
    "regular": BookDeadIconRegularDuotone,
    "thin": BookDeadIconThinDuotone,
  },
  "sharp": {
    "light": BookDeadIconLightSharp,
    "regular": BookDeadIconRegularSharp,
    "solid": BookDeadIconSolidSharp,
    "thin": BookDeadIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookDeadIconLightSharpDuotone,
    "regular": BookDeadIconRegularSharpDuotone,
    "solid": BookDeadIconSolidSharpDuotone,
    "thin": BookDeadIconThinSharpDuotone,
  },
};

export const BookDeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
