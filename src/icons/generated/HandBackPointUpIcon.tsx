import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandBackPointUpIconLight as HandBackPointUpIconLightClassic, HandBackPointUpIconRegular as HandBackPointUpIconRegularClassic, HandBackPointUpIconSolid as HandBackPointUpIconSolidClassic, HandBackPointUpIconThin as HandBackPointUpIconThinClassic } from "../static/classic/h.js";
import { HandBackPointUpIconLight as HandBackPointUpIconLightDuotone, HandBackPointUpIconRegular as HandBackPointUpIconRegularDuotone, HandBackPointUpIconThin as HandBackPointUpIconThinDuotone } from "../static/duotone/h.js";
import { HandBackPointUpIconLight as HandBackPointUpIconLightSharp, HandBackPointUpIconRegular as HandBackPointUpIconRegularSharp, HandBackPointUpIconSolid as HandBackPointUpIconSolidSharp, HandBackPointUpIconThin as HandBackPointUpIconThinSharp } from "../static/sharp/h.js";
import { HandBackPointUpIconLight as HandBackPointUpIconLightSharpDuotone, HandBackPointUpIconRegular as HandBackPointUpIconRegularSharpDuotone, HandBackPointUpIconThin as HandBackPointUpIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandBackPointUpIconLightClassic,
    "regular": HandBackPointUpIconRegularClassic,
    "solid": HandBackPointUpIconSolidClassic,
    "thin": HandBackPointUpIconThinClassic,
  },
  "duotone": {
    "light": HandBackPointUpIconLightDuotone,
    "regular": HandBackPointUpIconRegularDuotone,
    "thin": HandBackPointUpIconThinDuotone,
  },
  "sharp": {
    "light": HandBackPointUpIconLightSharp,
    "regular": HandBackPointUpIconRegularSharp,
    "solid": HandBackPointUpIconSolidSharp,
    "thin": HandBackPointUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandBackPointUpIconLightSharpDuotone,
    "regular": HandBackPointUpIconRegularSharpDuotone,
    "thin": HandBackPointUpIconThinSharpDuotone,
  },
};

export const HandBackPointUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
