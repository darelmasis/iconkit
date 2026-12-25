import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseChimneyBlankIconLight as HouseChimneyBlankIconLightClassic, HouseChimneyBlankIconRegular as HouseChimneyBlankIconRegularClassic, HouseChimneyBlankIconSolid as HouseChimneyBlankIconSolidClassic, HouseChimneyBlankIconThin as HouseChimneyBlankIconThinClassic } from "../static/classic/h.js";
import { HouseChimneyBlankIconDefault as HouseChimneyBlankIconDefaultDuotone, HouseChimneyBlankIconLight as HouseChimneyBlankIconLightDuotone, HouseChimneyBlankIconRegular as HouseChimneyBlankIconRegularDuotone, HouseChimneyBlankIconThin as HouseChimneyBlankIconThinDuotone } from "../static/duotone/h.js";
import { HouseChimneyBlankIconLight as HouseChimneyBlankIconLightSharp, HouseChimneyBlankIconRegular as HouseChimneyBlankIconRegularSharp, HouseChimneyBlankIconSolid as HouseChimneyBlankIconSolidSharp, HouseChimneyBlankIconThin as HouseChimneyBlankIconThinSharp } from "../static/sharp/h.js";
import { HouseChimneyBlankIconLight as HouseChimneyBlankIconLightSharpDuotone, HouseChimneyBlankIconRegular as HouseChimneyBlankIconRegularSharpDuotone, HouseChimneyBlankIconSolid as HouseChimneyBlankIconSolidSharpDuotone, HouseChimneyBlankIconThin as HouseChimneyBlankIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseChimneyBlankIconLightClassic,
    "regular": HouseChimneyBlankIconRegularClassic,
    "solid": HouseChimneyBlankIconSolidClassic,
    "thin": HouseChimneyBlankIconThinClassic,
  },
  "duotone": {
    "default": HouseChimneyBlankIconDefaultDuotone,
    "light": HouseChimneyBlankIconLightDuotone,
    "regular": HouseChimneyBlankIconRegularDuotone,
    "thin": HouseChimneyBlankIconThinDuotone,
  },
  "sharp": {
    "light": HouseChimneyBlankIconLightSharp,
    "regular": HouseChimneyBlankIconRegularSharp,
    "solid": HouseChimneyBlankIconSolidSharp,
    "thin": HouseChimneyBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseChimneyBlankIconLightSharpDuotone,
    "regular": HouseChimneyBlankIconRegularSharpDuotone,
    "solid": HouseChimneyBlankIconSolidSharpDuotone,
    "thin": HouseChimneyBlankIconThinSharpDuotone,
  },
};

export const HouseChimneyBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
