import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDivideIconLight as SquareDivideIconLightClassic, SquareDivideIconRegular as SquareDivideIconRegularClassic, SquareDivideIconSolid as SquareDivideIconSolidClassic, SquareDivideIconThin as SquareDivideIconThinClassic } from "../static/classic/s.js";
import { SquareDivideIconDefault as SquareDivideIconDefaultDuotone, SquareDivideIconLight as SquareDivideIconLightDuotone, SquareDivideIconRegular as SquareDivideIconRegularDuotone, SquareDivideIconThin as SquareDivideIconThinDuotone } from "../static/duotone/s.js";
import { SquareDivideIconLight as SquareDivideIconLightSharp, SquareDivideIconRegular as SquareDivideIconRegularSharp, SquareDivideIconSolid as SquareDivideIconSolidSharp, SquareDivideIconThin as SquareDivideIconThinSharp } from "../static/sharp/s.js";
import { SquareDivideIconLight as SquareDivideIconLightSharpDuotone, SquareDivideIconRegular as SquareDivideIconRegularSharpDuotone, SquareDivideIconSolid as SquareDivideIconSolidSharpDuotone, SquareDivideIconThin as SquareDivideIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDivideIconLightClassic,
    "regular": SquareDivideIconRegularClassic,
    "solid": SquareDivideIconSolidClassic,
    "thin": SquareDivideIconThinClassic,
  },
  "duotone": {
    "default": SquareDivideIconDefaultDuotone,
    "light": SquareDivideIconLightDuotone,
    "regular": SquareDivideIconRegularDuotone,
    "thin": SquareDivideIconThinDuotone,
  },
  "sharp": {
    "light": SquareDivideIconLightSharp,
    "regular": SquareDivideIconRegularSharp,
    "solid": SquareDivideIconSolidSharp,
    "thin": SquareDivideIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDivideIconLightSharpDuotone,
    "regular": SquareDivideIconRegularSharpDuotone,
    "solid": SquareDivideIconSolidSharpDuotone,
    "thin": SquareDivideIconThinSharpDuotone,
  },
};

export const SquareDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
