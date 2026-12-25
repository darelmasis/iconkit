import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookSpineIconLight as BookSpineIconLightClassic, BookSpineIconRegular as BookSpineIconRegularClassic, BookSpineIconSolid as BookSpineIconSolidClassic, BookSpineIconThin as BookSpineIconThinClassic } from "../static/classic/b.js";
import { BookSpineIconDefault as BookSpineIconDefaultDuotone, BookSpineIconLight as BookSpineIconLightDuotone, BookSpineIconRegular as BookSpineIconRegularDuotone, BookSpineIconThin as BookSpineIconThinDuotone } from "../static/duotone/b.js";
import { BookSpineIconLight as BookSpineIconLightSharp, BookSpineIconRegular as BookSpineIconRegularSharp, BookSpineIconSolid as BookSpineIconSolidSharp, BookSpineIconThin as BookSpineIconThinSharp } from "../static/sharp/b.js";
import { BookSpineIconLight as BookSpineIconLightSharpDuotone, BookSpineIconRegular as BookSpineIconRegularSharpDuotone, BookSpineIconSolid as BookSpineIconSolidSharpDuotone, BookSpineIconThin as BookSpineIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookSpineIconLightClassic,
    "regular": BookSpineIconRegularClassic,
    "solid": BookSpineIconSolidClassic,
    "thin": BookSpineIconThinClassic,
  },
  "duotone": {
    "default": BookSpineIconDefaultDuotone,
    "light": BookSpineIconLightDuotone,
    "regular": BookSpineIconRegularDuotone,
    "thin": BookSpineIconThinDuotone,
  },
  "sharp": {
    "light": BookSpineIconLightSharp,
    "regular": BookSpineIconRegularSharp,
    "solid": BookSpineIconSolidSharp,
    "thin": BookSpineIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookSpineIconLightSharpDuotone,
    "regular": BookSpineIconRegularSharpDuotone,
    "solid": BookSpineIconSolidSharpDuotone,
    "thin": BookSpineIconThinSharpDuotone,
  },
};

export const BookSpineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
