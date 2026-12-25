import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LipsIconLight as LipsIconLightClassic, LipsIconRegular as LipsIconRegularClassic, LipsIconSolid as LipsIconSolidClassic, LipsIconThin as LipsIconThinClassic } from "../static/classic/l.js";
import { LipsIconDefault as LipsIconDefaultDuotone, LipsIconLight as LipsIconLightDuotone, LipsIconRegular as LipsIconRegularDuotone, LipsIconThin as LipsIconThinDuotone } from "../static/duotone/l.js";
import { LipsIconLight as LipsIconLightSharp, LipsIconRegular as LipsIconRegularSharp, LipsIconSolid as LipsIconSolidSharp, LipsIconThin as LipsIconThinSharp } from "../static/sharp/l.js";
import { LipsIconLight as LipsIconLightSharpDuotone, LipsIconRegular as LipsIconRegularSharpDuotone, LipsIconSolid as LipsIconSolidSharpDuotone, LipsIconThin as LipsIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LipsIconSolid as LipsIconSolidVellum } from "../static/vellum/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LipsIconLightClassic,
    "regular": LipsIconRegularClassic,
    "solid": LipsIconSolidClassic,
    "thin": LipsIconThinClassic,
  },
  "duotone": {
    "default": LipsIconDefaultDuotone,
    "light": LipsIconLightDuotone,
    "regular": LipsIconRegularDuotone,
    "thin": LipsIconThinDuotone,
  },
  "sharp": {
    "light": LipsIconLightSharp,
    "regular": LipsIconRegularSharp,
    "solid": LipsIconSolidSharp,
    "thin": LipsIconThinSharp,
  },
  "sharp-duotone": {
    "light": LipsIconLightSharpDuotone,
    "regular": LipsIconRegularSharpDuotone,
    "solid": LipsIconSolidSharpDuotone,
    "thin": LipsIconThinSharpDuotone,
  },
  "vellum": {
    "solid": LipsIconSolidVellum,
  },
};

export const LipsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
