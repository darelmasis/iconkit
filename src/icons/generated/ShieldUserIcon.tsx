import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldUserIconLight as ShieldUserIconLightClassic, ShieldUserIconRegular as ShieldUserIconRegularClassic, ShieldUserIconSolid as ShieldUserIconSolidClassic, ShieldUserIconThin as ShieldUserIconThinClassic } from "../static/classic/s.js";
import { ShieldUserIconDefault as ShieldUserIconDefaultDuotone, ShieldUserIconLight as ShieldUserIconLightDuotone, ShieldUserIconRegular as ShieldUserIconRegularDuotone, ShieldUserIconThin as ShieldUserIconThinDuotone } from "../static/duotone/s.js";
import { ShieldUserIconLight as ShieldUserIconLightSharp, ShieldUserIconRegular as ShieldUserIconRegularSharp, ShieldUserIconSolid as ShieldUserIconSolidSharp, ShieldUserIconThin as ShieldUserIconThinSharp } from "../static/sharp/s.js";
import { ShieldUserIconLight as ShieldUserIconLightSharpDuotone, ShieldUserIconRegular as ShieldUserIconRegularSharpDuotone, ShieldUserIconSolid as ShieldUserIconSolidSharpDuotone, ShieldUserIconThin as ShieldUserIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldUserIconLightClassic,
    "regular": ShieldUserIconRegularClassic,
    "solid": ShieldUserIconSolidClassic,
    "thin": ShieldUserIconThinClassic,
  },
  "duotone": {
    "default": ShieldUserIconDefaultDuotone,
    "light": ShieldUserIconLightDuotone,
    "regular": ShieldUserIconRegularDuotone,
    "thin": ShieldUserIconThinDuotone,
  },
  "sharp": {
    "light": ShieldUserIconLightSharp,
    "regular": ShieldUserIconRegularSharp,
    "solid": ShieldUserIconSolidSharp,
    "thin": ShieldUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldUserIconLightSharpDuotone,
    "regular": ShieldUserIconRegularSharpDuotone,
    "solid": ShieldUserIconSolidSharpDuotone,
    "thin": ShieldUserIconThinSharpDuotone,
  },
};

export const ShieldUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
