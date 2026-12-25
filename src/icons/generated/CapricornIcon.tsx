import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CapricornIconLight as CapricornIconLightClassic, CapricornIconRegular as CapricornIconRegularClassic, CapricornIconSolid as CapricornIconSolidClassic, CapricornIconThin as CapricornIconThinClassic } from "../static/classic/c.js";
import { CapricornIconLight as CapricornIconLightDuotone, CapricornIconRegular as CapricornIconRegularDuotone, CapricornIconThin as CapricornIconThinDuotone } from "../static/duotone/c.js";
import { CapricornIconLight as CapricornIconLightSharp, CapricornIconRegular as CapricornIconRegularSharp, CapricornIconSolid as CapricornIconSolidSharp, CapricornIconThin as CapricornIconThinSharp } from "../static/sharp/c.js";
import { CapricornIconLight as CapricornIconLightSharpDuotone, CapricornIconRegular as CapricornIconRegularSharpDuotone, CapricornIconThin as CapricornIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CapricornIconLightClassic,
    "regular": CapricornIconRegularClassic,
    "solid": CapricornIconSolidClassic,
    "thin": CapricornIconThinClassic,
  },
  "duotone": {
    "light": CapricornIconLightDuotone,
    "regular": CapricornIconRegularDuotone,
    "thin": CapricornIconThinDuotone,
  },
  "sharp": {
    "light": CapricornIconLightSharp,
    "regular": CapricornIconRegularSharp,
    "solid": CapricornIconSolidSharp,
    "thin": CapricornIconThinSharp,
  },
  "sharp-duotone": {
    "light": CapricornIconLightSharpDuotone,
    "regular": CapricornIconRegularSharpDuotone,
    "thin": CapricornIconThinSharpDuotone,
  },
};

export const CapricornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
