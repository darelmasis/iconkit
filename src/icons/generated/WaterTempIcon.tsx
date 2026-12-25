import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaterTempIconLight as WaterTempIconLightClassic, WaterTempIconRegular as WaterTempIconRegularClassic, WaterTempIconSolid as WaterTempIconSolidClassic, WaterTempIconThin as WaterTempIconThinClassic } from "../static/classic/w.js";
import { WaterTempIconDefault as WaterTempIconDefaultDuotone, WaterTempIconLight as WaterTempIconLightDuotone, WaterTempIconRegular as WaterTempIconRegularDuotone, WaterTempIconThin as WaterTempIconThinDuotone } from "../static/duotone/w.js";
import { WaterTempIconLight as WaterTempIconLightSharp, WaterTempIconRegular as WaterTempIconRegularSharp, WaterTempIconSolid as WaterTempIconSolidSharp, WaterTempIconThin as WaterTempIconThinSharp } from "../static/sharp/w.js";
import { WaterTempIconLight as WaterTempIconLightSharpDuotone, WaterTempIconRegular as WaterTempIconRegularSharpDuotone, WaterTempIconSolid as WaterTempIconSolidSharpDuotone, WaterTempIconThin as WaterTempIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaterTempIconLightClassic,
    "regular": WaterTempIconRegularClassic,
    "solid": WaterTempIconSolidClassic,
    "thin": WaterTempIconThinClassic,
  },
  "duotone": {
    "default": WaterTempIconDefaultDuotone,
    "light": WaterTempIconLightDuotone,
    "regular": WaterTempIconRegularDuotone,
    "thin": WaterTempIconThinDuotone,
  },
  "sharp": {
    "light": WaterTempIconLightSharp,
    "regular": WaterTempIconRegularSharp,
    "solid": WaterTempIconSolidSharp,
    "thin": WaterTempIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaterTempIconLightSharpDuotone,
    "regular": WaterTempIconRegularSharpDuotone,
    "solid": WaterTempIconSolidSharpDuotone,
    "thin": WaterTempIconThinSharpDuotone,
  },
};

export const WaterTempIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
