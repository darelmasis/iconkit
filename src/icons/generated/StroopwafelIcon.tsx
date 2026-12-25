import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StroopwafelIconLight as StroopwafelIconLightClassic, StroopwafelIconRegular as StroopwafelIconRegularClassic, StroopwafelIconSolid as StroopwafelIconSolidClassic, StroopwafelIconThin as StroopwafelIconThinClassic } from "../static/classic/s.js";
import { StroopwafelIconDefault as StroopwafelIconDefaultDuotone, StroopwafelIconLight as StroopwafelIconLightDuotone, StroopwafelIconRegular as StroopwafelIconRegularDuotone, StroopwafelIconThin as StroopwafelIconThinDuotone } from "../static/duotone/s.js";
import { StroopwafelIconLight as StroopwafelIconLightSharp, StroopwafelIconRegular as StroopwafelIconRegularSharp, StroopwafelIconSolid as StroopwafelIconSolidSharp, StroopwafelIconThin as StroopwafelIconThinSharp } from "../static/sharp/s.js";
import { StroopwafelIconLight as StroopwafelIconLightSharpDuotone, StroopwafelIconRegular as StroopwafelIconRegularSharpDuotone, StroopwafelIconSolid as StroopwafelIconSolidSharpDuotone, StroopwafelIconThin as StroopwafelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StroopwafelIconLightClassic,
    "regular": StroopwafelIconRegularClassic,
    "solid": StroopwafelIconSolidClassic,
    "thin": StroopwafelIconThinClassic,
  },
  "duotone": {
    "default": StroopwafelIconDefaultDuotone,
    "light": StroopwafelIconLightDuotone,
    "regular": StroopwafelIconRegularDuotone,
    "thin": StroopwafelIconThinDuotone,
  },
  "sharp": {
    "light": StroopwafelIconLightSharp,
    "regular": StroopwafelIconRegularSharp,
    "solid": StroopwafelIconSolidSharp,
    "thin": StroopwafelIconThinSharp,
  },
  "sharp-duotone": {
    "light": StroopwafelIconLightSharpDuotone,
    "regular": StroopwafelIconRegularSharpDuotone,
    "solid": StroopwafelIconSolidSharpDuotone,
    "thin": StroopwafelIconThinSharpDuotone,
  },
};

export const StroopwafelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
