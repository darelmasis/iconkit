import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseWindowIconLight as HouseWindowIconLightClassic, HouseWindowIconRegular as HouseWindowIconRegularClassic, HouseWindowIconSolid as HouseWindowIconSolidClassic, HouseWindowIconThin as HouseWindowIconThinClassic } from "../static/classic/h.js";
import { HouseWindowIconDefault as HouseWindowIconDefaultDuotone, HouseWindowIconLight as HouseWindowIconLightDuotone, HouseWindowIconRegular as HouseWindowIconRegularDuotone, HouseWindowIconThin as HouseWindowIconThinDuotone } from "../static/duotone/h.js";
import { HouseWindowIconLight as HouseWindowIconLightSharp, HouseWindowIconRegular as HouseWindowIconRegularSharp, HouseWindowIconSolid as HouseWindowIconSolidSharp, HouseWindowIconThin as HouseWindowIconThinSharp } from "../static/sharp/h.js";
import { HouseWindowIconLight as HouseWindowIconLightSharpDuotone, HouseWindowIconRegular as HouseWindowIconRegularSharpDuotone, HouseWindowIconSolid as HouseWindowIconSolidSharpDuotone, HouseWindowIconThin as HouseWindowIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseWindowIconLightClassic,
    "regular": HouseWindowIconRegularClassic,
    "solid": HouseWindowIconSolidClassic,
    "thin": HouseWindowIconThinClassic,
  },
  "duotone": {
    "default": HouseWindowIconDefaultDuotone,
    "light": HouseWindowIconLightDuotone,
    "regular": HouseWindowIconRegularDuotone,
    "thin": HouseWindowIconThinDuotone,
  },
  "sharp": {
    "light": HouseWindowIconLightSharp,
    "regular": HouseWindowIconRegularSharp,
    "solid": HouseWindowIconSolidSharp,
    "thin": HouseWindowIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseWindowIconLightSharpDuotone,
    "regular": HouseWindowIconRegularSharpDuotone,
    "solid": HouseWindowIconSolidSharpDuotone,
    "thin": HouseWindowIconThinSharpDuotone,
  },
};

export const HouseWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
