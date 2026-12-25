import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseChimneyUserIconLight as HouseChimneyUserIconLightClassic, HouseChimneyUserIconRegular as HouseChimneyUserIconRegularClassic, HouseChimneyUserIconSolid as HouseChimneyUserIconSolidClassic, HouseChimneyUserIconThin as HouseChimneyUserIconThinClassic } from "../static/classic/h.js";
import { HouseChimneyUserIconDefault as HouseChimneyUserIconDefaultDuotone, HouseChimneyUserIconLight as HouseChimneyUserIconLightDuotone, HouseChimneyUserIconRegular as HouseChimneyUserIconRegularDuotone, HouseChimneyUserIconThin as HouseChimneyUserIconThinDuotone } from "../static/duotone/h.js";
import { HouseChimneyUserIconLight as HouseChimneyUserIconLightSharp, HouseChimneyUserIconRegular as HouseChimneyUserIconRegularSharp, HouseChimneyUserIconSolid as HouseChimneyUserIconSolidSharp, HouseChimneyUserIconThin as HouseChimneyUserIconThinSharp } from "../static/sharp/h.js";
import { HouseChimneyUserIconLight as HouseChimneyUserIconLightSharpDuotone, HouseChimneyUserIconRegular as HouseChimneyUserIconRegularSharpDuotone, HouseChimneyUserIconSolid as HouseChimneyUserIconSolidSharpDuotone, HouseChimneyUserIconThin as HouseChimneyUserIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseChimneyUserIconLightClassic,
    "regular": HouseChimneyUserIconRegularClassic,
    "solid": HouseChimneyUserIconSolidClassic,
    "thin": HouseChimneyUserIconThinClassic,
  },
  "duotone": {
    "default": HouseChimneyUserIconDefaultDuotone,
    "light": HouseChimneyUserIconLightDuotone,
    "regular": HouseChimneyUserIconRegularDuotone,
    "thin": HouseChimneyUserIconThinDuotone,
  },
  "sharp": {
    "light": HouseChimneyUserIconLightSharp,
    "regular": HouseChimneyUserIconRegularSharp,
    "solid": HouseChimneyUserIconSolidSharp,
    "thin": HouseChimneyUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseChimneyUserIconLightSharpDuotone,
    "regular": HouseChimneyUserIconRegularSharpDuotone,
    "solid": HouseChimneyUserIconSolidSharpDuotone,
    "thin": HouseChimneyUserIconThinSharpDuotone,
  },
};

export const HouseChimneyUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
