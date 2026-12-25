import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindCircleExclamationIconLight as WindCircleExclamationIconLightClassic, WindCircleExclamationIconRegular as WindCircleExclamationIconRegularClassic, WindCircleExclamationIconSolid as WindCircleExclamationIconSolidClassic, WindCircleExclamationIconThin as WindCircleExclamationIconThinClassic } from "../static/classic/w.js";
import { WindCircleExclamationIconDefault as WindCircleExclamationIconDefaultDuotone, WindCircleExclamationIconLight as WindCircleExclamationIconLightDuotone, WindCircleExclamationIconRegular as WindCircleExclamationIconRegularDuotone, WindCircleExclamationIconThin as WindCircleExclamationIconThinDuotone } from "../static/duotone/w.js";
import { WindCircleExclamationIconLight as WindCircleExclamationIconLightSharp, WindCircleExclamationIconRegular as WindCircleExclamationIconRegularSharp, WindCircleExclamationIconSolid as WindCircleExclamationIconSolidSharp, WindCircleExclamationIconThin as WindCircleExclamationIconThinSharp } from "../static/sharp/w.js";
import { WindCircleExclamationIconLight as WindCircleExclamationIconLightSharpDuotone, WindCircleExclamationIconRegular as WindCircleExclamationIconRegularSharpDuotone, WindCircleExclamationIconSolid as WindCircleExclamationIconSolidSharpDuotone, WindCircleExclamationIconThin as WindCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindCircleExclamationIconLightClassic,
    "regular": WindCircleExclamationIconRegularClassic,
    "solid": WindCircleExclamationIconSolidClassic,
    "thin": WindCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": WindCircleExclamationIconDefaultDuotone,
    "light": WindCircleExclamationIconLightDuotone,
    "regular": WindCircleExclamationIconRegularDuotone,
    "thin": WindCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": WindCircleExclamationIconLightSharp,
    "regular": WindCircleExclamationIconRegularSharp,
    "solid": WindCircleExclamationIconSolidSharp,
    "thin": WindCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindCircleExclamationIconLightSharpDuotone,
    "regular": WindCircleExclamationIconRegularSharpDuotone,
    "solid": WindCircleExclamationIconSolidSharpDuotone,
    "thin": WindCircleExclamationIconThinSharpDuotone,
  },
};

export const WindCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
