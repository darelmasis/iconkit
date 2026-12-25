import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PartyBellIconLight as PartyBellIconLightClassic, PartyBellIconRegular as PartyBellIconRegularClassic, PartyBellIconSolid as PartyBellIconSolidClassic, PartyBellIconThin as PartyBellIconThinClassic } from "../static/classic/p.js";
import { PartyBellIconDefault as PartyBellIconDefaultDuotone, PartyBellIconLight as PartyBellIconLightDuotone, PartyBellIconRegular as PartyBellIconRegularDuotone, PartyBellIconThin as PartyBellIconThinDuotone } from "../static/duotone/p.js";
import { PartyBellIconLight as PartyBellIconLightSharp, PartyBellIconRegular as PartyBellIconRegularSharp, PartyBellIconSolid as PartyBellIconSolidSharp, PartyBellIconThin as PartyBellIconThinSharp } from "../static/sharp/p.js";
import { PartyBellIconLight as PartyBellIconLightSharpDuotone, PartyBellIconRegular as PartyBellIconRegularSharpDuotone, PartyBellIconSolid as PartyBellIconSolidSharpDuotone, PartyBellIconThin as PartyBellIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PartyBellIconLightClassic,
    "regular": PartyBellIconRegularClassic,
    "solid": PartyBellIconSolidClassic,
    "thin": PartyBellIconThinClassic,
  },
  "duotone": {
    "default": PartyBellIconDefaultDuotone,
    "light": PartyBellIconLightDuotone,
    "regular": PartyBellIconRegularDuotone,
    "thin": PartyBellIconThinDuotone,
  },
  "sharp": {
    "light": PartyBellIconLightSharp,
    "regular": PartyBellIconRegularSharp,
    "solid": PartyBellIconSolidSharp,
    "thin": PartyBellIconThinSharp,
  },
  "sharp-duotone": {
    "light": PartyBellIconLightSharpDuotone,
    "regular": PartyBellIconRegularSharpDuotone,
    "solid": PartyBellIconSolidSharpDuotone,
    "thin": PartyBellIconThinSharpDuotone,
  },
};

export const PartyBellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
