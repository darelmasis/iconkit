import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarExclamationIconLight as StarExclamationIconLightClassic, StarExclamationIconRegular as StarExclamationIconRegularClassic, StarExclamationIconSolid as StarExclamationIconSolidClassic, StarExclamationIconThin as StarExclamationIconThinClassic } from "../static/classic/s.js";
import { StarExclamationIconDefault as StarExclamationIconDefaultDuotone, StarExclamationIconLight as StarExclamationIconLightDuotone, StarExclamationIconRegular as StarExclamationIconRegularDuotone, StarExclamationIconThin as StarExclamationIconThinDuotone } from "../static/duotone/s.js";
import { StarExclamationIconLight as StarExclamationIconLightSharp, StarExclamationIconRegular as StarExclamationIconRegularSharp, StarExclamationIconSolid as StarExclamationIconSolidSharp, StarExclamationIconThin as StarExclamationIconThinSharp } from "../static/sharp/s.js";
import { StarExclamationIconLight as StarExclamationIconLightSharpDuotone, StarExclamationIconRegular as StarExclamationIconRegularSharpDuotone, StarExclamationIconSolid as StarExclamationIconSolidSharpDuotone, StarExclamationIconThin as StarExclamationIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarExclamationIconLightClassic,
    "regular": StarExclamationIconRegularClassic,
    "solid": StarExclamationIconSolidClassic,
    "thin": StarExclamationIconThinClassic,
  },
  "duotone": {
    "default": StarExclamationIconDefaultDuotone,
    "light": StarExclamationIconLightDuotone,
    "regular": StarExclamationIconRegularDuotone,
    "thin": StarExclamationIconThinDuotone,
  },
  "sharp": {
    "light": StarExclamationIconLightSharp,
    "regular": StarExclamationIconRegularSharp,
    "solid": StarExclamationIconSolidSharp,
    "thin": StarExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarExclamationIconLightSharpDuotone,
    "regular": StarExclamationIconRegularSharpDuotone,
    "solid": StarExclamationIconSolidSharpDuotone,
    "thin": StarExclamationIconThinSharpDuotone,
  },
};

export const StarExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
