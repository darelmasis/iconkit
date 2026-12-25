import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InterrobangIconLight as InterrobangIconLightClassic, InterrobangIconRegular as InterrobangIconRegularClassic, InterrobangIconSolid as InterrobangIconSolidClassic, InterrobangIconThin as InterrobangIconThinClassic } from "../static/classic/i.js";
import { InterrobangIconDefault as InterrobangIconDefaultDuotone, InterrobangIconLight as InterrobangIconLightDuotone, InterrobangIconRegular as InterrobangIconRegularDuotone, InterrobangIconThin as InterrobangIconThinDuotone } from "../static/duotone/i.js";
import { InterrobangIconLight as InterrobangIconLightSharp, InterrobangIconRegular as InterrobangIconRegularSharp, InterrobangIconSolid as InterrobangIconSolidSharp, InterrobangIconThin as InterrobangIconThinSharp } from "../static/sharp/i.js";
import { InterrobangIconLight as InterrobangIconLightSharpDuotone, InterrobangIconRegular as InterrobangIconRegularSharpDuotone, InterrobangIconSolid as InterrobangIconSolidSharpDuotone, InterrobangIconThin as InterrobangIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InterrobangIconLightClassic,
    "regular": InterrobangIconRegularClassic,
    "solid": InterrobangIconSolidClassic,
    "thin": InterrobangIconThinClassic,
  },
  "duotone": {
    "default": InterrobangIconDefaultDuotone,
    "light": InterrobangIconLightDuotone,
    "regular": InterrobangIconRegularDuotone,
    "thin": InterrobangIconThinDuotone,
  },
  "sharp": {
    "light": InterrobangIconLightSharp,
    "regular": InterrobangIconRegularSharp,
    "solid": InterrobangIconSolidSharp,
    "thin": InterrobangIconThinSharp,
  },
  "sharp-duotone": {
    "light": InterrobangIconLightSharpDuotone,
    "regular": InterrobangIconRegularSharpDuotone,
    "solid": InterrobangIconSolidSharpDuotone,
    "thin": InterrobangIconThinSharpDuotone,
  },
};

export const InterrobangIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
