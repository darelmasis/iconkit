import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SheetPlasticIconLight as SheetPlasticIconLightClassic, SheetPlasticIconRegular as SheetPlasticIconRegularClassic, SheetPlasticIconSolid as SheetPlasticIconSolidClassic, SheetPlasticIconThin as SheetPlasticIconThinClassic } from "../static/classic/s.js";
import { SheetPlasticIconDefault as SheetPlasticIconDefaultDuotone, SheetPlasticIconLight as SheetPlasticIconLightDuotone, SheetPlasticIconRegular as SheetPlasticIconRegularDuotone, SheetPlasticIconThin as SheetPlasticIconThinDuotone } from "../static/duotone/s.js";
import { SheetPlasticIconLight as SheetPlasticIconLightSharp, SheetPlasticIconRegular as SheetPlasticIconRegularSharp, SheetPlasticIconSolid as SheetPlasticIconSolidSharp, SheetPlasticIconThin as SheetPlasticIconThinSharp } from "../static/sharp/s.js";
import { SheetPlasticIconLight as SheetPlasticIconLightSharpDuotone, SheetPlasticIconRegular as SheetPlasticIconRegularSharpDuotone, SheetPlasticIconSolid as SheetPlasticIconSolidSharpDuotone, SheetPlasticIconThin as SheetPlasticIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SheetPlasticIconLightClassic,
    "regular": SheetPlasticIconRegularClassic,
    "solid": SheetPlasticIconSolidClassic,
    "thin": SheetPlasticIconThinClassic,
  },
  "duotone": {
    "default": SheetPlasticIconDefaultDuotone,
    "light": SheetPlasticIconLightDuotone,
    "regular": SheetPlasticIconRegularDuotone,
    "thin": SheetPlasticIconThinDuotone,
  },
  "sharp": {
    "light": SheetPlasticIconLightSharp,
    "regular": SheetPlasticIconRegularSharp,
    "solid": SheetPlasticIconSolidSharp,
    "thin": SheetPlasticIconThinSharp,
  },
  "sharp-duotone": {
    "light": SheetPlasticIconLightSharpDuotone,
    "regular": SheetPlasticIconRegularSharpDuotone,
    "solid": SheetPlasticIconSolidSharpDuotone,
    "thin": SheetPlasticIconThinSharpDuotone,
  },
};

export const SheetPlasticIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
