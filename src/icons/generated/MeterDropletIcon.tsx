import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeterDropletIconLight as MeterDropletIconLightClassic, MeterDropletIconRegular as MeterDropletIconRegularClassic, MeterDropletIconSolid as MeterDropletIconSolidClassic, MeterDropletIconThin as MeterDropletIconThinClassic } from "../static/classic/m.js";
import { MeterDropletIconDefault as MeterDropletIconDefaultDuotone, MeterDropletIconLight as MeterDropletIconLightDuotone, MeterDropletIconRegular as MeterDropletIconRegularDuotone, MeterDropletIconThin as MeterDropletIconThinDuotone } from "../static/duotone/m.js";
import { MeterDropletIconLight as MeterDropletIconLightSharp, MeterDropletIconRegular as MeterDropletIconRegularSharp, MeterDropletIconSolid as MeterDropletIconSolidSharp, MeterDropletIconThin as MeterDropletIconThinSharp } from "../static/sharp/m.js";
import { MeterDropletIconLight as MeterDropletIconLightSharpDuotone, MeterDropletIconRegular as MeterDropletIconRegularSharpDuotone, MeterDropletIconSolid as MeterDropletIconSolidSharpDuotone, MeterDropletIconThin as MeterDropletIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeterDropletIconLightClassic,
    "regular": MeterDropletIconRegularClassic,
    "solid": MeterDropletIconSolidClassic,
    "thin": MeterDropletIconThinClassic,
  },
  "duotone": {
    "default": MeterDropletIconDefaultDuotone,
    "light": MeterDropletIconLightDuotone,
    "regular": MeterDropletIconRegularDuotone,
    "thin": MeterDropletIconThinDuotone,
  },
  "sharp": {
    "light": MeterDropletIconLightSharp,
    "regular": MeterDropletIconRegularSharp,
    "solid": MeterDropletIconSolidSharp,
    "thin": MeterDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeterDropletIconLightSharpDuotone,
    "regular": MeterDropletIconRegularSharpDuotone,
    "solid": MeterDropletIconSolidSharpDuotone,
    "thin": MeterDropletIconThinSharpDuotone,
  },
};

export const MeterDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
