import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CactusIconLight as CactusIconLightClassic, CactusIconRegular as CactusIconRegularClassic, CactusIconSolid as CactusIconSolidClassic, CactusIconThin as CactusIconThinClassic } from "../static/classic/c.js";
import { CactusIconDefault as CactusIconDefaultDuotone, CactusIconLight as CactusIconLightDuotone, CactusIconRegular as CactusIconRegularDuotone, CactusIconThin as CactusIconThinDuotone } from "../static/duotone/c.js";
import { CactusIconLight as CactusIconLightSharp, CactusIconRegular as CactusIconRegularSharp, CactusIconSolid as CactusIconSolidSharp, CactusIconThin as CactusIconThinSharp } from "../static/sharp/c.js";
import { CactusIconLight as CactusIconLightSharpDuotone, CactusIconRegular as CactusIconRegularSharpDuotone, CactusIconSolid as CactusIconSolidSharpDuotone, CactusIconThin as CactusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CactusIconSolid as CactusIconSolidVellum } from "../static/vellum/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CactusIconLightClassic,
    "regular": CactusIconRegularClassic,
    "solid": CactusIconSolidClassic,
    "thin": CactusIconThinClassic,
  },
  "duotone": {
    "default": CactusIconDefaultDuotone,
    "light": CactusIconLightDuotone,
    "regular": CactusIconRegularDuotone,
    "thin": CactusIconThinDuotone,
  },
  "sharp": {
    "light": CactusIconLightSharp,
    "regular": CactusIconRegularSharp,
    "solid": CactusIconSolidSharp,
    "thin": CactusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CactusIconLightSharpDuotone,
    "regular": CactusIconRegularSharpDuotone,
    "solid": CactusIconSolidSharpDuotone,
    "thin": CactusIconThinSharpDuotone,
  },
  "vellum": {
    "solid": CactusIconSolidVellum,
  },
};

export const CactusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
