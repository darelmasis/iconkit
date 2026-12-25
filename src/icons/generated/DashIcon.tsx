import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DashIconLight as DashIconLightClassic, DashIconRegular as DashIconRegularClassic, DashIconSolid as DashIconSolidClassic, DashIconThin as DashIconThinClassic } from "../static/classic/d.js";
import { DashIconLight as DashIconLightDuotone, DashIconRegular as DashIconRegularDuotone, DashIconThin as DashIconThinDuotone } from "../static/duotone/d.js";
import { DashIconLight as DashIconLightSharp, DashIconRegular as DashIconRegularSharp, DashIconSolid as DashIconSolidSharp, DashIconThin as DashIconThinSharp } from "../static/sharp/d.js";
import { DashIconLight as DashIconLightSharpDuotone, DashIconRegular as DashIconRegularSharpDuotone, DashIconThin as DashIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DashIconLightClassic,
    "regular": DashIconRegularClassic,
    "solid": DashIconSolidClassic,
    "thin": DashIconThinClassic,
  },
  "duotone": {
    "light": DashIconLightDuotone,
    "regular": DashIconRegularDuotone,
    "thin": DashIconThinDuotone,
  },
  "sharp": {
    "light": DashIconLightSharp,
    "regular": DashIconRegularSharp,
    "solid": DashIconSolidSharp,
    "thin": DashIconThinSharp,
  },
  "sharp-duotone": {
    "light": DashIconLightSharpDuotone,
    "regular": DashIconRegularSharpDuotone,
    "thin": DashIconThinSharpDuotone,
  },
};

export const DashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
