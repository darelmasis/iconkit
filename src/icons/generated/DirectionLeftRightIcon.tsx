import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DirectionLeftRightIconLight as DirectionLeftRightIconLightClassic, DirectionLeftRightIconRegular as DirectionLeftRightIconRegularClassic, DirectionLeftRightIconSolid as DirectionLeftRightIconSolidClassic, DirectionLeftRightIconThin as DirectionLeftRightIconThinClassic } from "../static/classic/d.js";
import { DirectionLeftRightIconDefault as DirectionLeftRightIconDefaultDuotone, DirectionLeftRightIconLight as DirectionLeftRightIconLightDuotone, DirectionLeftRightIconRegular as DirectionLeftRightIconRegularDuotone, DirectionLeftRightIconThin as DirectionLeftRightIconThinDuotone } from "../static/duotone/d.js";
import { DirectionLeftRightIconLight as DirectionLeftRightIconLightSharp, DirectionLeftRightIconRegular as DirectionLeftRightIconRegularSharp, DirectionLeftRightIconSolid as DirectionLeftRightIconSolidSharp, DirectionLeftRightIconThin as DirectionLeftRightIconThinSharp } from "../static/sharp/d.js";
import { DirectionLeftRightIconLight as DirectionLeftRightIconLightSharpDuotone, DirectionLeftRightIconRegular as DirectionLeftRightIconRegularSharpDuotone, DirectionLeftRightIconSolid as DirectionLeftRightIconSolidSharpDuotone, DirectionLeftRightIconThin as DirectionLeftRightIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DirectionLeftRightIconLightClassic,
    "regular": DirectionLeftRightIconRegularClassic,
    "solid": DirectionLeftRightIconSolidClassic,
    "thin": DirectionLeftRightIconThinClassic,
  },
  "duotone": {
    "default": DirectionLeftRightIconDefaultDuotone,
    "light": DirectionLeftRightIconLightDuotone,
    "regular": DirectionLeftRightIconRegularDuotone,
    "thin": DirectionLeftRightIconThinDuotone,
  },
  "sharp": {
    "light": DirectionLeftRightIconLightSharp,
    "regular": DirectionLeftRightIconRegularSharp,
    "solid": DirectionLeftRightIconSolidSharp,
    "thin": DirectionLeftRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": DirectionLeftRightIconLightSharpDuotone,
    "regular": DirectionLeftRightIconRegularSharpDuotone,
    "solid": DirectionLeftRightIconSolidSharpDuotone,
    "thin": DirectionLeftRightIconThinSharpDuotone,
  },
};

export const DirectionLeftRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
