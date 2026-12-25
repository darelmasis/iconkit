import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowmobileBlankIconLight as SnowmobileBlankIconLightClassic, SnowmobileBlankIconRegular as SnowmobileBlankIconRegularClassic, SnowmobileBlankIconSolid as SnowmobileBlankIconSolidClassic, SnowmobileBlankIconThin as SnowmobileBlankIconThinClassic } from "../static/classic/s.js";
import { SnowmobileBlankIconDefault as SnowmobileBlankIconDefaultDuotone, SnowmobileBlankIconLight as SnowmobileBlankIconLightDuotone, SnowmobileBlankIconRegular as SnowmobileBlankIconRegularDuotone, SnowmobileBlankIconThin as SnowmobileBlankIconThinDuotone } from "../static/duotone/s.js";
import { SnowmobileBlankIconLight as SnowmobileBlankIconLightSharp, SnowmobileBlankIconRegular as SnowmobileBlankIconRegularSharp, SnowmobileBlankIconSolid as SnowmobileBlankIconSolidSharp, SnowmobileBlankIconThin as SnowmobileBlankIconThinSharp } from "../static/sharp/s.js";
import { SnowmobileBlankIconLight as SnowmobileBlankIconLightSharpDuotone, SnowmobileBlankIconRegular as SnowmobileBlankIconRegularSharpDuotone, SnowmobileBlankIconSolid as SnowmobileBlankIconSolidSharpDuotone, SnowmobileBlankIconThin as SnowmobileBlankIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnowmobileBlankIconLightClassic,
    "regular": SnowmobileBlankIconRegularClassic,
    "solid": SnowmobileBlankIconSolidClassic,
    "thin": SnowmobileBlankIconThinClassic,
  },
  "duotone": {
    "default": SnowmobileBlankIconDefaultDuotone,
    "light": SnowmobileBlankIconLightDuotone,
    "regular": SnowmobileBlankIconRegularDuotone,
    "thin": SnowmobileBlankIconThinDuotone,
  },
  "sharp": {
    "light": SnowmobileBlankIconLightSharp,
    "regular": SnowmobileBlankIconRegularSharp,
    "solid": SnowmobileBlankIconSolidSharp,
    "thin": SnowmobileBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowmobileBlankIconLightSharpDuotone,
    "regular": SnowmobileBlankIconRegularSharpDuotone,
    "solid": SnowmobileBlankIconSolidSharpDuotone,
    "thin": SnowmobileBlankIconThinSharpDuotone,
  },
};

export const SnowmobileBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
