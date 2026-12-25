import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FrancSignIconLight as FrancSignIconLightClassic, FrancSignIconRegular as FrancSignIconRegularClassic, FrancSignIconSolid as FrancSignIconSolidClassic, FrancSignIconThin as FrancSignIconThinClassic } from "../static/classic/f.js";
import { FrancSignIconDefault as FrancSignIconDefaultDuotone, FrancSignIconLight as FrancSignIconLightDuotone, FrancSignIconRegular as FrancSignIconRegularDuotone, FrancSignIconThin as FrancSignIconThinDuotone } from "../static/duotone/f.js";
import { FrancSignIconLight as FrancSignIconLightSharp, FrancSignIconRegular as FrancSignIconRegularSharp, FrancSignIconSolid as FrancSignIconSolidSharp, FrancSignIconThin as FrancSignIconThinSharp } from "../static/sharp/f.js";
import { FrancSignIconLight as FrancSignIconLightSharpDuotone, FrancSignIconRegular as FrancSignIconRegularSharpDuotone, FrancSignIconSolid as FrancSignIconSolidSharpDuotone, FrancSignIconThin as FrancSignIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FrancSignIconLightClassic,
    "regular": FrancSignIconRegularClassic,
    "solid": FrancSignIconSolidClassic,
    "thin": FrancSignIconThinClassic,
  },
  "duotone": {
    "default": FrancSignIconDefaultDuotone,
    "light": FrancSignIconLightDuotone,
    "regular": FrancSignIconRegularDuotone,
    "thin": FrancSignIconThinDuotone,
  },
  "sharp": {
    "light": FrancSignIconLightSharp,
    "regular": FrancSignIconRegularSharp,
    "solid": FrancSignIconSolidSharp,
    "thin": FrancSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": FrancSignIconLightSharpDuotone,
    "regular": FrancSignIconRegularSharpDuotone,
    "solid": FrancSignIconSolidSharpDuotone,
    "thin": FrancSignIconThinSharpDuotone,
  },
};

export const FrancSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
