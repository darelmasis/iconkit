import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PartyHornIconLight as PartyHornIconLightClassic, PartyHornIconRegular as PartyHornIconRegularClassic, PartyHornIconSolid as PartyHornIconSolidClassic, PartyHornIconThin as PartyHornIconThinClassic } from "../static/classic/p.js";
import { PartyHornIconDefault as PartyHornIconDefaultDuotone, PartyHornIconLight as PartyHornIconLightDuotone, PartyHornIconRegular as PartyHornIconRegularDuotone, PartyHornIconThin as PartyHornIconThinDuotone } from "../static/duotone/p.js";
import { PartyHornIconLight as PartyHornIconLightSharp, PartyHornIconRegular as PartyHornIconRegularSharp, PartyHornIconSolid as PartyHornIconSolidSharp, PartyHornIconThin as PartyHornIconThinSharp } from "../static/sharp/p.js";
import { PartyHornIconLight as PartyHornIconLightSharpDuotone, PartyHornIconRegular as PartyHornIconRegularSharpDuotone, PartyHornIconSolid as PartyHornIconSolidSharpDuotone, PartyHornIconThin as PartyHornIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PartyHornIconLightClassic,
    "regular": PartyHornIconRegularClassic,
    "solid": PartyHornIconSolidClassic,
    "thin": PartyHornIconThinClassic,
  },
  "duotone": {
    "default": PartyHornIconDefaultDuotone,
    "light": PartyHornIconLightDuotone,
    "regular": PartyHornIconRegularDuotone,
    "thin": PartyHornIconThinDuotone,
  },
  "sharp": {
    "light": PartyHornIconLightSharp,
    "regular": PartyHornIconRegularSharp,
    "solid": PartyHornIconSolidSharp,
    "thin": PartyHornIconThinSharp,
  },
  "sharp-duotone": {
    "light": PartyHornIconLightSharpDuotone,
    "regular": PartyHornIconRegularSharpDuotone,
    "solid": PartyHornIconSolidSharpDuotone,
    "thin": PartyHornIconThinSharpDuotone,
  },
};

export const PartyHornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
