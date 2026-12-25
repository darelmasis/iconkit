import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseChimneyWindowIconLight as HouseChimneyWindowIconLightClassic, HouseChimneyWindowIconRegular as HouseChimneyWindowIconRegularClassic, HouseChimneyWindowIconSolid as HouseChimneyWindowIconSolidClassic, HouseChimneyWindowIconThin as HouseChimneyWindowIconThinClassic } from "../static/classic/h.js";
import { HouseChimneyWindowIconDefault as HouseChimneyWindowIconDefaultDuotone, HouseChimneyWindowIconLight as HouseChimneyWindowIconLightDuotone, HouseChimneyWindowIconRegular as HouseChimneyWindowIconRegularDuotone, HouseChimneyWindowIconThin as HouseChimneyWindowIconThinDuotone } from "../static/duotone/h.js";
import { HouseChimneyWindowIconLight as HouseChimneyWindowIconLightSharp, HouseChimneyWindowIconRegular as HouseChimneyWindowIconRegularSharp, HouseChimneyWindowIconSolid as HouseChimneyWindowIconSolidSharp, HouseChimneyWindowIconThin as HouseChimneyWindowIconThinSharp } from "../static/sharp/h.js";
import { HouseChimneyWindowIconLight as HouseChimneyWindowIconLightSharpDuotone, HouseChimneyWindowIconRegular as HouseChimneyWindowIconRegularSharpDuotone, HouseChimneyWindowIconSolid as HouseChimneyWindowIconSolidSharpDuotone, HouseChimneyWindowIconThin as HouseChimneyWindowIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseChimneyWindowIconLightClassic,
    "regular": HouseChimneyWindowIconRegularClassic,
    "solid": HouseChimneyWindowIconSolidClassic,
    "thin": HouseChimneyWindowIconThinClassic,
  },
  "duotone": {
    "default": HouseChimneyWindowIconDefaultDuotone,
    "light": HouseChimneyWindowIconLightDuotone,
    "regular": HouseChimneyWindowIconRegularDuotone,
    "thin": HouseChimneyWindowIconThinDuotone,
  },
  "sharp": {
    "light": HouseChimneyWindowIconLightSharp,
    "regular": HouseChimneyWindowIconRegularSharp,
    "solid": HouseChimneyWindowIconSolidSharp,
    "thin": HouseChimneyWindowIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseChimneyWindowIconLightSharpDuotone,
    "regular": HouseChimneyWindowIconRegularSharpDuotone,
    "solid": HouseChimneyWindowIconSolidSharpDuotone,
    "thin": HouseChimneyWindowIconThinSharpDuotone,
  },
};

export const HouseChimneyWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
