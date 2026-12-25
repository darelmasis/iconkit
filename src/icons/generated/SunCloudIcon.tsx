import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunCloudIconLight as SunCloudIconLightClassic, SunCloudIconRegular as SunCloudIconRegularClassic, SunCloudIconSolid as SunCloudIconSolidClassic, SunCloudIconThin as SunCloudIconThinClassic } from "../static/classic/s.js";
import { SunCloudIconDefault as SunCloudIconDefaultDuotone, SunCloudIconLight as SunCloudIconLightDuotone, SunCloudIconRegular as SunCloudIconRegularDuotone, SunCloudIconThin as SunCloudIconThinDuotone } from "../static/duotone/s.js";
import { SunCloudIconLight as SunCloudIconLightSharp, SunCloudIconRegular as SunCloudIconRegularSharp, SunCloudIconSolid as SunCloudIconSolidSharp, SunCloudIconThin as SunCloudIconThinSharp } from "../static/sharp/s.js";
import { SunCloudIconLight as SunCloudIconLightSharpDuotone, SunCloudIconRegular as SunCloudIconRegularSharpDuotone, SunCloudIconSolid as SunCloudIconSolidSharpDuotone, SunCloudIconThin as SunCloudIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunCloudIconLightClassic,
    "regular": SunCloudIconRegularClassic,
    "solid": SunCloudIconSolidClassic,
    "thin": SunCloudIconThinClassic,
  },
  "duotone": {
    "default": SunCloudIconDefaultDuotone,
    "light": SunCloudIconLightDuotone,
    "regular": SunCloudIconRegularDuotone,
    "thin": SunCloudIconThinDuotone,
  },
  "sharp": {
    "light": SunCloudIconLightSharp,
    "regular": SunCloudIconRegularSharp,
    "solid": SunCloudIconSolidSharp,
    "thin": SunCloudIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunCloudIconLightSharpDuotone,
    "regular": SunCloudIconRegularSharpDuotone,
    "solid": SunCloudIconSolidSharpDuotone,
    "thin": SunCloudIconThinSharpDuotone,
  },
};

export const SunCloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
