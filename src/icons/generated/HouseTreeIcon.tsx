import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseTreeIconLight as HouseTreeIconLightClassic, HouseTreeIconRegular as HouseTreeIconRegularClassic, HouseTreeIconSolid as HouseTreeIconSolidClassic, HouseTreeIconThin as HouseTreeIconThinClassic } from "../static/classic/h.js";
import { HouseTreeIconDefault as HouseTreeIconDefaultDuotone, HouseTreeIconLight as HouseTreeIconLightDuotone, HouseTreeIconRegular as HouseTreeIconRegularDuotone, HouseTreeIconThin as HouseTreeIconThinDuotone } from "../static/duotone/h.js";
import { HouseTreeIconLight as HouseTreeIconLightSharp, HouseTreeIconRegular as HouseTreeIconRegularSharp, HouseTreeIconSolid as HouseTreeIconSolidSharp, HouseTreeIconThin as HouseTreeIconThinSharp } from "../static/sharp/h.js";
import { HouseTreeIconLight as HouseTreeIconLightSharpDuotone, HouseTreeIconRegular as HouseTreeIconRegularSharpDuotone, HouseTreeIconSolid as HouseTreeIconSolidSharpDuotone, HouseTreeIconThin as HouseTreeIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseTreeIconLightClassic,
    "regular": HouseTreeIconRegularClassic,
    "solid": HouseTreeIconSolidClassic,
    "thin": HouseTreeIconThinClassic,
  },
  "duotone": {
    "default": HouseTreeIconDefaultDuotone,
    "light": HouseTreeIconLightDuotone,
    "regular": HouseTreeIconRegularDuotone,
    "thin": HouseTreeIconThinDuotone,
  },
  "sharp": {
    "light": HouseTreeIconLightSharp,
    "regular": HouseTreeIconRegularSharp,
    "solid": HouseTreeIconSolidSharp,
    "thin": HouseTreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseTreeIconLightSharpDuotone,
    "regular": HouseTreeIconRegularSharpDuotone,
    "solid": HouseTreeIconSolidSharpDuotone,
    "thin": HouseTreeIconThinSharpDuotone,
  },
};

export const HouseTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
