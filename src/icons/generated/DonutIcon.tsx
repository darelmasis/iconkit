import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DonutIconLight as DonutIconLightClassic, DonutIconRegular as DonutIconRegularClassic, DonutIconSolid as DonutIconSolidClassic, DonutIconThin as DonutIconThinClassic } from "../static/classic/d.js";
import { DonutIconDefault as DonutIconDefaultDuotone, DonutIconLight as DonutIconLightDuotone, DonutIconRegular as DonutIconRegularDuotone, DonutIconThin as DonutIconThinDuotone } from "../static/duotone/d.js";
import { DonutIconLight as DonutIconLightSharp, DonutIconRegular as DonutIconRegularSharp, DonutIconSolid as DonutIconSolidSharp, DonutIconThin as DonutIconThinSharp } from "../static/sharp/d.js";
import { DonutIconLight as DonutIconLightSharpDuotone, DonutIconRegular as DonutIconRegularSharpDuotone, DonutIconSolid as DonutIconSolidSharpDuotone, DonutIconThin as DonutIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DonutIconSolid as DonutIconSolidVellum } from "../static/vellum/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DonutIconLightClassic,
    "regular": DonutIconRegularClassic,
    "solid": DonutIconSolidClassic,
    "thin": DonutIconThinClassic,
  },
  "duotone": {
    "default": DonutIconDefaultDuotone,
    "light": DonutIconLightDuotone,
    "regular": DonutIconRegularDuotone,
    "thin": DonutIconThinDuotone,
  },
  "sharp": {
    "light": DonutIconLightSharp,
    "regular": DonutIconRegularSharp,
    "solid": DonutIconSolidSharp,
    "thin": DonutIconThinSharp,
  },
  "sharp-duotone": {
    "light": DonutIconLightSharpDuotone,
    "regular": DonutIconRegularSharpDuotone,
    "solid": DonutIconSolidSharpDuotone,
    "thin": DonutIconThinSharpDuotone,
  },
  "vellum": {
    "solid": DonutIconSolidVellum,
  },
};

export const DonutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
