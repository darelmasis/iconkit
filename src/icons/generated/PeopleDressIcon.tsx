import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleDressIconLight as PeopleDressIconLightClassic, PeopleDressIconRegular as PeopleDressIconRegularClassic, PeopleDressIconSolid as PeopleDressIconSolidClassic, PeopleDressIconThin as PeopleDressIconThinClassic } from "../static/classic/p.js";
import { PeopleDressIconDefault as PeopleDressIconDefaultDuotone, PeopleDressIconLight as PeopleDressIconLightDuotone, PeopleDressIconRegular as PeopleDressIconRegularDuotone, PeopleDressIconThin as PeopleDressIconThinDuotone } from "../static/duotone/p.js";
import { PeopleDressIconLight as PeopleDressIconLightSharp, PeopleDressIconRegular as PeopleDressIconRegularSharp, PeopleDressIconSolid as PeopleDressIconSolidSharp, PeopleDressIconThin as PeopleDressIconThinSharp } from "../static/sharp/p.js";
import { PeopleDressIconLight as PeopleDressIconLightSharpDuotone, PeopleDressIconRegular as PeopleDressIconRegularSharpDuotone, PeopleDressIconSolid as PeopleDressIconSolidSharpDuotone, PeopleDressIconThin as PeopleDressIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleDressIconLightClassic,
    "regular": PeopleDressIconRegularClassic,
    "solid": PeopleDressIconSolidClassic,
    "thin": PeopleDressIconThinClassic,
  },
  "duotone": {
    "default": PeopleDressIconDefaultDuotone,
    "light": PeopleDressIconLightDuotone,
    "regular": PeopleDressIconRegularDuotone,
    "thin": PeopleDressIconThinDuotone,
  },
  "sharp": {
    "light": PeopleDressIconLightSharp,
    "regular": PeopleDressIconRegularSharp,
    "solid": PeopleDressIconSolidSharp,
    "thin": PeopleDressIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleDressIconLightSharpDuotone,
    "regular": PeopleDressIconRegularSharpDuotone,
    "solid": PeopleDressIconSolidSharpDuotone,
    "thin": PeopleDressIconThinSharpDuotone,
  },
};

export const PeopleDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
