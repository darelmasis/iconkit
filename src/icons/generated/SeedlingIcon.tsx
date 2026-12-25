import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SeedlingIconLight as SeedlingIconLightClassic, SeedlingIconRegular as SeedlingIconRegularClassic, SeedlingIconSolid as SeedlingIconSolidClassic, SeedlingIconThin as SeedlingIconThinClassic } from "../static/classic/s.js";
import { SeedlingIconDefault as SeedlingIconDefaultDuotone, SeedlingIconLight as SeedlingIconLightDuotone, SeedlingIconRegular as SeedlingIconRegularDuotone, SeedlingIconThin as SeedlingIconThinDuotone } from "../static/duotone/s.js";
import { SeedlingIconLight as SeedlingIconLightSharp, SeedlingIconRegular as SeedlingIconRegularSharp, SeedlingIconSolid as SeedlingIconSolidSharp, SeedlingIconThin as SeedlingIconThinSharp } from "../static/sharp/s.js";
import { SeedlingIconLight as SeedlingIconLightSharpDuotone, SeedlingIconRegular as SeedlingIconRegularSharpDuotone, SeedlingIconSolid as SeedlingIconSolidSharpDuotone, SeedlingIconThin as SeedlingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SeedlingIconSolid as SeedlingIconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SeedlingIconLightClassic,
    "regular": SeedlingIconRegularClassic,
    "solid": SeedlingIconSolidClassic,
    "thin": SeedlingIconThinClassic,
  },
  "duotone": {
    "default": SeedlingIconDefaultDuotone,
    "light": SeedlingIconLightDuotone,
    "regular": SeedlingIconRegularDuotone,
    "thin": SeedlingIconThinDuotone,
  },
  "sharp": {
    "light": SeedlingIconLightSharp,
    "regular": SeedlingIconRegularSharp,
    "solid": SeedlingIconSolidSharp,
    "thin": SeedlingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SeedlingIconLightSharpDuotone,
    "regular": SeedlingIconRegularSharpDuotone,
    "solid": SeedlingIconSolidSharpDuotone,
    "thin": SeedlingIconThinSharpDuotone,
  },
  "vellum": {
    "solid": SeedlingIconSolidVellum,
  },
};

export const SeedlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
