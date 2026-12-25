import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartSquareIconLight as HeartSquareIconLightClassic, HeartSquareIconRegular as HeartSquareIconRegularClassic, HeartSquareIconSolid as HeartSquareIconSolidClassic, HeartSquareIconThin as HeartSquareIconThinClassic } from "../static/classic/h.js";
import { HeartSquareIconDefault as HeartSquareIconDefaultDuotone, HeartSquareIconLight as HeartSquareIconLightDuotone, HeartSquareIconRegular as HeartSquareIconRegularDuotone, HeartSquareIconThin as HeartSquareIconThinDuotone } from "../static/duotone/h.js";
import { HeartSquareIconLight as HeartSquareIconLightSharp, HeartSquareIconRegular as HeartSquareIconRegularSharp, HeartSquareIconSolid as HeartSquareIconSolidSharp, HeartSquareIconThin as HeartSquareIconThinSharp } from "../static/sharp/h.js";
import { HeartSquareIconLight as HeartSquareIconLightSharpDuotone, HeartSquareIconRegular as HeartSquareIconRegularSharpDuotone, HeartSquareIconSolid as HeartSquareIconSolidSharpDuotone, HeartSquareIconThin as HeartSquareIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartSquareIconLightClassic,
    "regular": HeartSquareIconRegularClassic,
    "solid": HeartSquareIconSolidClassic,
    "thin": HeartSquareIconThinClassic,
  },
  "duotone": {
    "default": HeartSquareIconDefaultDuotone,
    "light": HeartSquareIconLightDuotone,
    "regular": HeartSquareIconRegularDuotone,
    "thin": HeartSquareIconThinDuotone,
  },
  "sharp": {
    "light": HeartSquareIconLightSharp,
    "regular": HeartSquareIconRegularSharp,
    "solid": HeartSquareIconSolidSharp,
    "thin": HeartSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartSquareIconLightSharpDuotone,
    "regular": HeartSquareIconRegularSharpDuotone,
    "solid": HeartSquareIconSolidSharpDuotone,
    "thin": HeartSquareIconThinSharpDuotone,
  },
};

export const HeartSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
