import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BusSideIconLight as BusSideIconLightClassic, BusSideIconRegular as BusSideIconRegularClassic, BusSideIconSolid as BusSideIconSolidClassic, BusSideIconThin as BusSideIconThinClassic } from "../static/classic/b.js";
import { BusSideIconDefault as BusSideIconDefaultDuotone, BusSideIconLight as BusSideIconLightDuotone, BusSideIconRegular as BusSideIconRegularDuotone, BusSideIconThin as BusSideIconThinDuotone } from "../static/duotone/b.js";
import { BusSideIconLight as BusSideIconLightSharp, BusSideIconRegular as BusSideIconRegularSharp, BusSideIconSolid as BusSideIconSolidSharp, BusSideIconThin as BusSideIconThinSharp } from "../static/sharp/b.js";
import { BusSideIconLight as BusSideIconLightSharpDuotone, BusSideIconRegular as BusSideIconRegularSharpDuotone, BusSideIconSolid as BusSideIconSolidSharpDuotone, BusSideIconThin as BusSideIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BusSideIconLightClassic,
    "regular": BusSideIconRegularClassic,
    "solid": BusSideIconSolidClassic,
    "thin": BusSideIconThinClassic,
  },
  "duotone": {
    "default": BusSideIconDefaultDuotone,
    "light": BusSideIconLightDuotone,
    "regular": BusSideIconRegularDuotone,
    "thin": BusSideIconThinDuotone,
  },
  "sharp": {
    "light": BusSideIconLightSharp,
    "regular": BusSideIconRegularSharp,
    "solid": BusSideIconSolidSharp,
    "thin": BusSideIconThinSharp,
  },
  "sharp-duotone": {
    "light": BusSideIconLightSharpDuotone,
    "regular": BusSideIconRegularSharpDuotone,
    "solid": BusSideIconSolidSharpDuotone,
    "thin": BusSideIconThinSharpDuotone,
  },
};

export const BusSideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
