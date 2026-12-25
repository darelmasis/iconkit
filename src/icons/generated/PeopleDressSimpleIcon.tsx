import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleDressSimpleIconLight as PeopleDressSimpleIconLightClassic, PeopleDressSimpleIconRegular as PeopleDressSimpleIconRegularClassic, PeopleDressSimpleIconSolid as PeopleDressSimpleIconSolidClassic, PeopleDressSimpleIconThin as PeopleDressSimpleIconThinClassic } from "../static/classic/p.js";
import { PeopleDressSimpleIconDefault as PeopleDressSimpleIconDefaultDuotone, PeopleDressSimpleIconLight as PeopleDressSimpleIconLightDuotone, PeopleDressSimpleIconRegular as PeopleDressSimpleIconRegularDuotone, PeopleDressSimpleIconThin as PeopleDressSimpleIconThinDuotone } from "../static/duotone/p.js";
import { PeopleDressSimpleIconLight as PeopleDressSimpleIconLightSharp, PeopleDressSimpleIconRegular as PeopleDressSimpleIconRegularSharp, PeopleDressSimpleIconSolid as PeopleDressSimpleIconSolidSharp, PeopleDressSimpleIconThin as PeopleDressSimpleIconThinSharp } from "../static/sharp/p.js";
import { PeopleDressSimpleIconLight as PeopleDressSimpleIconLightSharpDuotone, PeopleDressSimpleIconRegular as PeopleDressSimpleIconRegularSharpDuotone, PeopleDressSimpleIconSolid as PeopleDressSimpleIconSolidSharpDuotone, PeopleDressSimpleIconThin as PeopleDressSimpleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleDressSimpleIconLightClassic,
    "regular": PeopleDressSimpleIconRegularClassic,
    "solid": PeopleDressSimpleIconSolidClassic,
    "thin": PeopleDressSimpleIconThinClassic,
  },
  "duotone": {
    "default": PeopleDressSimpleIconDefaultDuotone,
    "light": PeopleDressSimpleIconLightDuotone,
    "regular": PeopleDressSimpleIconRegularDuotone,
    "thin": PeopleDressSimpleIconThinDuotone,
  },
  "sharp": {
    "light": PeopleDressSimpleIconLightSharp,
    "regular": PeopleDressSimpleIconRegularSharp,
    "solid": PeopleDressSimpleIconSolidSharp,
    "thin": PeopleDressSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleDressSimpleIconLightSharpDuotone,
    "regular": PeopleDressSimpleIconRegularSharpDuotone,
    "solid": PeopleDressSimpleIconSolidSharpDuotone,
    "thin": PeopleDressSimpleIconThinSharpDuotone,
  },
};

export const PeopleDressSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
