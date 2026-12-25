import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPointUpIconLight as HandPointUpIconLightClassic, HandPointUpIconRegular as HandPointUpIconRegularClassic, HandPointUpIconSolid as HandPointUpIconSolidClassic, HandPointUpIconThin as HandPointUpIconThinClassic } from "../static/classic/h.js";
import { HandPointUpIconDefault as HandPointUpIconDefaultDuotone, HandPointUpIconLight as HandPointUpIconLightDuotone, HandPointUpIconRegular as HandPointUpIconRegularDuotone, HandPointUpIconThin as HandPointUpIconThinDuotone } from "../static/duotone/h.js";
import { HandPointUpIconRegular as HandPointUpIconRegularPixel } from "../static/pixel/h.js";
import { HandPointUpIconLight as HandPointUpIconLightSharp, HandPointUpIconRegular as HandPointUpIconRegularSharp, HandPointUpIconSolid as HandPointUpIconSolidSharp, HandPointUpIconThin as HandPointUpIconThinSharp } from "../static/sharp/h.js";
import { HandPointUpIconLight as HandPointUpIconLightSharpDuotone, HandPointUpIconRegular as HandPointUpIconRegularSharpDuotone, HandPointUpIconSolid as HandPointUpIconSolidSharpDuotone, HandPointUpIconThin as HandPointUpIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPointUpIconLightClassic,
    "regular": HandPointUpIconRegularClassic,
    "solid": HandPointUpIconSolidClassic,
    "thin": HandPointUpIconThinClassic,
  },
  "duotone": {
    "default": HandPointUpIconDefaultDuotone,
    "light": HandPointUpIconLightDuotone,
    "regular": HandPointUpIconRegularDuotone,
    "thin": HandPointUpIconThinDuotone,
  },
  "pixel": {
    "regular": HandPointUpIconRegularPixel,
  },
  "sharp": {
    "light": HandPointUpIconLightSharp,
    "regular": HandPointUpIconRegularSharp,
    "solid": HandPointUpIconSolidSharp,
    "thin": HandPointUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPointUpIconLightSharpDuotone,
    "regular": HandPointUpIconRegularSharpDuotone,
    "solid": HandPointUpIconSolidSharpDuotone,
    "thin": HandPointUpIconThinSharpDuotone,
  },
};

export const HandPointUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
