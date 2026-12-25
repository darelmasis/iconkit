import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CricketIconLight as CricketIconLightClassic, CricketIconRegular as CricketIconRegularClassic, CricketIconSolid as CricketIconSolidClassic, CricketIconThin as CricketIconThinClassic } from "../static/classic/c.js";
import { CricketIconDefault as CricketIconDefaultDuotone, CricketIconLight as CricketIconLightDuotone, CricketIconRegular as CricketIconRegularDuotone, CricketIconThin as CricketIconThinDuotone } from "../static/duotone/c.js";
import { CricketIconLight as CricketIconLightSharp, CricketIconRegular as CricketIconRegularSharp, CricketIconSolid as CricketIconSolidSharp, CricketIconThin as CricketIconThinSharp } from "../static/sharp/c.js";
import { CricketIconLight as CricketIconLightSharpDuotone, CricketIconRegular as CricketIconRegularSharpDuotone, CricketIconSolid as CricketIconSolidSharpDuotone, CricketIconThin as CricketIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CricketIconLightClassic,
    "regular": CricketIconRegularClassic,
    "solid": CricketIconSolidClassic,
    "thin": CricketIconThinClassic,
  },
  "duotone": {
    "default": CricketIconDefaultDuotone,
    "light": CricketIconLightDuotone,
    "regular": CricketIconRegularDuotone,
    "thin": CricketIconThinDuotone,
  },
  "sharp": {
    "light": CricketIconLightSharp,
    "regular": CricketIconRegularSharp,
    "solid": CricketIconSolidSharp,
    "thin": CricketIconThinSharp,
  },
  "sharp-duotone": {
    "light": CricketIconLightSharpDuotone,
    "regular": CricketIconRegularSharpDuotone,
    "solid": CricketIconSolidSharpDuotone,
    "thin": CricketIconThinSharpDuotone,
  },
};

export const CricketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
