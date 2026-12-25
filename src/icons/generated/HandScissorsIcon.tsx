import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandScissorsIconLight as HandScissorsIconLightClassic, HandScissorsIconRegular as HandScissorsIconRegularClassic, HandScissorsIconSolid as HandScissorsIconSolidClassic, HandScissorsIconThin as HandScissorsIconThinClassic } from "../static/classic/h.js";
import { HandScissorsIconLight as HandScissorsIconLightDuotone, HandScissorsIconRegular as HandScissorsIconRegularDuotone, HandScissorsIconThin as HandScissorsIconThinDuotone } from "../static/duotone/h.js";
import { HandScissorsIconLight as HandScissorsIconLightSharp, HandScissorsIconRegular as HandScissorsIconRegularSharp, HandScissorsIconSolid as HandScissorsIconSolidSharp, HandScissorsIconThin as HandScissorsIconThinSharp } from "../static/sharp/h.js";
import { HandScissorsIconLight as HandScissorsIconLightSharpDuotone, HandScissorsIconRegular as HandScissorsIconRegularSharpDuotone, HandScissorsIconThin as HandScissorsIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandScissorsIconLightClassic,
    "regular": HandScissorsIconRegularClassic,
    "solid": HandScissorsIconSolidClassic,
    "thin": HandScissorsIconThinClassic,
  },
  "duotone": {
    "light": HandScissorsIconLightDuotone,
    "regular": HandScissorsIconRegularDuotone,
    "thin": HandScissorsIconThinDuotone,
  },
  "sharp": {
    "light": HandScissorsIconLightSharp,
    "regular": HandScissorsIconRegularSharp,
    "solid": HandScissorsIconSolidSharp,
    "thin": HandScissorsIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandScissorsIconLightSharpDuotone,
    "regular": HandScissorsIconRegularSharpDuotone,
    "thin": HandScissorsIconThinSharpDuotone,
  },
};

export const HandScissorsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
