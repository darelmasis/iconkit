import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AquariusIconLight as AquariusIconLightClassic, AquariusIconRegular as AquariusIconRegularClassic, AquariusIconSolid as AquariusIconSolidClassic, AquariusIconThin as AquariusIconThinClassic } from "../static/classic/a.js";
import { AquariusIconLight as AquariusIconLightDuotone, AquariusIconRegular as AquariusIconRegularDuotone, AquariusIconThin as AquariusIconThinDuotone } from "../static/duotone/a.js";
import { AquariusIconLight as AquariusIconLightSharp, AquariusIconRegular as AquariusIconRegularSharp, AquariusIconSolid as AquariusIconSolidSharp, AquariusIconThin as AquariusIconThinSharp } from "../static/sharp/a.js";
import { AquariusIconLight as AquariusIconLightSharpDuotone, AquariusIconRegular as AquariusIconRegularSharpDuotone, AquariusIconThin as AquariusIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AquariusIconLightClassic,
    "regular": AquariusIconRegularClassic,
    "solid": AquariusIconSolidClassic,
    "thin": AquariusIconThinClassic,
  },
  "duotone": {
    "light": AquariusIconLightDuotone,
    "regular": AquariusIconRegularDuotone,
    "thin": AquariusIconThinDuotone,
  },
  "sharp": {
    "light": AquariusIconLightSharp,
    "regular": AquariusIconRegularSharp,
    "solid": AquariusIconSolidSharp,
    "thin": AquariusIconThinSharp,
  },
  "sharp-duotone": {
    "light": AquariusIconLightSharpDuotone,
    "regular": AquariusIconRegularSharpDuotone,
    "thin": AquariusIconThinSharpDuotone,
  },
};

export const AquariusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
