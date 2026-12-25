import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DivideIconLight as DivideIconLightClassic, DivideIconRegular as DivideIconRegularClassic, DivideIconSolid as DivideIconSolidClassic, DivideIconThin as DivideIconThinClassic } from "../static/classic/d.js";
import { DivideIconDefault as DivideIconDefaultDuotone, DivideIconLight as DivideIconLightDuotone, DivideIconRegular as DivideIconRegularDuotone, DivideIconThin as DivideIconThinDuotone } from "../static/duotone/d.js";
import { DivideIconLight as DivideIconLightSharp, DivideIconRegular as DivideIconRegularSharp, DivideIconSolid as DivideIconSolidSharp, DivideIconThin as DivideIconThinSharp } from "../static/sharp/d.js";
import { DivideIconLight as DivideIconLightSharpDuotone, DivideIconRegular as DivideIconRegularSharpDuotone, DivideIconSolid as DivideIconSolidSharpDuotone, DivideIconThin as DivideIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DivideIconLightClassic,
    "regular": DivideIconRegularClassic,
    "solid": DivideIconSolidClassic,
    "thin": DivideIconThinClassic,
  },
  "duotone": {
    "default": DivideIconDefaultDuotone,
    "light": DivideIconLightDuotone,
    "regular": DivideIconRegularDuotone,
    "thin": DivideIconThinDuotone,
  },
  "sharp": {
    "light": DivideIconLightSharp,
    "regular": DivideIconRegularSharp,
    "solid": DivideIconSolidSharp,
    "thin": DivideIconThinSharp,
  },
  "sharp-duotone": {
    "light": DivideIconLightSharpDuotone,
    "regular": DivideIconRegularSharpDuotone,
    "solid": DivideIconSolidSharpDuotone,
    "thin": DivideIconThinSharpDuotone,
  },
};

export const DivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
