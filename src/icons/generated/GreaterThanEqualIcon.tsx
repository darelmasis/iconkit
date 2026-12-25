import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GreaterThanEqualIconLight as GreaterThanEqualIconLightClassic, GreaterThanEqualIconRegular as GreaterThanEqualIconRegularClassic, GreaterThanEqualIconSolid as GreaterThanEqualIconSolidClassic, GreaterThanEqualIconThin as GreaterThanEqualIconThinClassic } from "../static/classic/g.js";
import { GreaterThanEqualIconDefault as GreaterThanEqualIconDefaultDuotone, GreaterThanEqualIconLight as GreaterThanEqualIconLightDuotone, GreaterThanEqualIconRegular as GreaterThanEqualIconRegularDuotone, GreaterThanEqualIconThin as GreaterThanEqualIconThinDuotone } from "../static/duotone/g.js";
import { GreaterThanEqualIconLight as GreaterThanEqualIconLightSharp, GreaterThanEqualIconRegular as GreaterThanEqualIconRegularSharp, GreaterThanEqualIconSolid as GreaterThanEqualIconSolidSharp, GreaterThanEqualIconThin as GreaterThanEqualIconThinSharp } from "../static/sharp/g.js";
import { GreaterThanEqualIconLight as GreaterThanEqualIconLightSharpDuotone, GreaterThanEqualIconRegular as GreaterThanEqualIconRegularSharpDuotone, GreaterThanEqualIconSolid as GreaterThanEqualIconSolidSharpDuotone, GreaterThanEqualIconThin as GreaterThanEqualIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GreaterThanEqualIconLightClassic,
    "regular": GreaterThanEqualIconRegularClassic,
    "solid": GreaterThanEqualIconSolidClassic,
    "thin": GreaterThanEqualIconThinClassic,
  },
  "duotone": {
    "default": GreaterThanEqualIconDefaultDuotone,
    "light": GreaterThanEqualIconLightDuotone,
    "regular": GreaterThanEqualIconRegularDuotone,
    "thin": GreaterThanEqualIconThinDuotone,
  },
  "sharp": {
    "light": GreaterThanEqualIconLightSharp,
    "regular": GreaterThanEqualIconRegularSharp,
    "solid": GreaterThanEqualIconSolidSharp,
    "thin": GreaterThanEqualIconThinSharp,
  },
  "sharp-duotone": {
    "light": GreaterThanEqualIconLightSharpDuotone,
    "regular": GreaterThanEqualIconRegularSharpDuotone,
    "solid": GreaterThanEqualIconSolidSharpDuotone,
    "thin": GreaterThanEqualIconThinSharpDuotone,
  },
};

export const GreaterThanEqualIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
