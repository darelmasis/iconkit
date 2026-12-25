import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RhombusIconLight as RhombusIconLightClassic, RhombusIconRegular as RhombusIconRegularClassic, RhombusIconSolid as RhombusIconSolidClassic, RhombusIconThin as RhombusIconThinClassic } from "../static/classic/r.js";
import { RhombusIconLight as RhombusIconLightDuotone, RhombusIconRegular as RhombusIconRegularDuotone, RhombusIconThin as RhombusIconThinDuotone } from "../static/duotone/r.js";
import { RhombusIconLight as RhombusIconLightSharp, RhombusIconRegular as RhombusIconRegularSharp, RhombusIconSolid as RhombusIconSolidSharp, RhombusIconThin as RhombusIconThinSharp } from "../static/sharp/r.js";
import { RhombusIconLight as RhombusIconLightSharpDuotone, RhombusIconRegular as RhombusIconRegularSharpDuotone, RhombusIconThin as RhombusIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RhombusIconLightClassic,
    "regular": RhombusIconRegularClassic,
    "solid": RhombusIconSolidClassic,
    "thin": RhombusIconThinClassic,
  },
  "duotone": {
    "light": RhombusIconLightDuotone,
    "regular": RhombusIconRegularDuotone,
    "thin": RhombusIconThinDuotone,
  },
  "sharp": {
    "light": RhombusIconLightSharp,
    "regular": RhombusIconRegularSharp,
    "solid": RhombusIconSolidSharp,
    "thin": RhombusIconThinSharp,
  },
  "sharp-duotone": {
    "light": RhombusIconLightSharpDuotone,
    "regular": RhombusIconRegularSharpDuotone,
    "thin": RhombusIconThinSharpDuotone,
  },
};

export const RhombusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
