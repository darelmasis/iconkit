import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadgeDollarIconLight as BadgeDollarIconLightClassic, BadgeDollarIconRegular as BadgeDollarIconRegularClassic, BadgeDollarIconSolid as BadgeDollarIconSolidClassic, BadgeDollarIconThin as BadgeDollarIconThinClassic } from "../static/classic/b.js";
import { BadgeDollarIconDefault as BadgeDollarIconDefaultDuotone, BadgeDollarIconLight as BadgeDollarIconLightDuotone, BadgeDollarIconRegular as BadgeDollarIconRegularDuotone, BadgeDollarIconThin as BadgeDollarIconThinDuotone } from "../static/duotone/b.js";
import { BadgeDollarIconLight as BadgeDollarIconLightSharp, BadgeDollarIconRegular as BadgeDollarIconRegularSharp, BadgeDollarIconSolid as BadgeDollarIconSolidSharp, BadgeDollarIconThin as BadgeDollarIconThinSharp } from "../static/sharp/b.js";
import { BadgeDollarIconLight as BadgeDollarIconLightSharpDuotone, BadgeDollarIconRegular as BadgeDollarIconRegularSharpDuotone, BadgeDollarIconSolid as BadgeDollarIconSolidSharpDuotone, BadgeDollarIconThin as BadgeDollarIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadgeDollarIconLightClassic,
    "regular": BadgeDollarIconRegularClassic,
    "solid": BadgeDollarIconSolidClassic,
    "thin": BadgeDollarIconThinClassic,
  },
  "duotone": {
    "default": BadgeDollarIconDefaultDuotone,
    "light": BadgeDollarIconLightDuotone,
    "regular": BadgeDollarIconRegularDuotone,
    "thin": BadgeDollarIconThinDuotone,
  },
  "sharp": {
    "light": BadgeDollarIconLightSharp,
    "regular": BadgeDollarIconRegularSharp,
    "solid": BadgeDollarIconSolidSharp,
    "thin": BadgeDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadgeDollarIconLightSharpDuotone,
    "regular": BadgeDollarIconRegularSharpDuotone,
    "solid": BadgeDollarIconSolidSharpDuotone,
    "thin": BadgeDollarIconThinSharpDuotone,
  },
};

export const BadgeDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
