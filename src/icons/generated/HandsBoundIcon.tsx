import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsBoundIconLight as HandsBoundIconLightClassic, HandsBoundIconRegular as HandsBoundIconRegularClassic, HandsBoundIconSolid as HandsBoundIconSolidClassic, HandsBoundIconThin as HandsBoundIconThinClassic } from "../static/classic/h.js";
import { HandsBoundIconDefault as HandsBoundIconDefaultDuotone, HandsBoundIconLight as HandsBoundIconLightDuotone, HandsBoundIconRegular as HandsBoundIconRegularDuotone, HandsBoundIconThin as HandsBoundIconThinDuotone } from "../static/duotone/h.js";
import { HandsBoundIconLight as HandsBoundIconLightSharp, HandsBoundIconRegular as HandsBoundIconRegularSharp, HandsBoundIconSolid as HandsBoundIconSolidSharp, HandsBoundIconThin as HandsBoundIconThinSharp } from "../static/sharp/h.js";
import { HandsBoundIconLight as HandsBoundIconLightSharpDuotone, HandsBoundIconRegular as HandsBoundIconRegularSharpDuotone, HandsBoundIconSolid as HandsBoundIconSolidSharpDuotone, HandsBoundIconThin as HandsBoundIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsBoundIconLightClassic,
    "regular": HandsBoundIconRegularClassic,
    "solid": HandsBoundIconSolidClassic,
    "thin": HandsBoundIconThinClassic,
  },
  "duotone": {
    "default": HandsBoundIconDefaultDuotone,
    "light": HandsBoundIconLightDuotone,
    "regular": HandsBoundIconRegularDuotone,
    "thin": HandsBoundIconThinDuotone,
  },
  "sharp": {
    "light": HandsBoundIconLightSharp,
    "regular": HandsBoundIconRegularSharp,
    "solid": HandsBoundIconSolidSharp,
    "thin": HandsBoundIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsBoundIconLightSharpDuotone,
    "regular": HandsBoundIconRegularSharpDuotone,
    "solid": HandsBoundIconSolidSharpDuotone,
    "thin": HandsBoundIconThinSharpDuotone,
  },
};

export const HandsBoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
