import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SandwichIconLight as SandwichIconLightClassic, SandwichIconRegular as SandwichIconRegularClassic, SandwichIconSolid as SandwichIconSolidClassic, SandwichIconThin as SandwichIconThinClassic } from "../static/classic/s.js";
import { SandwichIconDefault as SandwichIconDefaultDuotone, SandwichIconLight as SandwichIconLightDuotone, SandwichIconRegular as SandwichIconRegularDuotone, SandwichIconThin as SandwichIconThinDuotone } from "../static/duotone/s.js";
import { SandwichIconLight as SandwichIconLightSharp, SandwichIconRegular as SandwichIconRegularSharp, SandwichIconSolid as SandwichIconSolidSharp, SandwichIconThin as SandwichIconThinSharp } from "../static/sharp/s.js";
import { SandwichIconLight as SandwichIconLightSharpDuotone, SandwichIconRegular as SandwichIconRegularSharpDuotone, SandwichIconSolid as SandwichIconSolidSharpDuotone, SandwichIconThin as SandwichIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SandwichIconSolid as SandwichIconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SandwichIconLightClassic,
    "regular": SandwichIconRegularClassic,
    "solid": SandwichIconSolidClassic,
    "thin": SandwichIconThinClassic,
  },
  "duotone": {
    "default": SandwichIconDefaultDuotone,
    "light": SandwichIconLightDuotone,
    "regular": SandwichIconRegularDuotone,
    "thin": SandwichIconThinDuotone,
  },
  "sharp": {
    "light": SandwichIconLightSharp,
    "regular": SandwichIconRegularSharp,
    "solid": SandwichIconSolidSharp,
    "thin": SandwichIconThinSharp,
  },
  "sharp-duotone": {
    "light": SandwichIconLightSharpDuotone,
    "regular": SandwichIconRegularSharpDuotone,
    "solid": SandwichIconSolidSharpDuotone,
    "thin": SandwichIconThinSharpDuotone,
  },
  "vellum": {
    "solid": SandwichIconSolidVellum,
  },
};

export const SandwichIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
