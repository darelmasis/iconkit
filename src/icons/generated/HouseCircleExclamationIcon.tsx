import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseCircleExclamationIconLight as HouseCircleExclamationIconLightClassic, HouseCircleExclamationIconRegular as HouseCircleExclamationIconRegularClassic, HouseCircleExclamationIconSolid as HouseCircleExclamationIconSolidClassic, HouseCircleExclamationIconThin as HouseCircleExclamationIconThinClassic } from "../static/classic/h.js";
import { HouseCircleExclamationIconDefault as HouseCircleExclamationIconDefaultDuotone, HouseCircleExclamationIconLight as HouseCircleExclamationIconLightDuotone, HouseCircleExclamationIconRegular as HouseCircleExclamationIconRegularDuotone, HouseCircleExclamationIconThin as HouseCircleExclamationIconThinDuotone } from "../static/duotone/h.js";
import { HouseCircleExclamationIconLight as HouseCircleExclamationIconLightSharp, HouseCircleExclamationIconRegular as HouseCircleExclamationIconRegularSharp, HouseCircleExclamationIconSolid as HouseCircleExclamationIconSolidSharp, HouseCircleExclamationIconThin as HouseCircleExclamationIconThinSharp } from "../static/sharp/h.js";
import { HouseCircleExclamationIconLight as HouseCircleExclamationIconLightSharpDuotone, HouseCircleExclamationIconRegular as HouseCircleExclamationIconRegularSharpDuotone, HouseCircleExclamationIconSolid as HouseCircleExclamationIconSolidSharpDuotone, HouseCircleExclamationIconThin as HouseCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseCircleExclamationIconLightClassic,
    "regular": HouseCircleExclamationIconRegularClassic,
    "solid": HouseCircleExclamationIconSolidClassic,
    "thin": HouseCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": HouseCircleExclamationIconDefaultDuotone,
    "light": HouseCircleExclamationIconLightDuotone,
    "regular": HouseCircleExclamationIconRegularDuotone,
    "thin": HouseCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": HouseCircleExclamationIconLightSharp,
    "regular": HouseCircleExclamationIconRegularSharp,
    "solid": HouseCircleExclamationIconSolidSharp,
    "thin": HouseCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseCircleExclamationIconLightSharpDuotone,
    "regular": HouseCircleExclamationIconRegularSharpDuotone,
    "solid": HouseCircleExclamationIconSolidSharpDuotone,
    "thin": HouseCircleExclamationIconThinSharpDuotone,
  },
};

export const HouseCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
