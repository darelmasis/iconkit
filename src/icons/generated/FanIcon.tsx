import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FanIconLight as FanIconLightClassic, FanIconRegular as FanIconRegularClassic, FanIconSolid as FanIconSolidClassic, FanIconThin as FanIconThinClassic } from "../static/classic/f.js";
import { FanIconDefault as FanIconDefaultDuotone, FanIconLight as FanIconLightDuotone, FanIconRegular as FanIconRegularDuotone, FanIconThin as FanIconThinDuotone } from "../static/duotone/f.js";
import { FanIconLight as FanIconLightSharp, FanIconRegular as FanIconRegularSharp, FanIconSolid as FanIconSolidSharp, FanIconThin as FanIconThinSharp } from "../static/sharp/f.js";
import { FanIconLight as FanIconLightSharpDuotone, FanIconRegular as FanIconRegularSharpDuotone, FanIconSolid as FanIconSolidSharpDuotone, FanIconThin as FanIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FanIconLightClassic,
    "regular": FanIconRegularClassic,
    "solid": FanIconSolidClassic,
    "thin": FanIconThinClassic,
  },
  "duotone": {
    "default": FanIconDefaultDuotone,
    "light": FanIconLightDuotone,
    "regular": FanIconRegularDuotone,
    "thin": FanIconThinDuotone,
  },
  "sharp": {
    "light": FanIconLightSharp,
    "regular": FanIconRegularSharp,
    "solid": FanIconSolidSharp,
    "thin": FanIconThinSharp,
  },
  "sharp-duotone": {
    "light": FanIconLightSharpDuotone,
    "regular": FanIconRegularSharpDuotone,
    "solid": FanIconSolidSharpDuotone,
    "thin": FanIconThinSharpDuotone,
  },
};

export const FanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
