import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MugIconLight as MugIconLightClassic, MugIconRegular as MugIconRegularClassic, MugIconSolid as MugIconSolidClassic, MugIconThin as MugIconThinClassic } from "../static/classic/m.js";
import { MugIconDefault as MugIconDefaultDuotone, MugIconLight as MugIconLightDuotone, MugIconRegular as MugIconRegularDuotone, MugIconThin as MugIconThinDuotone } from "../static/duotone/m.js";
import { MugIconLight as MugIconLightSharp, MugIconRegular as MugIconRegularSharp, MugIconSolid as MugIconSolidSharp, MugIconThin as MugIconThinSharp } from "../static/sharp/m.js";
import { MugIconLight as MugIconLightSharpDuotone, MugIconRegular as MugIconRegularSharpDuotone, MugIconSolid as MugIconSolidSharpDuotone, MugIconThin as MugIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MugIconSolid as MugIconSolidVellum } from "../static/vellum/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MugIconLightClassic,
    "regular": MugIconRegularClassic,
    "solid": MugIconSolidClassic,
    "thin": MugIconThinClassic,
  },
  "duotone": {
    "default": MugIconDefaultDuotone,
    "light": MugIconLightDuotone,
    "regular": MugIconRegularDuotone,
    "thin": MugIconThinDuotone,
  },
  "sharp": {
    "light": MugIconLightSharp,
    "regular": MugIconRegularSharp,
    "solid": MugIconSolidSharp,
    "thin": MugIconThinSharp,
  },
  "sharp-duotone": {
    "light": MugIconLightSharpDuotone,
    "regular": MugIconRegularSharpDuotone,
    "solid": MugIconSolidSharpDuotone,
    "thin": MugIconThinSharpDuotone,
  },
  "vellum": {
    "solid": MugIconSolidVellum,
  },
};

export const MugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
