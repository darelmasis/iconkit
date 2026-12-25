import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AtomAltIconLight as AtomAltIconLightClassic, AtomAltIconRegular as AtomAltIconRegularClassic, AtomAltIconSolid as AtomAltIconSolidClassic, AtomAltIconThin as AtomAltIconThinClassic } from "../static/classic/a.js";
import { AtomAltIconDefault as AtomAltIconDefaultDuotone, AtomAltIconLight as AtomAltIconLightDuotone, AtomAltIconRegular as AtomAltIconRegularDuotone, AtomAltIconThin as AtomAltIconThinDuotone } from "../static/duotone/a.js";
import { AtomAltIconLight as AtomAltIconLightSharp, AtomAltIconRegular as AtomAltIconRegularSharp, AtomAltIconSolid as AtomAltIconSolidSharp, AtomAltIconThin as AtomAltIconThinSharp } from "../static/sharp/a.js";
import { AtomAltIconLight as AtomAltIconLightSharpDuotone, AtomAltIconRegular as AtomAltIconRegularSharpDuotone, AtomAltIconSolid as AtomAltIconSolidSharpDuotone, AtomAltIconThin as AtomAltIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AtomAltIconSolid as AtomAltIconSolidVellum } from "../static/vellum/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AtomAltIconLightClassic,
    "regular": AtomAltIconRegularClassic,
    "solid": AtomAltIconSolidClassic,
    "thin": AtomAltIconThinClassic,
  },
  "duotone": {
    "default": AtomAltIconDefaultDuotone,
    "light": AtomAltIconLightDuotone,
    "regular": AtomAltIconRegularDuotone,
    "thin": AtomAltIconThinDuotone,
  },
  "sharp": {
    "light": AtomAltIconLightSharp,
    "regular": AtomAltIconRegularSharp,
    "solid": AtomAltIconSolidSharp,
    "thin": AtomAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": AtomAltIconLightSharpDuotone,
    "regular": AtomAltIconRegularSharpDuotone,
    "solid": AtomAltIconSolidSharpDuotone,
    "thin": AtomAltIconThinSharpDuotone,
  },
  "vellum": {
    "solid": AtomAltIconSolidVellum,
  },
};

export const AtomAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
