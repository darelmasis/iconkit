import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldExclamationIconLight as ShieldExclamationIconLightClassic, ShieldExclamationIconRegular as ShieldExclamationIconRegularClassic, ShieldExclamationIconSolid as ShieldExclamationIconSolidClassic, ShieldExclamationIconThin as ShieldExclamationIconThinClassic } from "../static/classic/s.js";
import { ShieldExclamationIconDefault as ShieldExclamationIconDefaultDuotone, ShieldExclamationIconLight as ShieldExclamationIconLightDuotone, ShieldExclamationIconRegular as ShieldExclamationIconRegularDuotone, ShieldExclamationIconThin as ShieldExclamationIconThinDuotone } from "../static/duotone/s.js";
import { ShieldExclamationIconLight as ShieldExclamationIconLightSharp, ShieldExclamationIconRegular as ShieldExclamationIconRegularSharp, ShieldExclamationIconSolid as ShieldExclamationIconSolidSharp, ShieldExclamationIconThin as ShieldExclamationIconThinSharp } from "../static/sharp/s.js";
import { ShieldExclamationIconLight as ShieldExclamationIconLightSharpDuotone, ShieldExclamationIconRegular as ShieldExclamationIconRegularSharpDuotone, ShieldExclamationIconSolid as ShieldExclamationIconSolidSharpDuotone, ShieldExclamationIconThin as ShieldExclamationIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldExclamationIconLightClassic,
    "regular": ShieldExclamationIconRegularClassic,
    "solid": ShieldExclamationIconSolidClassic,
    "thin": ShieldExclamationIconThinClassic,
  },
  "duotone": {
    "default": ShieldExclamationIconDefaultDuotone,
    "light": ShieldExclamationIconLightDuotone,
    "regular": ShieldExclamationIconRegularDuotone,
    "thin": ShieldExclamationIconThinDuotone,
  },
  "sharp": {
    "light": ShieldExclamationIconLightSharp,
    "regular": ShieldExclamationIconRegularSharp,
    "solid": ShieldExclamationIconSolidSharp,
    "thin": ShieldExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldExclamationIconLightSharpDuotone,
    "regular": ShieldExclamationIconRegularSharpDuotone,
    "solid": ShieldExclamationIconSolidSharpDuotone,
    "thin": ShieldExclamationIconThinSharpDuotone,
  },
};

export const ShieldExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
