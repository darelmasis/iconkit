import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiamondExclamationIconLight as DiamondExclamationIconLightClassic, DiamondExclamationIconRegular as DiamondExclamationIconRegularClassic, DiamondExclamationIconSolid as DiamondExclamationIconSolidClassic, DiamondExclamationIconThin as DiamondExclamationIconThinClassic } from "../static/classic/d.js";
import { DiamondExclamationIconDefault as DiamondExclamationIconDefaultDuotone, DiamondExclamationIconLight as DiamondExclamationIconLightDuotone, DiamondExclamationIconRegular as DiamondExclamationIconRegularDuotone, DiamondExclamationIconThin as DiamondExclamationIconThinDuotone } from "../static/duotone/d.js";
import { DiamondExclamationIconLight as DiamondExclamationIconLightSharp, DiamondExclamationIconRegular as DiamondExclamationIconRegularSharp, DiamondExclamationIconSolid as DiamondExclamationIconSolidSharp, DiamondExclamationIconThin as DiamondExclamationIconThinSharp } from "../static/sharp/d.js";
import { DiamondExclamationIconLight as DiamondExclamationIconLightSharpDuotone, DiamondExclamationIconRegular as DiamondExclamationIconRegularSharpDuotone, DiamondExclamationIconSolid as DiamondExclamationIconSolidSharpDuotone, DiamondExclamationIconThin as DiamondExclamationIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiamondExclamationIconLightClassic,
    "regular": DiamondExclamationIconRegularClassic,
    "solid": DiamondExclamationIconSolidClassic,
    "thin": DiamondExclamationIconThinClassic,
  },
  "duotone": {
    "default": DiamondExclamationIconDefaultDuotone,
    "light": DiamondExclamationIconLightDuotone,
    "regular": DiamondExclamationIconRegularDuotone,
    "thin": DiamondExclamationIconThinDuotone,
  },
  "sharp": {
    "light": DiamondExclamationIconLightSharp,
    "regular": DiamondExclamationIconRegularSharp,
    "solid": DiamondExclamationIconSolidSharp,
    "thin": DiamondExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiamondExclamationIconLightSharpDuotone,
    "regular": DiamondExclamationIconRegularSharpDuotone,
    "solid": DiamondExclamationIconSolidSharpDuotone,
    "thin": DiamondExclamationIconThinSharpDuotone,
  },
};

export const DiamondExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
