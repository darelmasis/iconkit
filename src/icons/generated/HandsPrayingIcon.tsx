import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsPrayingIconLight as HandsPrayingIconLightClassic, HandsPrayingIconRegular as HandsPrayingIconRegularClassic, HandsPrayingIconSolid as HandsPrayingIconSolidClassic, HandsPrayingIconThin as HandsPrayingIconThinClassic } from "../static/classic/h.js";
import { HandsPrayingIconDefault as HandsPrayingIconDefaultDuotone, HandsPrayingIconLight as HandsPrayingIconLightDuotone, HandsPrayingIconRegular as HandsPrayingIconRegularDuotone, HandsPrayingIconThin as HandsPrayingIconThinDuotone } from "../static/duotone/h.js";
import { HandsPrayingIconLight as HandsPrayingIconLightSharp, HandsPrayingIconRegular as HandsPrayingIconRegularSharp, HandsPrayingIconSolid as HandsPrayingIconSolidSharp, HandsPrayingIconThin as HandsPrayingIconThinSharp } from "../static/sharp/h.js";
import { HandsPrayingIconLight as HandsPrayingIconLightSharpDuotone, HandsPrayingIconRegular as HandsPrayingIconRegularSharpDuotone, HandsPrayingIconSolid as HandsPrayingIconSolidSharpDuotone, HandsPrayingIconThin as HandsPrayingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsPrayingIconLightClassic,
    "regular": HandsPrayingIconRegularClassic,
    "solid": HandsPrayingIconSolidClassic,
    "thin": HandsPrayingIconThinClassic,
  },
  "duotone": {
    "default": HandsPrayingIconDefaultDuotone,
    "light": HandsPrayingIconLightDuotone,
    "regular": HandsPrayingIconRegularDuotone,
    "thin": HandsPrayingIconThinDuotone,
  },
  "sharp": {
    "light": HandsPrayingIconLightSharp,
    "regular": HandsPrayingIconRegularSharp,
    "solid": HandsPrayingIconSolidSharp,
    "thin": HandsPrayingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsPrayingIconLightSharpDuotone,
    "regular": HandsPrayingIconRegularSharpDuotone,
    "solid": HandsPrayingIconSolidSharpDuotone,
    "thin": HandsPrayingIconThinSharpDuotone,
  },
};

export const HandsPrayingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
