import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneCircleExclamationIconLight as PlaneCircleExclamationIconLightClassic, PlaneCircleExclamationIconRegular as PlaneCircleExclamationIconRegularClassic, PlaneCircleExclamationIconSolid as PlaneCircleExclamationIconSolidClassic, PlaneCircleExclamationIconThin as PlaneCircleExclamationIconThinClassic } from "../static/classic/p.js";
import { PlaneCircleExclamationIconDefault as PlaneCircleExclamationIconDefaultDuotone, PlaneCircleExclamationIconLight as PlaneCircleExclamationIconLightDuotone, PlaneCircleExclamationIconRegular as PlaneCircleExclamationIconRegularDuotone, PlaneCircleExclamationIconThin as PlaneCircleExclamationIconThinDuotone } from "../static/duotone/p.js";
import { PlaneCircleExclamationIconLight as PlaneCircleExclamationIconLightSharp, PlaneCircleExclamationIconRegular as PlaneCircleExclamationIconRegularSharp, PlaneCircleExclamationIconSolid as PlaneCircleExclamationIconSolidSharp, PlaneCircleExclamationIconThin as PlaneCircleExclamationIconThinSharp } from "../static/sharp/p.js";
import { PlaneCircleExclamationIconLight as PlaneCircleExclamationIconLightSharpDuotone, PlaneCircleExclamationIconRegular as PlaneCircleExclamationIconRegularSharpDuotone, PlaneCircleExclamationIconSolid as PlaneCircleExclamationIconSolidSharpDuotone, PlaneCircleExclamationIconThin as PlaneCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneCircleExclamationIconLightClassic,
    "regular": PlaneCircleExclamationIconRegularClassic,
    "solid": PlaneCircleExclamationIconSolidClassic,
    "thin": PlaneCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": PlaneCircleExclamationIconDefaultDuotone,
    "light": PlaneCircleExclamationIconLightDuotone,
    "regular": PlaneCircleExclamationIconRegularDuotone,
    "thin": PlaneCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": PlaneCircleExclamationIconLightSharp,
    "regular": PlaneCircleExclamationIconRegularSharp,
    "solid": PlaneCircleExclamationIconSolidSharp,
    "thin": PlaneCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneCircleExclamationIconLightSharpDuotone,
    "regular": PlaneCircleExclamationIconRegularSharpDuotone,
    "solid": PlaneCircleExclamationIconSolidSharpDuotone,
    "thin": PlaneCircleExclamationIconThinSharpDuotone,
  },
};

export const PlaneCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
