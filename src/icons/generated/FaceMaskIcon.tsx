import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceMaskIconLight as FaceMaskIconLightClassic, FaceMaskIconRegular as FaceMaskIconRegularClassic, FaceMaskIconSolid as FaceMaskIconSolidClassic, FaceMaskIconThin as FaceMaskIconThinClassic } from "../static/classic/f.js";
import { FaceMaskIconDefault as FaceMaskIconDefaultDuotone, FaceMaskIconLight as FaceMaskIconLightDuotone, FaceMaskIconRegular as FaceMaskIconRegularDuotone, FaceMaskIconThin as FaceMaskIconThinDuotone } from "../static/duotone/f.js";
import { FaceMaskIconLight as FaceMaskIconLightSharp, FaceMaskIconRegular as FaceMaskIconRegularSharp, FaceMaskIconSolid as FaceMaskIconSolidSharp, FaceMaskIconThin as FaceMaskIconThinSharp } from "../static/sharp/f.js";
import { FaceMaskIconLight as FaceMaskIconLightSharpDuotone, FaceMaskIconRegular as FaceMaskIconRegularSharpDuotone, FaceMaskIconSolid as FaceMaskIconSolidSharpDuotone, FaceMaskIconThin as FaceMaskIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceMaskIconLightClassic,
    "regular": FaceMaskIconRegularClassic,
    "solid": FaceMaskIconSolidClassic,
    "thin": FaceMaskIconThinClassic,
  },
  "duotone": {
    "default": FaceMaskIconDefaultDuotone,
    "light": FaceMaskIconLightDuotone,
    "regular": FaceMaskIconRegularDuotone,
    "thin": FaceMaskIconThinDuotone,
  },
  "sharp": {
    "light": FaceMaskIconLightSharp,
    "regular": FaceMaskIconRegularSharp,
    "solid": FaceMaskIconSolidSharp,
    "thin": FaceMaskIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceMaskIconLightSharpDuotone,
    "regular": FaceMaskIconRegularSharpDuotone,
    "solid": FaceMaskIconSolidSharpDuotone,
    "thin": FaceMaskIconThinSharpDuotone,
  },
};

export const FaceMaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
