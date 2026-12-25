import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaterArrowUpIconLight as WaterArrowUpIconLightClassic, WaterArrowUpIconRegular as WaterArrowUpIconRegularClassic, WaterArrowUpIconSolid as WaterArrowUpIconSolidClassic, WaterArrowUpIconThin as WaterArrowUpIconThinClassic } from "../static/classic/w.js";
import { WaterArrowUpIconDefault as WaterArrowUpIconDefaultDuotone, WaterArrowUpIconLight as WaterArrowUpIconLightDuotone, WaterArrowUpIconRegular as WaterArrowUpIconRegularDuotone, WaterArrowUpIconThin as WaterArrowUpIconThinDuotone } from "../static/duotone/w.js";
import { WaterArrowUpIconLight as WaterArrowUpIconLightSharp, WaterArrowUpIconRegular as WaterArrowUpIconRegularSharp, WaterArrowUpIconSolid as WaterArrowUpIconSolidSharp, WaterArrowUpIconThin as WaterArrowUpIconThinSharp } from "../static/sharp/w.js";
import { WaterArrowUpIconLight as WaterArrowUpIconLightSharpDuotone, WaterArrowUpIconRegular as WaterArrowUpIconRegularSharpDuotone, WaterArrowUpIconSolid as WaterArrowUpIconSolidSharpDuotone, WaterArrowUpIconThin as WaterArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaterArrowUpIconLightClassic,
    "regular": WaterArrowUpIconRegularClassic,
    "solid": WaterArrowUpIconSolidClassic,
    "thin": WaterArrowUpIconThinClassic,
  },
  "duotone": {
    "default": WaterArrowUpIconDefaultDuotone,
    "light": WaterArrowUpIconLightDuotone,
    "regular": WaterArrowUpIconRegularDuotone,
    "thin": WaterArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": WaterArrowUpIconLightSharp,
    "regular": WaterArrowUpIconRegularSharp,
    "solid": WaterArrowUpIconSolidSharp,
    "thin": WaterArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaterArrowUpIconLightSharpDuotone,
    "regular": WaterArrowUpIconRegularSharpDuotone,
    "solid": WaterArrowUpIconSolidSharpDuotone,
    "thin": WaterArrowUpIconThinSharpDuotone,
  },
};

export const WaterArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
