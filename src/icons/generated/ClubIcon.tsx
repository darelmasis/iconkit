import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClubIconLight as ClubIconLightClassic, ClubIconRegular as ClubIconRegularClassic, ClubIconSolid as ClubIconSolidClassic, ClubIconThin as ClubIconThinClassic } from "../static/classic/c.js";
import { ClubIconDefault as ClubIconDefaultDuotone, ClubIconLight as ClubIconLightDuotone, ClubIconRegular as ClubIconRegularDuotone, ClubIconThin as ClubIconThinDuotone } from "../static/duotone/c.js";
import { ClubIconLight as ClubIconLightSharp, ClubIconRegular as ClubIconRegularSharp, ClubIconSolid as ClubIconSolidSharp, ClubIconThin as ClubIconThinSharp } from "../static/sharp/c.js";
import { ClubIconLight as ClubIconLightSharpDuotone, ClubIconRegular as ClubIconRegularSharpDuotone, ClubIconSolid as ClubIconSolidSharpDuotone, ClubIconThin as ClubIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClubIconLightClassic,
    "regular": ClubIconRegularClassic,
    "solid": ClubIconSolidClassic,
    "thin": ClubIconThinClassic,
  },
  "duotone": {
    "default": ClubIconDefaultDuotone,
    "light": ClubIconLightDuotone,
    "regular": ClubIconRegularDuotone,
    "thin": ClubIconThinDuotone,
  },
  "sharp": {
    "light": ClubIconLightSharp,
    "regular": ClubIconRegularSharp,
    "solid": ClubIconSolidSharp,
    "thin": ClubIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClubIconLightSharpDuotone,
    "regular": ClubIconRegularSharpDuotone,
    "solid": ClubIconSolidSharpDuotone,
    "thin": ClubIconThinSharpDuotone,
  },
};

export const ClubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
