import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceTiredIconLight as FaceTiredIconLightClassic, FaceTiredIconRegular as FaceTiredIconRegularClassic, FaceTiredIconSolid as FaceTiredIconSolidClassic, FaceTiredIconThin as FaceTiredIconThinClassic } from "../static/classic/f.js";
import { FaceTiredIconDefault as FaceTiredIconDefaultDuotone, FaceTiredIconLight as FaceTiredIconLightDuotone, FaceTiredIconRegular as FaceTiredIconRegularDuotone, FaceTiredIconThin as FaceTiredIconThinDuotone } from "../static/duotone/f.js";
import { FaceTiredIconLight as FaceTiredIconLightSharp, FaceTiredIconRegular as FaceTiredIconRegularSharp, FaceTiredIconSolid as FaceTiredIconSolidSharp, FaceTiredIconThin as FaceTiredIconThinSharp } from "../static/sharp/f.js";
import { FaceTiredIconLight as FaceTiredIconLightSharpDuotone, FaceTiredIconRegular as FaceTiredIconRegularSharpDuotone, FaceTiredIconSolid as FaceTiredIconSolidSharpDuotone, FaceTiredIconThin as FaceTiredIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceTiredIconLightClassic,
    "regular": FaceTiredIconRegularClassic,
    "solid": FaceTiredIconSolidClassic,
    "thin": FaceTiredIconThinClassic,
  },
  "duotone": {
    "default": FaceTiredIconDefaultDuotone,
    "light": FaceTiredIconLightDuotone,
    "regular": FaceTiredIconRegularDuotone,
    "thin": FaceTiredIconThinDuotone,
  },
  "sharp": {
    "light": FaceTiredIconLightSharp,
    "regular": FaceTiredIconRegularSharp,
    "solid": FaceTiredIconSolidSharp,
    "thin": FaceTiredIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceTiredIconLightSharpDuotone,
    "regular": FaceTiredIconRegularSharpDuotone,
    "solid": FaceTiredIconSolidSharpDuotone,
    "thin": FaceTiredIconThinSharpDuotone,
  },
};

export const FaceTiredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
