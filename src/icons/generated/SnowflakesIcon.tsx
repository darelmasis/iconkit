import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowflakesIconLight as SnowflakesIconLightClassic, SnowflakesIconRegular as SnowflakesIconRegularClassic, SnowflakesIconSolid as SnowflakesIconSolidClassic, SnowflakesIconThin as SnowflakesIconThinClassic } from "../static/classic/s.js";
import { SnowflakesIconDefault as SnowflakesIconDefaultDuotone, SnowflakesIconLight as SnowflakesIconLightDuotone, SnowflakesIconRegular as SnowflakesIconRegularDuotone, SnowflakesIconThin as SnowflakesIconThinDuotone } from "../static/duotone/s.js";
import { SnowflakesIconLight as SnowflakesIconLightSharp, SnowflakesIconRegular as SnowflakesIconRegularSharp, SnowflakesIconSolid as SnowflakesIconSolidSharp, SnowflakesIconThin as SnowflakesIconThinSharp } from "../static/sharp/s.js";
import { SnowflakesIconLight as SnowflakesIconLightSharpDuotone, SnowflakesIconRegular as SnowflakesIconRegularSharpDuotone, SnowflakesIconSolid as SnowflakesIconSolidSharpDuotone, SnowflakesIconThin as SnowflakesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnowflakesIconLightClassic,
    "regular": SnowflakesIconRegularClassic,
    "solid": SnowflakesIconSolidClassic,
    "thin": SnowflakesIconThinClassic,
  },
  "duotone": {
    "default": SnowflakesIconDefaultDuotone,
    "light": SnowflakesIconLightDuotone,
    "regular": SnowflakesIconRegularDuotone,
    "thin": SnowflakesIconThinDuotone,
  },
  "sharp": {
    "light": SnowflakesIconLightSharp,
    "regular": SnowflakesIconRegularSharp,
    "solid": SnowflakesIconSolidSharp,
    "thin": SnowflakesIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowflakesIconLightSharpDuotone,
    "regular": SnowflakesIconRegularSharpDuotone,
    "solid": SnowflakesIconSolidSharpDuotone,
    "thin": SnowflakesIconThinSharpDuotone,
  },
};

export const SnowflakesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
