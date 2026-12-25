import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StairCarIconLight as StairCarIconLightClassic, StairCarIconRegular as StairCarIconRegularClassic, StairCarIconSolid as StairCarIconSolidClassic, StairCarIconThin as StairCarIconThinClassic } from "../static/classic/s.js";
import { StairCarIconDefault as StairCarIconDefaultDuotone, StairCarIconLight as StairCarIconLightDuotone, StairCarIconRegular as StairCarIconRegularDuotone, StairCarIconThin as StairCarIconThinDuotone } from "../static/duotone/s.js";
import { StairCarIconLight as StairCarIconLightSharp, StairCarIconRegular as StairCarIconRegularSharp, StairCarIconSolid as StairCarIconSolidSharp, StairCarIconThin as StairCarIconThinSharp } from "../static/sharp/s.js";
import { StairCarIconLight as StairCarIconLightSharpDuotone, StairCarIconRegular as StairCarIconRegularSharpDuotone, StairCarIconSolid as StairCarIconSolidSharpDuotone, StairCarIconThin as StairCarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StairCarIconLightClassic,
    "regular": StairCarIconRegularClassic,
    "solid": StairCarIconSolidClassic,
    "thin": StairCarIconThinClassic,
  },
  "duotone": {
    "default": StairCarIconDefaultDuotone,
    "light": StairCarIconLightDuotone,
    "regular": StairCarIconRegularDuotone,
    "thin": StairCarIconThinDuotone,
  },
  "sharp": {
    "light": StairCarIconLightSharp,
    "regular": StairCarIconRegularSharp,
    "solid": StairCarIconSolidSharp,
    "thin": StairCarIconThinSharp,
  },
  "sharp-duotone": {
    "light": StairCarIconLightSharpDuotone,
    "regular": StairCarIconRegularSharpDuotone,
    "solid": StairCarIconSolidSharpDuotone,
    "thin": StairCarIconThinSharpDuotone,
  },
};

export const StairCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
