import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartBulletIconLight as ChartBulletIconLightClassic, ChartBulletIconRegular as ChartBulletIconRegularClassic, ChartBulletIconSolid as ChartBulletIconSolidClassic, ChartBulletIconThin as ChartBulletIconThinClassic } from "../static/classic/c.js";
import { ChartBulletIconDefault as ChartBulletIconDefaultDuotone, ChartBulletIconLight as ChartBulletIconLightDuotone, ChartBulletIconRegular as ChartBulletIconRegularDuotone, ChartBulletIconThin as ChartBulletIconThinDuotone } from "../static/duotone/c.js";
import { ChartBulletIconLight as ChartBulletIconLightSharp, ChartBulletIconRegular as ChartBulletIconRegularSharp, ChartBulletIconSolid as ChartBulletIconSolidSharp, ChartBulletIconThin as ChartBulletIconThinSharp } from "../static/sharp/c.js";
import { ChartBulletIconLight as ChartBulletIconLightSharpDuotone, ChartBulletIconRegular as ChartBulletIconRegularSharpDuotone, ChartBulletIconSolid as ChartBulletIconSolidSharpDuotone, ChartBulletIconThin as ChartBulletIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartBulletIconLightClassic,
    "regular": ChartBulletIconRegularClassic,
    "solid": ChartBulletIconSolidClassic,
    "thin": ChartBulletIconThinClassic,
  },
  "duotone": {
    "default": ChartBulletIconDefaultDuotone,
    "light": ChartBulletIconLightDuotone,
    "regular": ChartBulletIconRegularDuotone,
    "thin": ChartBulletIconThinDuotone,
  },
  "sharp": {
    "light": ChartBulletIconLightSharp,
    "regular": ChartBulletIconRegularSharp,
    "solid": ChartBulletIconSolidSharp,
    "thin": ChartBulletIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartBulletIconLightSharpDuotone,
    "regular": ChartBulletIconRegularSharpDuotone,
    "solid": ChartBulletIconSolidSharpDuotone,
    "thin": ChartBulletIconThinSharpDuotone,
  },
};

export const ChartBulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
