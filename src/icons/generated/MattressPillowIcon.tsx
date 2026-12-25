import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MattressPillowIconLight as MattressPillowIconLightClassic, MattressPillowIconRegular as MattressPillowIconRegularClassic, MattressPillowIconSolid as MattressPillowIconSolidClassic, MattressPillowIconThin as MattressPillowIconThinClassic } from "../static/classic/m.js";
import { MattressPillowIconDefault as MattressPillowIconDefaultDuotone, MattressPillowIconLight as MattressPillowIconLightDuotone, MattressPillowIconRegular as MattressPillowIconRegularDuotone, MattressPillowIconThin as MattressPillowIconThinDuotone } from "../static/duotone/m.js";
import { MattressPillowIconLight as MattressPillowIconLightSharp, MattressPillowIconRegular as MattressPillowIconRegularSharp, MattressPillowIconSolid as MattressPillowIconSolidSharp, MattressPillowIconThin as MattressPillowIconThinSharp } from "../static/sharp/m.js";
import { MattressPillowIconLight as MattressPillowIconLightSharpDuotone, MattressPillowIconRegular as MattressPillowIconRegularSharpDuotone, MattressPillowIconSolid as MattressPillowIconSolidSharpDuotone, MattressPillowIconThin as MattressPillowIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MattressPillowIconLightClassic,
    "regular": MattressPillowIconRegularClassic,
    "solid": MattressPillowIconSolidClassic,
    "thin": MattressPillowIconThinClassic,
  },
  "duotone": {
    "default": MattressPillowIconDefaultDuotone,
    "light": MattressPillowIconLightDuotone,
    "regular": MattressPillowIconRegularDuotone,
    "thin": MattressPillowIconThinDuotone,
  },
  "sharp": {
    "light": MattressPillowIconLightSharp,
    "regular": MattressPillowIconRegularSharp,
    "solid": MattressPillowIconSolidSharp,
    "thin": MattressPillowIconThinSharp,
  },
  "sharp-duotone": {
    "light": MattressPillowIconLightSharpDuotone,
    "regular": MattressPillowIconRegularSharpDuotone,
    "solid": MattressPillowIconSolidSharpDuotone,
    "thin": MattressPillowIconThinSharpDuotone,
  },
};

export const MattressPillowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
