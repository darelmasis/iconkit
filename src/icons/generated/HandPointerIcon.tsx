import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPointerIconLight as HandPointerIconLightClassic, HandPointerIconRegular as HandPointerIconRegularClassic, HandPointerIconSolid as HandPointerIconSolidClassic, HandPointerIconThin as HandPointerIconThinClassic } from "../static/classic/h.js";
import { HandPointerIconDefault as HandPointerIconDefaultDuotone, HandPointerIconLight as HandPointerIconLightDuotone, HandPointerIconRegular as HandPointerIconRegularDuotone, HandPointerIconThin as HandPointerIconThinDuotone } from "../static/duotone/h.js";
import { HandPointerIconLight as HandPointerIconLightSharp, HandPointerIconRegular as HandPointerIconRegularSharp, HandPointerIconSolid as HandPointerIconSolidSharp, HandPointerIconThin as HandPointerIconThinSharp } from "../static/sharp/h.js";
import { HandPointerIconLight as HandPointerIconLightSharpDuotone, HandPointerIconRegular as HandPointerIconRegularSharpDuotone, HandPointerIconSolid as HandPointerIconSolidSharpDuotone, HandPointerIconThin as HandPointerIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPointerIconLightClassic,
    "regular": HandPointerIconRegularClassic,
    "solid": HandPointerIconSolidClassic,
    "thin": HandPointerIconThinClassic,
  },
  "duotone": {
    "default": HandPointerIconDefaultDuotone,
    "light": HandPointerIconLightDuotone,
    "regular": HandPointerIconRegularDuotone,
    "thin": HandPointerIconThinDuotone,
  },
  "sharp": {
    "light": HandPointerIconLightSharp,
    "regular": HandPointerIconRegularSharp,
    "solid": HandPointerIconSolidSharp,
    "thin": HandPointerIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPointerIconLightSharpDuotone,
    "regular": HandPointerIconRegularSharpDuotone,
    "solid": HandPointerIconSolidSharpDuotone,
    "thin": HandPointerIconThinSharpDuotone,
  },
};

export const HandPointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
