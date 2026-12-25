import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChainBrokenIconLight as ChainBrokenIconLightClassic, ChainBrokenIconRegular as ChainBrokenIconRegularClassic, ChainBrokenIconSolid as ChainBrokenIconSolidClassic, ChainBrokenIconThin as ChainBrokenIconThinClassic } from "../static/classic/c.js";
import { ChainBrokenIconDefault as ChainBrokenIconDefaultDuotone, ChainBrokenIconLight as ChainBrokenIconLightDuotone, ChainBrokenIconRegular as ChainBrokenIconRegularDuotone, ChainBrokenIconThin as ChainBrokenIconThinDuotone } from "../static/duotone/c.js";
import { ChainBrokenIconLight as ChainBrokenIconLightSharp, ChainBrokenIconRegular as ChainBrokenIconRegularSharp, ChainBrokenIconSolid as ChainBrokenIconSolidSharp, ChainBrokenIconThin as ChainBrokenIconThinSharp } from "../static/sharp/c.js";
import { ChainBrokenIconLight as ChainBrokenIconLightSharpDuotone, ChainBrokenIconRegular as ChainBrokenIconRegularSharpDuotone, ChainBrokenIconSolid as ChainBrokenIconSolidSharpDuotone, ChainBrokenIconThin as ChainBrokenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChainBrokenIconLightClassic,
    "regular": ChainBrokenIconRegularClassic,
    "solid": ChainBrokenIconSolidClassic,
    "thin": ChainBrokenIconThinClassic,
  },
  "duotone": {
    "default": ChainBrokenIconDefaultDuotone,
    "light": ChainBrokenIconLightDuotone,
    "regular": ChainBrokenIconRegularDuotone,
    "thin": ChainBrokenIconThinDuotone,
  },
  "sharp": {
    "light": ChainBrokenIconLightSharp,
    "regular": ChainBrokenIconRegularSharp,
    "solid": ChainBrokenIconSolidSharp,
    "thin": ChainBrokenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChainBrokenIconLightSharpDuotone,
    "regular": ChainBrokenIconRegularSharpDuotone,
    "solid": ChainBrokenIconSolidSharpDuotone,
    "thin": ChainBrokenIconThinSharpDuotone,
  },
};

export const ChainBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
