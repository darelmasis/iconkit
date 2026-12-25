import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolcanoIconLight as VolcanoIconLightClassic, VolcanoIconRegular as VolcanoIconRegularClassic, VolcanoIconSolid as VolcanoIconSolidClassic, VolcanoIconThin as VolcanoIconThinClassic } from "../static/classic/v.js";
import { VolcanoIconDefault as VolcanoIconDefaultDuotone, VolcanoIconLight as VolcanoIconLightDuotone, VolcanoIconRegular as VolcanoIconRegularDuotone, VolcanoIconThin as VolcanoIconThinDuotone } from "../static/duotone/v.js";
import { VolcanoIconLight as VolcanoIconLightSharp, VolcanoIconRegular as VolcanoIconRegularSharp, VolcanoIconSolid as VolcanoIconSolidSharp, VolcanoIconThin as VolcanoIconThinSharp } from "../static/sharp/v.js";
import { VolcanoIconLight as VolcanoIconLightSharpDuotone, VolcanoIconRegular as VolcanoIconRegularSharpDuotone, VolcanoIconSolid as VolcanoIconSolidSharpDuotone, VolcanoIconThin as VolcanoIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VolcanoIconLightClassic,
    "regular": VolcanoIconRegularClassic,
    "solid": VolcanoIconSolidClassic,
    "thin": VolcanoIconThinClassic,
  },
  "duotone": {
    "default": VolcanoIconDefaultDuotone,
    "light": VolcanoIconLightDuotone,
    "regular": VolcanoIconRegularDuotone,
    "thin": VolcanoIconThinDuotone,
  },
  "sharp": {
    "light": VolcanoIconLightSharp,
    "regular": VolcanoIconRegularSharp,
    "solid": VolcanoIconSolidSharp,
    "thin": VolcanoIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolcanoIconLightSharpDuotone,
    "regular": VolcanoIconRegularSharpDuotone,
    "solid": VolcanoIconSolidSharpDuotone,
    "thin": VolcanoIconThinSharpDuotone,
  },
};

export const VolcanoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
