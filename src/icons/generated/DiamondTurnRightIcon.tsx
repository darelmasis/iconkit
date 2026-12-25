import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiamondTurnRightIconLight as DiamondTurnRightIconLightClassic, DiamondTurnRightIconRegular as DiamondTurnRightIconRegularClassic, DiamondTurnRightIconSolid as DiamondTurnRightIconSolidClassic, DiamondTurnRightIconThin as DiamondTurnRightIconThinClassic } from "../static/classic/d.js";
import { DiamondTurnRightIconDefault as DiamondTurnRightIconDefaultDuotone, DiamondTurnRightIconLight as DiamondTurnRightIconLightDuotone, DiamondTurnRightIconRegular as DiamondTurnRightIconRegularDuotone, DiamondTurnRightIconThin as DiamondTurnRightIconThinDuotone } from "../static/duotone/d.js";
import { DiamondTurnRightIconLight as DiamondTurnRightIconLightSharp, DiamondTurnRightIconRegular as DiamondTurnRightIconRegularSharp, DiamondTurnRightIconSolid as DiamondTurnRightIconSolidSharp, DiamondTurnRightIconThin as DiamondTurnRightIconThinSharp } from "../static/sharp/d.js";
import { DiamondTurnRightIconLight as DiamondTurnRightIconLightSharpDuotone, DiamondTurnRightIconRegular as DiamondTurnRightIconRegularSharpDuotone, DiamondTurnRightIconSolid as DiamondTurnRightIconSolidSharpDuotone, DiamondTurnRightIconThin as DiamondTurnRightIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiamondTurnRightIconLightClassic,
    "regular": DiamondTurnRightIconRegularClassic,
    "solid": DiamondTurnRightIconSolidClassic,
    "thin": DiamondTurnRightIconThinClassic,
  },
  "duotone": {
    "default": DiamondTurnRightIconDefaultDuotone,
    "light": DiamondTurnRightIconLightDuotone,
    "regular": DiamondTurnRightIconRegularDuotone,
    "thin": DiamondTurnRightIconThinDuotone,
  },
  "sharp": {
    "light": DiamondTurnRightIconLightSharp,
    "regular": DiamondTurnRightIconRegularSharp,
    "solid": DiamondTurnRightIconSolidSharp,
    "thin": DiamondTurnRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiamondTurnRightIconLightSharpDuotone,
    "regular": DiamondTurnRightIconRegularSharpDuotone,
    "solid": DiamondTurnRightIconSolidSharpDuotone,
    "thin": DiamondTurnRightIconThinSharpDuotone,
  },
};

export const DiamondTurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
