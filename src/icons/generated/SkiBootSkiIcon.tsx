import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkiBootSkiIconLight as SkiBootSkiIconLightClassic, SkiBootSkiIconRegular as SkiBootSkiIconRegularClassic, SkiBootSkiIconSolid as SkiBootSkiIconSolidClassic, SkiBootSkiIconThin as SkiBootSkiIconThinClassic } from "../static/classic/s.js";
import { SkiBootSkiIconDefault as SkiBootSkiIconDefaultDuotone, SkiBootSkiIconLight as SkiBootSkiIconLightDuotone, SkiBootSkiIconRegular as SkiBootSkiIconRegularDuotone, SkiBootSkiIconThin as SkiBootSkiIconThinDuotone } from "../static/duotone/s.js";
import { SkiBootSkiIconLight as SkiBootSkiIconLightSharp, SkiBootSkiIconRegular as SkiBootSkiIconRegularSharp, SkiBootSkiIconSolid as SkiBootSkiIconSolidSharp, SkiBootSkiIconThin as SkiBootSkiIconThinSharp } from "../static/sharp/s.js";
import { SkiBootSkiIconLight as SkiBootSkiIconLightSharpDuotone, SkiBootSkiIconRegular as SkiBootSkiIconRegularSharpDuotone, SkiBootSkiIconSolid as SkiBootSkiIconSolidSharpDuotone, SkiBootSkiIconThin as SkiBootSkiIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SkiBootSkiIconLightClassic,
    "regular": SkiBootSkiIconRegularClassic,
    "solid": SkiBootSkiIconSolidClassic,
    "thin": SkiBootSkiIconThinClassic,
  },
  "duotone": {
    "default": SkiBootSkiIconDefaultDuotone,
    "light": SkiBootSkiIconLightDuotone,
    "regular": SkiBootSkiIconRegularDuotone,
    "thin": SkiBootSkiIconThinDuotone,
  },
  "sharp": {
    "light": SkiBootSkiIconLightSharp,
    "regular": SkiBootSkiIconRegularSharp,
    "solid": SkiBootSkiIconSolidSharp,
    "thin": SkiBootSkiIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkiBootSkiIconLightSharpDuotone,
    "regular": SkiBootSkiIconRegularSharpDuotone,
    "solid": SkiBootSkiIconSolidSharpDuotone,
    "thin": SkiBootSkiIconThinSharpDuotone,
  },
};

export const SkiBootSkiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
