import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeafHeartIconLight as LeafHeartIconLightClassic, LeafHeartIconRegular as LeafHeartIconRegularClassic, LeafHeartIconSolid as LeafHeartIconSolidClassic, LeafHeartIconThin as LeafHeartIconThinClassic } from "../static/classic/l.js";
import { LeafHeartIconDefault as LeafHeartIconDefaultDuotone, LeafHeartIconLight as LeafHeartIconLightDuotone, LeafHeartIconRegular as LeafHeartIconRegularDuotone, LeafHeartIconThin as LeafHeartIconThinDuotone } from "../static/duotone/l.js";
import { LeafHeartIconLight as LeafHeartIconLightSharp, LeafHeartIconRegular as LeafHeartIconRegularSharp, LeafHeartIconSolid as LeafHeartIconSolidSharp, LeafHeartIconThin as LeafHeartIconThinSharp } from "../static/sharp/l.js";
import { LeafHeartIconLight as LeafHeartIconLightSharpDuotone, LeafHeartIconRegular as LeafHeartIconRegularSharpDuotone, LeafHeartIconSolid as LeafHeartIconSolidSharpDuotone, LeafHeartIconThin as LeafHeartIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeafHeartIconLightClassic,
    "regular": LeafHeartIconRegularClassic,
    "solid": LeafHeartIconSolidClassic,
    "thin": LeafHeartIconThinClassic,
  },
  "duotone": {
    "default": LeafHeartIconDefaultDuotone,
    "light": LeafHeartIconLightDuotone,
    "regular": LeafHeartIconRegularDuotone,
    "thin": LeafHeartIconThinDuotone,
  },
  "sharp": {
    "light": LeafHeartIconLightSharp,
    "regular": LeafHeartIconRegularSharp,
    "solid": LeafHeartIconSolidSharp,
    "thin": LeafHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeafHeartIconLightSharpDuotone,
    "regular": LeafHeartIconRegularSharpDuotone,
    "solid": LeafHeartIconSolidSharpDuotone,
    "thin": LeafHeartIconThinSharpDuotone,
  },
};

export const LeafHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
