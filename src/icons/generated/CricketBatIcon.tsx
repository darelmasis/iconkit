import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CricketBatIconLight as CricketBatIconLightClassic, CricketBatIconRegular as CricketBatIconRegularClassic, CricketBatIconSolid as CricketBatIconSolidClassic, CricketBatIconThin as CricketBatIconThinClassic } from "../static/classic/c.js";
import { CricketBatIconDefault as CricketBatIconDefaultDuotone, CricketBatIconLight as CricketBatIconLightDuotone, CricketBatIconRegular as CricketBatIconRegularDuotone, CricketBatIconThin as CricketBatIconThinDuotone } from "../static/duotone/c.js";
import { CricketBatIconLight as CricketBatIconLightSharp, CricketBatIconRegular as CricketBatIconRegularSharp, CricketBatIconSolid as CricketBatIconSolidSharp, CricketBatIconThin as CricketBatIconThinSharp } from "../static/sharp/c.js";
import { CricketBatIconLight as CricketBatIconLightSharpDuotone, CricketBatIconRegular as CricketBatIconRegularSharpDuotone, CricketBatIconSolid as CricketBatIconSolidSharpDuotone, CricketBatIconThin as CricketBatIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CricketBatIconLightClassic,
    "regular": CricketBatIconRegularClassic,
    "solid": CricketBatIconSolidClassic,
    "thin": CricketBatIconThinClassic,
  },
  "duotone": {
    "default": CricketBatIconDefaultDuotone,
    "light": CricketBatIconLightDuotone,
    "regular": CricketBatIconRegularDuotone,
    "thin": CricketBatIconThinDuotone,
  },
  "sharp": {
    "light": CricketBatIconLightSharp,
    "regular": CricketBatIconRegularSharp,
    "solid": CricketBatIconSolidSharp,
    "thin": CricketBatIconThinSharp,
  },
  "sharp-duotone": {
    "light": CricketBatIconLightSharpDuotone,
    "regular": CricketBatIconRegularSharpDuotone,
    "solid": CricketBatIconSolidSharpDuotone,
    "thin": CricketBatIconThinSharpDuotone,
  },
};

export const CricketBatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
