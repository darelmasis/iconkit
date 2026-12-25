import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartBrokenIconLight as HeartBrokenIconLightClassic, HeartBrokenIconRegular as HeartBrokenIconRegularClassic, HeartBrokenIconSolid as HeartBrokenIconSolidClassic, HeartBrokenIconThin as HeartBrokenIconThinClassic } from "../static/classic/h.js";
import { HeartBrokenIconDefault as HeartBrokenIconDefaultDuotone, HeartBrokenIconLight as HeartBrokenIconLightDuotone, HeartBrokenIconRegular as HeartBrokenIconRegularDuotone, HeartBrokenIconThin as HeartBrokenIconThinDuotone } from "../static/duotone/h.js";
import { HeartBrokenIconLight as HeartBrokenIconLightSharp, HeartBrokenIconRegular as HeartBrokenIconRegularSharp, HeartBrokenIconSolid as HeartBrokenIconSolidSharp, HeartBrokenIconThin as HeartBrokenIconThinSharp } from "../static/sharp/h.js";
import { HeartBrokenIconLight as HeartBrokenIconLightSharpDuotone, HeartBrokenIconRegular as HeartBrokenIconRegularSharpDuotone, HeartBrokenIconSolid as HeartBrokenIconSolidSharpDuotone, HeartBrokenIconThin as HeartBrokenIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartBrokenIconLightClassic,
    "regular": HeartBrokenIconRegularClassic,
    "solid": HeartBrokenIconSolidClassic,
    "thin": HeartBrokenIconThinClassic,
  },
  "duotone": {
    "default": HeartBrokenIconDefaultDuotone,
    "light": HeartBrokenIconLightDuotone,
    "regular": HeartBrokenIconRegularDuotone,
    "thin": HeartBrokenIconThinDuotone,
  },
  "sharp": {
    "light": HeartBrokenIconLightSharp,
    "regular": HeartBrokenIconRegularSharp,
    "solid": HeartBrokenIconSolidSharp,
    "thin": HeartBrokenIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartBrokenIconLightSharpDuotone,
    "regular": HeartBrokenIconRegularSharpDuotone,
    "solid": HeartBrokenIconSolidSharpDuotone,
    "thin": HeartBrokenIconThinSharpDuotone,
  },
};

export const HeartBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
