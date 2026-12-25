import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowmanIconLight as SnowmanIconLightClassic, SnowmanIconRegular as SnowmanIconRegularClassic, SnowmanIconSolid as SnowmanIconSolidClassic, SnowmanIconThin as SnowmanIconThinClassic } from "../static/classic/s.js";
import { SnowmanIconDefault as SnowmanIconDefaultDuotone, SnowmanIconLight as SnowmanIconLightDuotone, SnowmanIconRegular as SnowmanIconRegularDuotone, SnowmanIconThin as SnowmanIconThinDuotone } from "../static/duotone/s.js";
import { SnowmanIconLight as SnowmanIconLightSharp, SnowmanIconRegular as SnowmanIconRegularSharp, SnowmanIconSolid as SnowmanIconSolidSharp, SnowmanIconThin as SnowmanIconThinSharp } from "../static/sharp/s.js";
import { SnowmanIconLight as SnowmanIconLightSharpDuotone, SnowmanIconRegular as SnowmanIconRegularSharpDuotone, SnowmanIconSolid as SnowmanIconSolidSharpDuotone, SnowmanIconThin as SnowmanIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnowmanIconLightClassic,
    "regular": SnowmanIconRegularClassic,
    "solid": SnowmanIconSolidClassic,
    "thin": SnowmanIconThinClassic,
  },
  "duotone": {
    "default": SnowmanIconDefaultDuotone,
    "light": SnowmanIconLightDuotone,
    "regular": SnowmanIconRegularDuotone,
    "thin": SnowmanIconThinDuotone,
  },
  "sharp": {
    "light": SnowmanIconLightSharp,
    "regular": SnowmanIconRegularSharp,
    "solid": SnowmanIconSolidSharp,
    "thin": SnowmanIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowmanIconLightSharpDuotone,
    "regular": SnowmanIconRegularSharpDuotone,
    "solid": SnowmanIconSolidSharpDuotone,
    "thin": SnowmanIconThinSharpDuotone,
  },
};

export const SnowmanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
