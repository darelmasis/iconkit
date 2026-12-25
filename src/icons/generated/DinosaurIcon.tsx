import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DinosaurIconLight as DinosaurIconLightClassic, DinosaurIconRegular as DinosaurIconRegularClassic, DinosaurIconSolid as DinosaurIconSolidClassic, DinosaurIconThin as DinosaurIconThinClassic } from "../static/classic/d.js";
import { DinosaurIconDefault as DinosaurIconDefaultDuotone, DinosaurIconLight as DinosaurIconLightDuotone, DinosaurIconRegular as DinosaurIconRegularDuotone, DinosaurIconThin as DinosaurIconThinDuotone } from "../static/duotone/d.js";
import { DinosaurIconLight as DinosaurIconLightSharp, DinosaurIconRegular as DinosaurIconRegularSharp, DinosaurIconSolid as DinosaurIconSolidSharp, DinosaurIconThin as DinosaurIconThinSharp } from "../static/sharp/d.js";
import { DinosaurIconLight as DinosaurIconLightSharpDuotone, DinosaurIconRegular as DinosaurIconRegularSharpDuotone, DinosaurIconSolid as DinosaurIconSolidSharpDuotone, DinosaurIconThin as DinosaurIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DinosaurIconSolid as DinosaurIconSolidVellum } from "../static/vellum/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DinosaurIconLightClassic,
    "regular": DinosaurIconRegularClassic,
    "solid": DinosaurIconSolidClassic,
    "thin": DinosaurIconThinClassic,
  },
  "duotone": {
    "default": DinosaurIconDefaultDuotone,
    "light": DinosaurIconLightDuotone,
    "regular": DinosaurIconRegularDuotone,
    "thin": DinosaurIconThinDuotone,
  },
  "sharp": {
    "light": DinosaurIconLightSharp,
    "regular": DinosaurIconRegularSharp,
    "solid": DinosaurIconSolidSharp,
    "thin": DinosaurIconThinSharp,
  },
  "sharp-duotone": {
    "light": DinosaurIconLightSharpDuotone,
    "regular": DinosaurIconRegularSharpDuotone,
    "solid": DinosaurIconSolidSharpDuotone,
    "thin": DinosaurIconThinSharpDuotone,
  },
  "vellum": {
    "solid": DinosaurIconSolidVellum,
  },
};

export const DinosaurIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
