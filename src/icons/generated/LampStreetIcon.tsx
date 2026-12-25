import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LampStreetIconLight as LampStreetIconLightClassic, LampStreetIconRegular as LampStreetIconRegularClassic, LampStreetIconSolid as LampStreetIconSolidClassic, LampStreetIconThin as LampStreetIconThinClassic } from "../static/classic/l.js";
import { LampStreetIconDefault as LampStreetIconDefaultDuotone, LampStreetIconLight as LampStreetIconLightDuotone, LampStreetIconRegular as LampStreetIconRegularDuotone, LampStreetIconThin as LampStreetIconThinDuotone } from "../static/duotone/l.js";
import { LampStreetIconLight as LampStreetIconLightSharp, LampStreetIconRegular as LampStreetIconRegularSharp, LampStreetIconSolid as LampStreetIconSolidSharp, LampStreetIconThin as LampStreetIconThinSharp } from "../static/sharp/l.js";
import { LampStreetIconLight as LampStreetIconLightSharpDuotone, LampStreetIconRegular as LampStreetIconRegularSharpDuotone, LampStreetIconSolid as LampStreetIconSolidSharpDuotone, LampStreetIconThin as LampStreetIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LampStreetIconLightClassic,
    "regular": LampStreetIconRegularClassic,
    "solid": LampStreetIconSolidClassic,
    "thin": LampStreetIconThinClassic,
  },
  "duotone": {
    "default": LampStreetIconDefaultDuotone,
    "light": LampStreetIconLightDuotone,
    "regular": LampStreetIconRegularDuotone,
    "thin": LampStreetIconThinDuotone,
  },
  "sharp": {
    "light": LampStreetIconLightSharp,
    "regular": LampStreetIconRegularSharp,
    "solid": LampStreetIconSolidSharp,
    "thin": LampStreetIconThinSharp,
  },
  "sharp-duotone": {
    "light": LampStreetIconLightSharpDuotone,
    "regular": LampStreetIconRegularSharpDuotone,
    "solid": LampStreetIconSolidSharpDuotone,
    "thin": LampStreetIconThinSharpDuotone,
  },
};

export const LampStreetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
