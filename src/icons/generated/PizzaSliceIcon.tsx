import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PizzaSliceIconLight as PizzaSliceIconLightClassic, PizzaSliceIconRegular as PizzaSliceIconRegularClassic, PizzaSliceIconSolid as PizzaSliceIconSolidClassic, PizzaSliceIconThin as PizzaSliceIconThinClassic } from "../static/classic/p.js";
import { PizzaSliceIconDefault as PizzaSliceIconDefaultDuotone, PizzaSliceIconLight as PizzaSliceIconLightDuotone, PizzaSliceIconRegular as PizzaSliceIconRegularDuotone, PizzaSliceIconThin as PizzaSliceIconThinDuotone } from "../static/duotone/p.js";
import { PizzaSliceIconLight as PizzaSliceIconLightSharp, PizzaSliceIconRegular as PizzaSliceIconRegularSharp, PizzaSliceIconSolid as PizzaSliceIconSolidSharp, PizzaSliceIconThin as PizzaSliceIconThinSharp } from "../static/sharp/p.js";
import { PizzaSliceIconLight as PizzaSliceIconLightSharpDuotone, PizzaSliceIconRegular as PizzaSliceIconRegularSharpDuotone, PizzaSliceIconSolid as PizzaSliceIconSolidSharpDuotone, PizzaSliceIconThin as PizzaSliceIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PizzaSliceIconSolid as PizzaSliceIconSolidVellum } from "../static/vellum/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PizzaSliceIconLightClassic,
    "regular": PizzaSliceIconRegularClassic,
    "solid": PizzaSliceIconSolidClassic,
    "thin": PizzaSliceIconThinClassic,
  },
  "duotone": {
    "default": PizzaSliceIconDefaultDuotone,
    "light": PizzaSliceIconLightDuotone,
    "regular": PizzaSliceIconRegularDuotone,
    "thin": PizzaSliceIconThinDuotone,
  },
  "sharp": {
    "light": PizzaSliceIconLightSharp,
    "regular": PizzaSliceIconRegularSharp,
    "solid": PizzaSliceIconSolidSharp,
    "thin": PizzaSliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": PizzaSliceIconLightSharpDuotone,
    "regular": PizzaSliceIconRegularSharpDuotone,
    "solid": PizzaSliceIconSolidSharpDuotone,
    "thin": PizzaSliceIconThinSharpDuotone,
  },
  "vellum": {
    "solid": PizzaSliceIconSolidVellum,
  },
};

export const PizzaSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
