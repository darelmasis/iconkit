import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaterArrowDownIconLight as WaterArrowDownIconLightClassic, WaterArrowDownIconRegular as WaterArrowDownIconRegularClassic, WaterArrowDownIconSolid as WaterArrowDownIconSolidClassic, WaterArrowDownIconThin as WaterArrowDownIconThinClassic } from "../static/classic/w.js";
import { WaterArrowDownIconDefault as WaterArrowDownIconDefaultDuotone, WaterArrowDownIconLight as WaterArrowDownIconLightDuotone, WaterArrowDownIconRegular as WaterArrowDownIconRegularDuotone, WaterArrowDownIconThin as WaterArrowDownIconThinDuotone } from "../static/duotone/w.js";
import { WaterArrowDownIconLight as WaterArrowDownIconLightSharp, WaterArrowDownIconRegular as WaterArrowDownIconRegularSharp, WaterArrowDownIconSolid as WaterArrowDownIconSolidSharp, WaterArrowDownIconThin as WaterArrowDownIconThinSharp } from "../static/sharp/w.js";
import { WaterArrowDownIconLight as WaterArrowDownIconLightSharpDuotone, WaterArrowDownIconRegular as WaterArrowDownIconRegularSharpDuotone, WaterArrowDownIconSolid as WaterArrowDownIconSolidSharpDuotone, WaterArrowDownIconThin as WaterArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaterArrowDownIconLightClassic,
    "regular": WaterArrowDownIconRegularClassic,
    "solid": WaterArrowDownIconSolidClassic,
    "thin": WaterArrowDownIconThinClassic,
  },
  "duotone": {
    "default": WaterArrowDownIconDefaultDuotone,
    "light": WaterArrowDownIconLightDuotone,
    "regular": WaterArrowDownIconRegularDuotone,
    "thin": WaterArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": WaterArrowDownIconLightSharp,
    "regular": WaterArrowDownIconRegularSharp,
    "solid": WaterArrowDownIconSolidSharp,
    "thin": WaterArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaterArrowDownIconLightSharpDuotone,
    "regular": WaterArrowDownIconRegularSharpDuotone,
    "solid": WaterArrowDownIconSolidSharpDuotone,
    "thin": WaterArrowDownIconThinSharpDuotone,
  },
};

export const WaterArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
