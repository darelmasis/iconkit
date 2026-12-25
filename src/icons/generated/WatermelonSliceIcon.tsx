import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WatermelonSliceIconLight as WatermelonSliceIconLightClassic, WatermelonSliceIconRegular as WatermelonSliceIconRegularClassic, WatermelonSliceIconSolid as WatermelonSliceIconSolidClassic, WatermelonSliceIconThin as WatermelonSliceIconThinClassic } from "../static/classic/w.js";
import { WatermelonSliceIconDefault as WatermelonSliceIconDefaultDuotone, WatermelonSliceIconLight as WatermelonSliceIconLightDuotone, WatermelonSliceIconRegular as WatermelonSliceIconRegularDuotone, WatermelonSliceIconThin as WatermelonSliceIconThinDuotone } from "../static/duotone/w.js";
import { WatermelonSliceIconLight as WatermelonSliceIconLightSharp, WatermelonSliceIconRegular as WatermelonSliceIconRegularSharp, WatermelonSliceIconSolid as WatermelonSliceIconSolidSharp, WatermelonSliceIconThin as WatermelonSliceIconThinSharp } from "../static/sharp/w.js";
import { WatermelonSliceIconLight as WatermelonSliceIconLightSharpDuotone, WatermelonSliceIconRegular as WatermelonSliceIconRegularSharpDuotone, WatermelonSliceIconSolid as WatermelonSliceIconSolidSharpDuotone, WatermelonSliceIconThin as WatermelonSliceIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WatermelonSliceIconLightClassic,
    "regular": WatermelonSliceIconRegularClassic,
    "solid": WatermelonSliceIconSolidClassic,
    "thin": WatermelonSliceIconThinClassic,
  },
  "duotone": {
    "default": WatermelonSliceIconDefaultDuotone,
    "light": WatermelonSliceIconLightDuotone,
    "regular": WatermelonSliceIconRegularDuotone,
    "thin": WatermelonSliceIconThinDuotone,
  },
  "sharp": {
    "light": WatermelonSliceIconLightSharp,
    "regular": WatermelonSliceIconRegularSharp,
    "solid": WatermelonSliceIconSolidSharp,
    "thin": WatermelonSliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": WatermelonSliceIconLightSharpDuotone,
    "regular": WatermelonSliceIconRegularSharpDuotone,
    "solid": WatermelonSliceIconSolidSharpDuotone,
    "thin": WatermelonSliceIconThinSharpDuotone,
  },
};

export const WatermelonSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
