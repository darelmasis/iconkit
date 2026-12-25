import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceTongueSweatIconLight as FaceTongueSweatIconLightClassic, FaceTongueSweatIconRegular as FaceTongueSweatIconRegularClassic, FaceTongueSweatIconSolid as FaceTongueSweatIconSolidClassic, FaceTongueSweatIconThin as FaceTongueSweatIconThinClassic } from "../static/classic/f.js";
import { FaceTongueSweatIconDefault as FaceTongueSweatIconDefaultDuotone, FaceTongueSweatIconLight as FaceTongueSweatIconLightDuotone, FaceTongueSweatIconRegular as FaceTongueSweatIconRegularDuotone, FaceTongueSweatIconThin as FaceTongueSweatIconThinDuotone } from "../static/duotone/f.js";
import { FaceTongueSweatIconLight as FaceTongueSweatIconLightSharp, FaceTongueSweatIconRegular as FaceTongueSweatIconRegularSharp, FaceTongueSweatIconSolid as FaceTongueSweatIconSolidSharp, FaceTongueSweatIconThin as FaceTongueSweatIconThinSharp } from "../static/sharp/f.js";
import { FaceTongueSweatIconLight as FaceTongueSweatIconLightSharpDuotone, FaceTongueSweatIconRegular as FaceTongueSweatIconRegularSharpDuotone, FaceTongueSweatIconSolid as FaceTongueSweatIconSolidSharpDuotone, FaceTongueSweatIconThin as FaceTongueSweatIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceTongueSweatIconLightClassic,
    "regular": FaceTongueSweatIconRegularClassic,
    "solid": FaceTongueSweatIconSolidClassic,
    "thin": FaceTongueSweatIconThinClassic,
  },
  "duotone": {
    "default": FaceTongueSweatIconDefaultDuotone,
    "light": FaceTongueSweatIconLightDuotone,
    "regular": FaceTongueSweatIconRegularDuotone,
    "thin": FaceTongueSweatIconThinDuotone,
  },
  "sharp": {
    "light": FaceTongueSweatIconLightSharp,
    "regular": FaceTongueSweatIconRegularSharp,
    "solid": FaceTongueSweatIconSolidSharp,
    "thin": FaceTongueSweatIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceTongueSweatIconLightSharpDuotone,
    "regular": FaceTongueSweatIconRegularSharpDuotone,
    "solid": FaceTongueSweatIconSolidSharpDuotone,
    "thin": FaceTongueSweatIconThinSharpDuotone,
  },
};

export const FaceTongueSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
