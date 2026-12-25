import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseFloodIconLight as HouseFloodIconLightClassic, HouseFloodIconRegular as HouseFloodIconRegularClassic, HouseFloodIconSolid as HouseFloodIconSolidClassic, HouseFloodIconThin as HouseFloodIconThinClassic } from "../static/classic/h.js";
import { HouseFloodIconDefault as HouseFloodIconDefaultDuotone, HouseFloodIconLight as HouseFloodIconLightDuotone, HouseFloodIconRegular as HouseFloodIconRegularDuotone, HouseFloodIconThin as HouseFloodIconThinDuotone } from "../static/duotone/h.js";
import { HouseFloodIconLight as HouseFloodIconLightSharp, HouseFloodIconRegular as HouseFloodIconRegularSharp, HouseFloodIconSolid as HouseFloodIconSolidSharp, HouseFloodIconThin as HouseFloodIconThinSharp } from "../static/sharp/h.js";
import { HouseFloodIconLight as HouseFloodIconLightSharpDuotone, HouseFloodIconRegular as HouseFloodIconRegularSharpDuotone, HouseFloodIconSolid as HouseFloodIconSolidSharpDuotone, HouseFloodIconThin as HouseFloodIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseFloodIconLightClassic,
    "regular": HouseFloodIconRegularClassic,
    "solid": HouseFloodIconSolidClassic,
    "thin": HouseFloodIconThinClassic,
  },
  "duotone": {
    "default": HouseFloodIconDefaultDuotone,
    "light": HouseFloodIconLightDuotone,
    "regular": HouseFloodIconRegularDuotone,
    "thin": HouseFloodIconThinDuotone,
  },
  "sharp": {
    "light": HouseFloodIconLightSharp,
    "regular": HouseFloodIconRegularSharp,
    "solid": HouseFloodIconSolidSharp,
    "thin": HouseFloodIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseFloodIconLightSharpDuotone,
    "regular": HouseFloodIconRegularSharpDuotone,
    "solid": HouseFloodIconSolidSharpDuotone,
    "thin": HouseFloodIconThinSharpDuotone,
  },
};

export const HouseFloodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
