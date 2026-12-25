import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CandyIconLight as CandyIconLightClassic, CandyIconRegular as CandyIconRegularClassic, CandyIconSolid as CandyIconSolidClassic, CandyIconThin as CandyIconThinClassic } from "../static/classic/c.js";
import { CandyIconDefault as CandyIconDefaultDuotone, CandyIconLight as CandyIconLightDuotone, CandyIconRegular as CandyIconRegularDuotone, CandyIconThin as CandyIconThinDuotone } from "../static/duotone/c.js";
import { CandyIconLight as CandyIconLightSharp, CandyIconRegular as CandyIconRegularSharp, CandyIconSolid as CandyIconSolidSharp, CandyIconThin as CandyIconThinSharp } from "../static/sharp/c.js";
import { CandyIconLight as CandyIconLightSharpDuotone, CandyIconRegular as CandyIconRegularSharpDuotone, CandyIconSolid as CandyIconSolidSharpDuotone, CandyIconThin as CandyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CandyIconLightClassic,
    "regular": CandyIconRegularClassic,
    "solid": CandyIconSolidClassic,
    "thin": CandyIconThinClassic,
  },
  "duotone": {
    "default": CandyIconDefaultDuotone,
    "light": CandyIconLightDuotone,
    "regular": CandyIconRegularDuotone,
    "thin": CandyIconThinDuotone,
  },
  "sharp": {
    "light": CandyIconLightSharp,
    "regular": CandyIconRegularSharp,
    "solid": CandyIconSolidSharp,
    "thin": CandyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CandyIconLightSharpDuotone,
    "regular": CandyIconRegularSharpDuotone,
    "solid": CandyIconSolidSharpDuotone,
    "thin": CandyIconThinSharpDuotone,
  },
};

export const CandyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
