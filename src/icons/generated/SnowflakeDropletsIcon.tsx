import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowflakeDropletsIconLight as SnowflakeDropletsIconLightClassic, SnowflakeDropletsIconRegular as SnowflakeDropletsIconRegularClassic, SnowflakeDropletsIconSolid as SnowflakeDropletsIconSolidClassic, SnowflakeDropletsIconThin as SnowflakeDropletsIconThinClassic } from "../static/classic/s.js";
import { SnowflakeDropletsIconDefault as SnowflakeDropletsIconDefaultDuotone, SnowflakeDropletsIconLight as SnowflakeDropletsIconLightDuotone, SnowflakeDropletsIconRegular as SnowflakeDropletsIconRegularDuotone, SnowflakeDropletsIconThin as SnowflakeDropletsIconThinDuotone } from "../static/duotone/s.js";
import { SnowflakeDropletsIconLight as SnowflakeDropletsIconLightSharp, SnowflakeDropletsIconRegular as SnowflakeDropletsIconRegularSharp, SnowflakeDropletsIconSolid as SnowflakeDropletsIconSolidSharp, SnowflakeDropletsIconThin as SnowflakeDropletsIconThinSharp } from "../static/sharp/s.js";
import { SnowflakeDropletsIconLight as SnowflakeDropletsIconLightSharpDuotone, SnowflakeDropletsIconRegular as SnowflakeDropletsIconRegularSharpDuotone, SnowflakeDropletsIconSolid as SnowflakeDropletsIconSolidSharpDuotone, SnowflakeDropletsIconThin as SnowflakeDropletsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnowflakeDropletsIconLightClassic,
    "regular": SnowflakeDropletsIconRegularClassic,
    "solid": SnowflakeDropletsIconSolidClassic,
    "thin": SnowflakeDropletsIconThinClassic,
  },
  "duotone": {
    "default": SnowflakeDropletsIconDefaultDuotone,
    "light": SnowflakeDropletsIconLightDuotone,
    "regular": SnowflakeDropletsIconRegularDuotone,
    "thin": SnowflakeDropletsIconThinDuotone,
  },
  "sharp": {
    "light": SnowflakeDropletsIconLightSharp,
    "regular": SnowflakeDropletsIconRegularSharp,
    "solid": SnowflakeDropletsIconSolidSharp,
    "thin": SnowflakeDropletsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowflakeDropletsIconLightSharpDuotone,
    "regular": SnowflakeDropletsIconRegularSharpDuotone,
    "solid": SnowflakeDropletsIconSolidSharpDuotone,
    "thin": SnowflakeDropletsIconThinSharpDuotone,
  },
};

export const SnowflakeDropletsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
