import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HikingIconLight as HikingIconLightClassic, HikingIconRegular as HikingIconRegularClassic, HikingIconSolid as HikingIconSolidClassic, HikingIconThin as HikingIconThinClassic } from "../static/classic/h.js";
import { HikingIconDefault as HikingIconDefaultDuotone, HikingIconLight as HikingIconLightDuotone, HikingIconRegular as HikingIconRegularDuotone, HikingIconThin as HikingIconThinDuotone } from "../static/duotone/h.js";
import { HikingIconLight as HikingIconLightSharp, HikingIconRegular as HikingIconRegularSharp, HikingIconSolid as HikingIconSolidSharp, HikingIconThin as HikingIconThinSharp } from "../static/sharp/h.js";
import { HikingIconLight as HikingIconLightSharpDuotone, HikingIconRegular as HikingIconRegularSharpDuotone, HikingIconSolid as HikingIconSolidSharpDuotone, HikingIconThin as HikingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HikingIconLightClassic,
    "regular": HikingIconRegularClassic,
    "solid": HikingIconSolidClassic,
    "thin": HikingIconThinClassic,
  },
  "duotone": {
    "default": HikingIconDefaultDuotone,
    "light": HikingIconLightDuotone,
    "regular": HikingIconRegularDuotone,
    "thin": HikingIconThinDuotone,
  },
  "sharp": {
    "light": HikingIconLightSharp,
    "regular": HikingIconRegularSharp,
    "solid": HikingIconSolidSharp,
    "thin": HikingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HikingIconLightSharpDuotone,
    "regular": HikingIconRegularSharpDuotone,
    "solid": HikingIconSolidSharpDuotone,
    "thin": HikingIconThinSharpDuotone,
  },
};

export const HikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
