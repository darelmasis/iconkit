import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseChimneyHeartIconLight as HouseChimneyHeartIconLightClassic, HouseChimneyHeartIconRegular as HouseChimneyHeartIconRegularClassic, HouseChimneyHeartIconSolid as HouseChimneyHeartIconSolidClassic, HouseChimneyHeartIconThin as HouseChimneyHeartIconThinClassic } from "../static/classic/h.js";
import { HouseChimneyHeartIconDefault as HouseChimneyHeartIconDefaultDuotone, HouseChimneyHeartIconLight as HouseChimneyHeartIconLightDuotone, HouseChimneyHeartIconRegular as HouseChimneyHeartIconRegularDuotone, HouseChimneyHeartIconThin as HouseChimneyHeartIconThinDuotone } from "../static/duotone/h.js";
import { HouseChimneyHeartIconLight as HouseChimneyHeartIconLightSharp, HouseChimneyHeartIconRegular as HouseChimneyHeartIconRegularSharp, HouseChimneyHeartIconSolid as HouseChimneyHeartIconSolidSharp, HouseChimneyHeartIconThin as HouseChimneyHeartIconThinSharp } from "../static/sharp/h.js";
import { HouseChimneyHeartIconLight as HouseChimneyHeartIconLightSharpDuotone, HouseChimneyHeartIconRegular as HouseChimneyHeartIconRegularSharpDuotone, HouseChimneyHeartIconSolid as HouseChimneyHeartIconSolidSharpDuotone, HouseChimneyHeartIconThin as HouseChimneyHeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseChimneyHeartIconLightClassic,
    "regular": HouseChimneyHeartIconRegularClassic,
    "solid": HouseChimneyHeartIconSolidClassic,
    "thin": HouseChimneyHeartIconThinClassic,
  },
  "duotone": {
    "default": HouseChimneyHeartIconDefaultDuotone,
    "light": HouseChimneyHeartIconLightDuotone,
    "regular": HouseChimneyHeartIconRegularDuotone,
    "thin": HouseChimneyHeartIconThinDuotone,
  },
  "sharp": {
    "light": HouseChimneyHeartIconLightSharp,
    "regular": HouseChimneyHeartIconRegularSharp,
    "solid": HouseChimneyHeartIconSolidSharp,
    "thin": HouseChimneyHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseChimneyHeartIconLightSharpDuotone,
    "regular": HouseChimneyHeartIconRegularSharpDuotone,
    "solid": HouseChimneyHeartIconSolidSharpDuotone,
    "thin": HouseChimneyHeartIconThinSharpDuotone,
  },
};

export const HouseChimneyHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
