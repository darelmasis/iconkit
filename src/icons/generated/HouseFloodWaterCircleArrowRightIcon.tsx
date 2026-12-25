import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseFloodWaterCircleArrowRightIconLight as HouseFloodWaterCircleArrowRightIconLightClassic, HouseFloodWaterCircleArrowRightIconRegular as HouseFloodWaterCircleArrowRightIconRegularClassic, HouseFloodWaterCircleArrowRightIconSolid as HouseFloodWaterCircleArrowRightIconSolidClassic, HouseFloodWaterCircleArrowRightIconThin as HouseFloodWaterCircleArrowRightIconThinClassic } from "../static/classic/h.js";
import { HouseFloodWaterCircleArrowRightIconDefault as HouseFloodWaterCircleArrowRightIconDefaultDuotone, HouseFloodWaterCircleArrowRightIconLight as HouseFloodWaterCircleArrowRightIconLightDuotone, HouseFloodWaterCircleArrowRightIconRegular as HouseFloodWaterCircleArrowRightIconRegularDuotone, HouseFloodWaterCircleArrowRightIconThin as HouseFloodWaterCircleArrowRightIconThinDuotone } from "../static/duotone/h.js";
import { HouseFloodWaterCircleArrowRightIconLight as HouseFloodWaterCircleArrowRightIconLightSharp, HouseFloodWaterCircleArrowRightIconRegular as HouseFloodWaterCircleArrowRightIconRegularSharp, HouseFloodWaterCircleArrowRightIconSolid as HouseFloodWaterCircleArrowRightIconSolidSharp, HouseFloodWaterCircleArrowRightIconThin as HouseFloodWaterCircleArrowRightIconThinSharp } from "../static/sharp/h.js";
import { HouseFloodWaterCircleArrowRightIconLight as HouseFloodWaterCircleArrowRightIconLightSharpDuotone, HouseFloodWaterCircleArrowRightIconRegular as HouseFloodWaterCircleArrowRightIconRegularSharpDuotone, HouseFloodWaterCircleArrowRightIconSolid as HouseFloodWaterCircleArrowRightIconSolidSharpDuotone, HouseFloodWaterCircleArrowRightIconThin as HouseFloodWaterCircleArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseFloodWaterCircleArrowRightIconLightClassic,
    "regular": HouseFloodWaterCircleArrowRightIconRegularClassic,
    "solid": HouseFloodWaterCircleArrowRightIconSolidClassic,
    "thin": HouseFloodWaterCircleArrowRightIconThinClassic,
  },
  "duotone": {
    "default": HouseFloodWaterCircleArrowRightIconDefaultDuotone,
    "light": HouseFloodWaterCircleArrowRightIconLightDuotone,
    "regular": HouseFloodWaterCircleArrowRightIconRegularDuotone,
    "thin": HouseFloodWaterCircleArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": HouseFloodWaterCircleArrowRightIconLightSharp,
    "regular": HouseFloodWaterCircleArrowRightIconRegularSharp,
    "solid": HouseFloodWaterCircleArrowRightIconSolidSharp,
    "thin": HouseFloodWaterCircleArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseFloodWaterCircleArrowRightIconLightSharpDuotone,
    "regular": HouseFloodWaterCircleArrowRightIconRegularSharpDuotone,
    "solid": HouseFloodWaterCircleArrowRightIconSolidSharpDuotone,
    "thin": HouseFloodWaterCircleArrowRightIconThinSharpDuotone,
  },
};

export const HouseFloodWaterCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
