import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PantsStraightIconLight as PantsStraightIconLightClassic, PantsStraightIconRegular as PantsStraightIconRegularClassic, PantsStraightIconSolid as PantsStraightIconSolidClassic, PantsStraightIconThin as PantsStraightIconThinClassic } from "../static/classic/p.js";
import { PantsStraightIconDefault as PantsStraightIconDefaultDuotone, PantsStraightIconLight as PantsStraightIconLightDuotone, PantsStraightIconRegular as PantsStraightIconRegularDuotone, PantsStraightIconThin as PantsStraightIconThinDuotone } from "../static/duotone/p.js";
import { PantsStraightIconLight as PantsStraightIconLightSharp, PantsStraightIconRegular as PantsStraightIconRegularSharp, PantsStraightIconSolid as PantsStraightIconSolidSharp, PantsStraightIconThin as PantsStraightIconThinSharp } from "../static/sharp/p.js";
import { PantsStraightIconLight as PantsStraightIconLightSharpDuotone, PantsStraightIconRegular as PantsStraightIconRegularSharpDuotone, PantsStraightIconSolid as PantsStraightIconSolidSharpDuotone, PantsStraightIconThin as PantsStraightIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PantsStraightIconLightClassic,
    "regular": PantsStraightIconRegularClassic,
    "solid": PantsStraightIconSolidClassic,
    "thin": PantsStraightIconThinClassic,
  },
  "duotone": {
    "default": PantsStraightIconDefaultDuotone,
    "light": PantsStraightIconLightDuotone,
    "regular": PantsStraightIconRegularDuotone,
    "thin": PantsStraightIconThinDuotone,
  },
  "sharp": {
    "light": PantsStraightIconLightSharp,
    "regular": PantsStraightIconRegularSharp,
    "solid": PantsStraightIconSolidSharp,
    "thin": PantsStraightIconThinSharp,
  },
  "sharp-duotone": {
    "light": PantsStraightIconLightSharpDuotone,
    "regular": PantsStraightIconRegularSharpDuotone,
    "solid": PantsStraightIconSolidSharpDuotone,
    "thin": PantsStraightIconThinSharpDuotone,
  },
};

export const PantsStraightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
