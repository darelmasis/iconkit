import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceDottedIconLight as FaceDottedIconLightClassic, FaceDottedIconRegular as FaceDottedIconRegularClassic, FaceDottedIconSolid as FaceDottedIconSolidClassic, FaceDottedIconThin as FaceDottedIconThinClassic } from "../static/classic/f.js";
import { FaceDottedIconDefault as FaceDottedIconDefaultDuotone, FaceDottedIconLight as FaceDottedIconLightDuotone, FaceDottedIconRegular as FaceDottedIconRegularDuotone, FaceDottedIconThin as FaceDottedIconThinDuotone } from "../static/duotone/f.js";
import { FaceDottedIconLight as FaceDottedIconLightSharp, FaceDottedIconRegular as FaceDottedIconRegularSharp, FaceDottedIconSolid as FaceDottedIconSolidSharp, FaceDottedIconThin as FaceDottedIconThinSharp } from "../static/sharp/f.js";
import { FaceDottedIconLight as FaceDottedIconLightSharpDuotone, FaceDottedIconRegular as FaceDottedIconRegularSharpDuotone, FaceDottedIconSolid as FaceDottedIconSolidSharpDuotone, FaceDottedIconThin as FaceDottedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceDottedIconLightClassic,
    "regular": FaceDottedIconRegularClassic,
    "solid": FaceDottedIconSolidClassic,
    "thin": FaceDottedIconThinClassic,
  },
  "duotone": {
    "default": FaceDottedIconDefaultDuotone,
    "light": FaceDottedIconLightDuotone,
    "regular": FaceDottedIconRegularDuotone,
    "thin": FaceDottedIconThinDuotone,
  },
  "sharp": {
    "light": FaceDottedIconLightSharp,
    "regular": FaceDottedIconRegularSharp,
    "solid": FaceDottedIconSolidSharp,
    "thin": FaceDottedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceDottedIconLightSharpDuotone,
    "regular": FaceDottedIconRegularSharpDuotone,
    "solid": FaceDottedIconSolidSharpDuotone,
    "thin": FaceDottedIconThinSharpDuotone,
  },
};

export const FaceDottedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
