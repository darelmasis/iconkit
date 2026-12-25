import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EggFriedIconLight as EggFriedIconLightClassic, EggFriedIconRegular as EggFriedIconRegularClassic, EggFriedIconSolid as EggFriedIconSolidClassic, EggFriedIconThin as EggFriedIconThinClassic } from "../static/classic/e.js";
import { EggFriedIconDefault as EggFriedIconDefaultDuotone, EggFriedIconLight as EggFriedIconLightDuotone, EggFriedIconRegular as EggFriedIconRegularDuotone, EggFriedIconThin as EggFriedIconThinDuotone } from "../static/duotone/e.js";
import { EggFriedIconLight as EggFriedIconLightSharp, EggFriedIconRegular as EggFriedIconRegularSharp, EggFriedIconSolid as EggFriedIconSolidSharp, EggFriedIconThin as EggFriedIconThinSharp } from "../static/sharp/e.js";
import { EggFriedIconLight as EggFriedIconLightSharpDuotone, EggFriedIconRegular as EggFriedIconRegularSharpDuotone, EggFriedIconSolid as EggFriedIconSolidSharpDuotone, EggFriedIconThin as EggFriedIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EggFriedIconLightClassic,
    "regular": EggFriedIconRegularClassic,
    "solid": EggFriedIconSolidClassic,
    "thin": EggFriedIconThinClassic,
  },
  "duotone": {
    "default": EggFriedIconDefaultDuotone,
    "light": EggFriedIconLightDuotone,
    "regular": EggFriedIconRegularDuotone,
    "thin": EggFriedIconThinDuotone,
  },
  "sharp": {
    "light": EggFriedIconLightSharp,
    "regular": EggFriedIconRegularSharp,
    "solid": EggFriedIconSolidSharp,
    "thin": EggFriedIconThinSharp,
  },
  "sharp-duotone": {
    "light": EggFriedIconLightSharpDuotone,
    "regular": EggFriedIconRegularSharpDuotone,
    "solid": EggFriedIconSolidSharpDuotone,
    "thin": EggFriedIconThinSharpDuotone,
  },
};

export const EggFriedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
