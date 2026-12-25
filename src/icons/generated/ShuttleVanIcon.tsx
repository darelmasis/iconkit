import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShuttleVanIconLight as ShuttleVanIconLightClassic, ShuttleVanIconRegular as ShuttleVanIconRegularClassic, ShuttleVanIconSolid as ShuttleVanIconSolidClassic, ShuttleVanIconThin as ShuttleVanIconThinClassic } from "../static/classic/s.js";
import { ShuttleVanIconDefault as ShuttleVanIconDefaultDuotone, ShuttleVanIconLight as ShuttleVanIconLightDuotone, ShuttleVanIconRegular as ShuttleVanIconRegularDuotone, ShuttleVanIconThin as ShuttleVanIconThinDuotone } from "../static/duotone/s.js";
import { ShuttleVanIconLight as ShuttleVanIconLightSharp, ShuttleVanIconRegular as ShuttleVanIconRegularSharp, ShuttleVanIconSolid as ShuttleVanIconSolidSharp, ShuttleVanIconThin as ShuttleVanIconThinSharp } from "../static/sharp/s.js";
import { ShuttleVanIconLight as ShuttleVanIconLightSharpDuotone, ShuttleVanIconRegular as ShuttleVanIconRegularSharpDuotone, ShuttleVanIconSolid as ShuttleVanIconSolidSharpDuotone, ShuttleVanIconThin as ShuttleVanIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShuttleVanIconLightClassic,
    "regular": ShuttleVanIconRegularClassic,
    "solid": ShuttleVanIconSolidClassic,
    "thin": ShuttleVanIconThinClassic,
  },
  "duotone": {
    "default": ShuttleVanIconDefaultDuotone,
    "light": ShuttleVanIconLightDuotone,
    "regular": ShuttleVanIconRegularDuotone,
    "thin": ShuttleVanIconThinDuotone,
  },
  "sharp": {
    "light": ShuttleVanIconLightSharp,
    "regular": ShuttleVanIconRegularSharp,
    "solid": ShuttleVanIconSolidSharp,
    "thin": ShuttleVanIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShuttleVanIconLightSharpDuotone,
    "regular": ShuttleVanIconRegularSharpDuotone,
    "solid": ShuttleVanIconSolidSharpDuotone,
    "thin": ShuttleVanIconThinSharpDuotone,
  },
};

export const ShuttleVanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
