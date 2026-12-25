import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AcornIconLight as AcornIconLightClassic, AcornIconRegular as AcornIconRegularClassic, AcornIconSolid as AcornIconSolidClassic, AcornIconThin as AcornIconThinClassic } from "../static/classic/a.js";
import { AcornIconDefault as AcornIconDefaultDuotone, AcornIconLight as AcornIconLightDuotone, AcornIconRegular as AcornIconRegularDuotone, AcornIconThin as AcornIconThinDuotone } from "../static/duotone/a.js";
import { AcornIconLight as AcornIconLightSharp, AcornIconRegular as AcornIconRegularSharp, AcornIconSolid as AcornIconSolidSharp, AcornIconThin as AcornIconThinSharp } from "../static/sharp/a.js";
import { AcornIconLight as AcornIconLightSharpDuotone, AcornIconRegular as AcornIconRegularSharpDuotone, AcornIconSolid as AcornIconSolidSharpDuotone, AcornIconThin as AcornIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AcornIconSolid as AcornIconSolidVellum } from "../static/vellum/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AcornIconLightClassic,
    "regular": AcornIconRegularClassic,
    "solid": AcornIconSolidClassic,
    "thin": AcornIconThinClassic,
  },
  "duotone": {
    "default": AcornIconDefaultDuotone,
    "light": AcornIconLightDuotone,
    "regular": AcornIconRegularDuotone,
    "thin": AcornIconThinDuotone,
  },
  "sharp": {
    "light": AcornIconLightSharp,
    "regular": AcornIconRegularSharp,
    "solid": AcornIconSolidSharp,
    "thin": AcornIconThinSharp,
  },
  "sharp-duotone": {
    "light": AcornIconLightSharpDuotone,
    "regular": AcornIconRegularSharpDuotone,
    "solid": AcornIconSolidSharpDuotone,
    "thin": AcornIconThinSharpDuotone,
  },
  "vellum": {
    "solid": AcornIconSolidVellum,
  },
};

export const AcornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
