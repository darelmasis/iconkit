import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleNAIconLight as RectangleNAIconLightClassic, RectangleNAIconRegular as RectangleNAIconRegularClassic, RectangleNAIconSolid as RectangleNAIconSolidClassic, RectangleNAIconThin as RectangleNAIconThinClassic } from "../static/classic/r.js";
import { RectangleNAIconDefault as RectangleNAIconDefaultDuotone, RectangleNAIconLight as RectangleNAIconLightDuotone, RectangleNAIconRegular as RectangleNAIconRegularDuotone, RectangleNAIconThin as RectangleNAIconThinDuotone } from "../static/duotone/r.js";
import { RectangleNAIconLight as RectangleNAIconLightSharp, RectangleNAIconRegular as RectangleNAIconRegularSharp, RectangleNAIconSolid as RectangleNAIconSolidSharp, RectangleNAIconThin as RectangleNAIconThinSharp } from "../static/sharp/r.js";
import { RectangleNAIconLight as RectangleNAIconLightSharpDuotone, RectangleNAIconRegular as RectangleNAIconRegularSharpDuotone, RectangleNAIconSolid as RectangleNAIconSolidSharpDuotone, RectangleNAIconThin as RectangleNAIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleNAIconLightClassic,
    "regular": RectangleNAIconRegularClassic,
    "solid": RectangleNAIconSolidClassic,
    "thin": RectangleNAIconThinClassic,
  },
  "duotone": {
    "default": RectangleNAIconDefaultDuotone,
    "light": RectangleNAIconLightDuotone,
    "regular": RectangleNAIconRegularDuotone,
    "thin": RectangleNAIconThinDuotone,
  },
  "sharp": {
    "light": RectangleNAIconLightSharp,
    "regular": RectangleNAIconRegularSharp,
    "solid": RectangleNAIconSolidSharp,
    "thin": RectangleNAIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleNAIconLightSharpDuotone,
    "regular": RectangleNAIconRegularSharpDuotone,
    "solid": RectangleNAIconSolidSharpDuotone,
    "thin": RectangleNAIconThinSharpDuotone,
  },
};

export const RectangleNAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
