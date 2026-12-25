import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoPlusIconLight as VideoPlusIconLightClassic, VideoPlusIconRegular as VideoPlusIconRegularClassic, VideoPlusIconSolid as VideoPlusIconSolidClassic, VideoPlusIconThin as VideoPlusIconThinClassic } from "../static/classic/v.js";
import { VideoPlusIconDefault as VideoPlusIconDefaultDuotone, VideoPlusIconLight as VideoPlusIconLightDuotone, VideoPlusIconRegular as VideoPlusIconRegularDuotone, VideoPlusIconThin as VideoPlusIconThinDuotone } from "../static/duotone/v.js";
import { VideoPlusIconLight as VideoPlusIconLightSharp, VideoPlusIconRegular as VideoPlusIconRegularSharp, VideoPlusIconSolid as VideoPlusIconSolidSharp, VideoPlusIconThin as VideoPlusIconThinSharp } from "../static/sharp/v.js";
import { VideoPlusIconLight as VideoPlusIconLightSharpDuotone, VideoPlusIconRegular as VideoPlusIconRegularSharpDuotone, VideoPlusIconSolid as VideoPlusIconSolidSharpDuotone, VideoPlusIconThin as VideoPlusIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VideoPlusIconLightClassic,
    "regular": VideoPlusIconRegularClassic,
    "solid": VideoPlusIconSolidClassic,
    "thin": VideoPlusIconThinClassic,
  },
  "duotone": {
    "default": VideoPlusIconDefaultDuotone,
    "light": VideoPlusIconLightDuotone,
    "regular": VideoPlusIconRegularDuotone,
    "thin": VideoPlusIconThinDuotone,
  },
  "sharp": {
    "light": VideoPlusIconLightSharp,
    "regular": VideoPlusIconRegularSharp,
    "solid": VideoPlusIconSolidSharp,
    "thin": VideoPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoPlusIconLightSharpDuotone,
    "regular": VideoPlusIconRegularSharpDuotone,
    "solid": VideoPlusIconSolidSharpDuotone,
    "thin": VideoPlusIconThinSharpDuotone,
  },
};

export const VideoPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
