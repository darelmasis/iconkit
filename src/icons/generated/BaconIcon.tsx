import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BaconIconLight as BaconIconLightClassic, BaconIconRegular as BaconIconRegularClassic, BaconIconSolid as BaconIconSolidClassic, BaconIconThin as BaconIconThinClassic } from "../static/classic/b.js";
import { BaconIconDefault as BaconIconDefaultDuotone, BaconIconLight as BaconIconLightDuotone, BaconIconRegular as BaconIconRegularDuotone, BaconIconThin as BaconIconThinDuotone } from "../static/duotone/b.js";
import { BaconIconLight as BaconIconLightSharp, BaconIconRegular as BaconIconRegularSharp, BaconIconSolid as BaconIconSolidSharp, BaconIconThin as BaconIconThinSharp } from "../static/sharp/b.js";
import { BaconIconLight as BaconIconLightSharpDuotone, BaconIconRegular as BaconIconRegularSharpDuotone, BaconIconSolid as BaconIconSolidSharpDuotone, BaconIconThin as BaconIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BaconIconLightClassic,
    "regular": BaconIconRegularClassic,
    "solid": BaconIconSolidClassic,
    "thin": BaconIconThinClassic,
  },
  "duotone": {
    "default": BaconIconDefaultDuotone,
    "light": BaconIconLightDuotone,
    "regular": BaconIconRegularDuotone,
    "thin": BaconIconThinDuotone,
  },
  "sharp": {
    "light": BaconIconLightSharp,
    "regular": BaconIconRegularSharp,
    "solid": BaconIconSolidSharp,
    "thin": BaconIconThinSharp,
  },
  "sharp-duotone": {
    "light": BaconIconLightSharpDuotone,
    "regular": BaconIconRegularSharpDuotone,
    "solid": BaconIconSolidSharpDuotone,
    "thin": BaconIconThinSharpDuotone,
  },
};

export const BaconIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
