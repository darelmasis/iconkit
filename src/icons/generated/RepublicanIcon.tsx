import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RepublicanIconLight as RepublicanIconLightClassic, RepublicanIconRegular as RepublicanIconRegularClassic, RepublicanIconSolid as RepublicanIconSolidClassic, RepublicanIconThin as RepublicanIconThinClassic } from "../static/classic/r.js";
import { RepublicanIconDefault as RepublicanIconDefaultDuotone, RepublicanIconLight as RepublicanIconLightDuotone, RepublicanIconRegular as RepublicanIconRegularDuotone, RepublicanIconThin as RepublicanIconThinDuotone } from "../static/duotone/r.js";
import { RepublicanIconLight as RepublicanIconLightSharp, RepublicanIconRegular as RepublicanIconRegularSharp, RepublicanIconSolid as RepublicanIconSolidSharp, RepublicanIconThin as RepublicanIconThinSharp } from "../static/sharp/r.js";
import { RepublicanIconLight as RepublicanIconLightSharpDuotone, RepublicanIconRegular as RepublicanIconRegularSharpDuotone, RepublicanIconSolid as RepublicanIconSolidSharpDuotone, RepublicanIconThin as RepublicanIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RepublicanIconLightClassic,
    "regular": RepublicanIconRegularClassic,
    "solid": RepublicanIconSolidClassic,
    "thin": RepublicanIconThinClassic,
  },
  "duotone": {
    "default": RepublicanIconDefaultDuotone,
    "light": RepublicanIconLightDuotone,
    "regular": RepublicanIconRegularDuotone,
    "thin": RepublicanIconThinDuotone,
  },
  "sharp": {
    "light": RepublicanIconLightSharp,
    "regular": RepublicanIconRegularSharp,
    "solid": RepublicanIconSolidSharp,
    "thin": RepublicanIconThinSharp,
  },
  "sharp-duotone": {
    "light": RepublicanIconLightSharpDuotone,
    "regular": RepublicanIconRegularSharpDuotone,
    "solid": RepublicanIconSolidSharpDuotone,
    "thin": RepublicanIconThinSharpDuotone,
  },
};

export const RepublicanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
