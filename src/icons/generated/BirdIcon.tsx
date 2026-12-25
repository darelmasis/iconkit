import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BirdIconLight as BirdIconLightClassic, BirdIconRegular as BirdIconRegularClassic, BirdIconSolid as BirdIconSolidClassic, BirdIconThin as BirdIconThinClassic } from "../static/classic/b.js";
import { BirdIconDefault as BirdIconDefaultDuotone, BirdIconLight as BirdIconLightDuotone, BirdIconRegular as BirdIconRegularDuotone, BirdIconThin as BirdIconThinDuotone } from "../static/duotone/b.js";
import { BirdIconLight as BirdIconLightSharp, BirdIconRegular as BirdIconRegularSharp, BirdIconSolid as BirdIconSolidSharp, BirdIconThin as BirdIconThinSharp } from "../static/sharp/b.js";
import { BirdIconLight as BirdIconLightSharpDuotone, BirdIconRegular as BirdIconRegularSharpDuotone, BirdIconSolid as BirdIconSolidSharpDuotone, BirdIconThin as BirdIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BirdIconSolid as BirdIconSolidVellum } from "../static/vellum/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BirdIconLightClassic,
    "regular": BirdIconRegularClassic,
    "solid": BirdIconSolidClassic,
    "thin": BirdIconThinClassic,
  },
  "duotone": {
    "default": BirdIconDefaultDuotone,
    "light": BirdIconLightDuotone,
    "regular": BirdIconRegularDuotone,
    "thin": BirdIconThinDuotone,
  },
  "sharp": {
    "light": BirdIconLightSharp,
    "regular": BirdIconRegularSharp,
    "solid": BirdIconSolidSharp,
    "thin": BirdIconThinSharp,
  },
  "sharp-duotone": {
    "light": BirdIconLightSharpDuotone,
    "regular": BirdIconRegularSharpDuotone,
    "solid": BirdIconSolidSharpDuotone,
    "thin": BirdIconThinSharpDuotone,
  },
  "vellum": {
    "solid": BirdIconSolidVellum,
  },
};

export const BirdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
