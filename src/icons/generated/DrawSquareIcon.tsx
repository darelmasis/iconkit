import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrawSquareIconLight as DrawSquareIconLightClassic, DrawSquareIconRegular as DrawSquareIconRegularClassic, DrawSquareIconSolid as DrawSquareIconSolidClassic, DrawSquareIconThin as DrawSquareIconThinClassic } from "../static/classic/d.js";
import { DrawSquareIconDefault as DrawSquareIconDefaultDuotone, DrawSquareIconLight as DrawSquareIconLightDuotone, DrawSquareIconRegular as DrawSquareIconRegularDuotone, DrawSquareIconThin as DrawSquareIconThinDuotone } from "../static/duotone/d.js";
import { DrawSquareIconLight as DrawSquareIconLightSharp, DrawSquareIconRegular as DrawSquareIconRegularSharp, DrawSquareIconSolid as DrawSquareIconSolidSharp, DrawSquareIconThin as DrawSquareIconThinSharp } from "../static/sharp/d.js";
import { DrawSquareIconLight as DrawSquareIconLightSharpDuotone, DrawSquareIconRegular as DrawSquareIconRegularSharpDuotone, DrawSquareIconSolid as DrawSquareIconSolidSharpDuotone, DrawSquareIconThin as DrawSquareIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrawSquareIconLightClassic,
    "regular": DrawSquareIconRegularClassic,
    "solid": DrawSquareIconSolidClassic,
    "thin": DrawSquareIconThinClassic,
  },
  "duotone": {
    "default": DrawSquareIconDefaultDuotone,
    "light": DrawSquareIconLightDuotone,
    "regular": DrawSquareIconRegularDuotone,
    "thin": DrawSquareIconThinDuotone,
  },
  "sharp": {
    "light": DrawSquareIconLightSharp,
    "regular": DrawSquareIconRegularSharp,
    "solid": DrawSquareIconSolidSharp,
    "thin": DrawSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrawSquareIconLightSharpDuotone,
    "regular": DrawSquareIconRegularSharpDuotone,
    "solid": DrawSquareIconSolidSharpDuotone,
    "thin": DrawSquareIconThinSharpDuotone,
  },
};

export const DrawSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
