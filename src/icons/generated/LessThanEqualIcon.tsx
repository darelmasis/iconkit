import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LessThanEqualIconLight as LessThanEqualIconLightClassic, LessThanEqualIconRegular as LessThanEqualIconRegularClassic, LessThanEqualIconSolid as LessThanEqualIconSolidClassic, LessThanEqualIconThin as LessThanEqualIconThinClassic } from "../static/classic/l.js";
import { LessThanEqualIconDefault as LessThanEqualIconDefaultDuotone, LessThanEqualIconLight as LessThanEqualIconLightDuotone, LessThanEqualIconRegular as LessThanEqualIconRegularDuotone, LessThanEqualIconThin as LessThanEqualIconThinDuotone } from "../static/duotone/l.js";
import { LessThanEqualIconLight as LessThanEqualIconLightSharp, LessThanEqualIconRegular as LessThanEqualIconRegularSharp, LessThanEqualIconSolid as LessThanEqualIconSolidSharp, LessThanEqualIconThin as LessThanEqualIconThinSharp } from "../static/sharp/l.js";
import { LessThanEqualIconLight as LessThanEqualIconLightSharpDuotone, LessThanEqualIconRegular as LessThanEqualIconRegularSharpDuotone, LessThanEqualIconSolid as LessThanEqualIconSolidSharpDuotone, LessThanEqualIconThin as LessThanEqualIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LessThanEqualIconLightClassic,
    "regular": LessThanEqualIconRegularClassic,
    "solid": LessThanEqualIconSolidClassic,
    "thin": LessThanEqualIconThinClassic,
  },
  "duotone": {
    "default": LessThanEqualIconDefaultDuotone,
    "light": LessThanEqualIconLightDuotone,
    "regular": LessThanEqualIconRegularDuotone,
    "thin": LessThanEqualIconThinDuotone,
  },
  "sharp": {
    "light": LessThanEqualIconLightSharp,
    "regular": LessThanEqualIconRegularSharp,
    "solid": LessThanEqualIconSolidSharp,
    "thin": LessThanEqualIconThinSharp,
  },
  "sharp-duotone": {
    "light": LessThanEqualIconLightSharpDuotone,
    "regular": LessThanEqualIconRegularSharpDuotone,
    "solid": LessThanEqualIconSolidSharpDuotone,
    "thin": LessThanEqualIconThinSharpDuotone,
  },
};

export const LessThanEqualIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
