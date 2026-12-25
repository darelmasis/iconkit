import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseFloodWaterIconLight as HouseFloodWaterIconLightClassic, HouseFloodWaterIconRegular as HouseFloodWaterIconRegularClassic, HouseFloodWaterIconSolid as HouseFloodWaterIconSolidClassic, HouseFloodWaterIconThin as HouseFloodWaterIconThinClassic } from "../static/classic/h.js";
import { HouseFloodWaterIconDefault as HouseFloodWaterIconDefaultDuotone, HouseFloodWaterIconLight as HouseFloodWaterIconLightDuotone, HouseFloodWaterIconRegular as HouseFloodWaterIconRegularDuotone, HouseFloodWaterIconThin as HouseFloodWaterIconThinDuotone } from "../static/duotone/h.js";
import { HouseFloodWaterIconLight as HouseFloodWaterIconLightSharp, HouseFloodWaterIconRegular as HouseFloodWaterIconRegularSharp, HouseFloodWaterIconSolid as HouseFloodWaterIconSolidSharp, HouseFloodWaterIconThin as HouseFloodWaterIconThinSharp } from "../static/sharp/h.js";
import { HouseFloodWaterIconLight as HouseFloodWaterIconLightSharpDuotone, HouseFloodWaterIconRegular as HouseFloodWaterIconRegularSharpDuotone, HouseFloodWaterIconSolid as HouseFloodWaterIconSolidSharpDuotone, HouseFloodWaterIconThin as HouseFloodWaterIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseFloodWaterIconLightClassic,
    "regular": HouseFloodWaterIconRegularClassic,
    "solid": HouseFloodWaterIconSolidClassic,
    "thin": HouseFloodWaterIconThinClassic,
  },
  "duotone": {
    "default": HouseFloodWaterIconDefaultDuotone,
    "light": HouseFloodWaterIconLightDuotone,
    "regular": HouseFloodWaterIconRegularDuotone,
    "thin": HouseFloodWaterIconThinDuotone,
  },
  "sharp": {
    "light": HouseFloodWaterIconLightSharp,
    "regular": HouseFloodWaterIconRegularSharp,
    "solid": HouseFloodWaterIconSolidSharp,
    "thin": HouseFloodWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseFloodWaterIconLightSharpDuotone,
    "regular": HouseFloodWaterIconRegularSharpDuotone,
    "solid": HouseFloodWaterIconSolidSharpDuotone,
    "thin": HouseFloodWaterIconThinSharpDuotone,
  },
};

export const HouseFloodWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
