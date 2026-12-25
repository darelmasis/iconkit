import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StomachIconLight as StomachIconLightClassic, StomachIconRegular as StomachIconRegularClassic, StomachIconSolid as StomachIconSolidClassic, StomachIconThin as StomachIconThinClassic } from "../static/classic/s.js";
import { StomachIconDefault as StomachIconDefaultDuotone, StomachIconLight as StomachIconLightDuotone, StomachIconRegular as StomachIconRegularDuotone, StomachIconThin as StomachIconThinDuotone } from "../static/duotone/s.js";
import { StomachIconLight as StomachIconLightSharp, StomachIconRegular as StomachIconRegularSharp, StomachIconSolid as StomachIconSolidSharp, StomachIconThin as StomachIconThinSharp } from "../static/sharp/s.js";
import { StomachIconLight as StomachIconLightSharpDuotone, StomachIconRegular as StomachIconRegularSharpDuotone, StomachIconSolid as StomachIconSolidSharpDuotone, StomachIconThin as StomachIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StomachIconLightClassic,
    "regular": StomachIconRegularClassic,
    "solid": StomachIconSolidClassic,
    "thin": StomachIconThinClassic,
  },
  "duotone": {
    "default": StomachIconDefaultDuotone,
    "light": StomachIconLightDuotone,
    "regular": StomachIconRegularDuotone,
    "thin": StomachIconThinDuotone,
  },
  "sharp": {
    "light": StomachIconLightSharp,
    "regular": StomachIconRegularSharp,
    "solid": StomachIconSolidSharp,
    "thin": StomachIconThinSharp,
  },
  "sharp-duotone": {
    "light": StomachIconLightSharpDuotone,
    "regular": StomachIconRegularSharpDuotone,
    "solid": StomachIconSolidSharpDuotone,
    "thin": StomachIconThinSharpDuotone,
  },
};

export const StomachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
