import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StampIconLight as StampIconLightClassic, StampIconRegular as StampIconRegularClassic, StampIconSolid as StampIconSolidClassic, StampIconThin as StampIconThinClassic } from "../static/classic/s.js";
import { StampIconDefault as StampIconDefaultDuotone, StampIconLight as StampIconLightDuotone, StampIconRegular as StampIconRegularDuotone, StampIconThin as StampIconThinDuotone } from "../static/duotone/s.js";
import { StampIconLight as StampIconLightSharp, StampIconRegular as StampIconRegularSharp, StampIconSolid as StampIconSolidSharp, StampIconThin as StampIconThinSharp } from "../static/sharp/s.js";
import { StampIconLight as StampIconLightSharpDuotone, StampIconRegular as StampIconRegularSharpDuotone, StampIconSolid as StampIconSolidSharpDuotone, StampIconThin as StampIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StampIconLightClassic,
    "regular": StampIconRegularClassic,
    "solid": StampIconSolidClassic,
    "thin": StampIconThinClassic,
  },
  "duotone": {
    "default": StampIconDefaultDuotone,
    "light": StampIconLightDuotone,
    "regular": StampIconRegularDuotone,
    "thin": StampIconThinDuotone,
  },
  "sharp": {
    "light": StampIconLightSharp,
    "regular": StampIconRegularSharp,
    "solid": StampIconSolidSharp,
    "thin": StampIconThinSharp,
  },
  "sharp-duotone": {
    "light": StampIconLightSharpDuotone,
    "regular": StampIconRegularSharpDuotone,
    "solid": StampIconSolidSharpDuotone,
    "thin": StampIconThinSharpDuotone,
  },
};

export const StampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
