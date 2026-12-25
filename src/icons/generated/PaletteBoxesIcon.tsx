import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaletteBoxesIconLight as PaletteBoxesIconLightClassic, PaletteBoxesIconRegular as PaletteBoxesIconRegularClassic, PaletteBoxesIconSolid as PaletteBoxesIconSolidClassic, PaletteBoxesIconThin as PaletteBoxesIconThinClassic } from "../static/classic/p.js";
import { PaletteBoxesIconDefault as PaletteBoxesIconDefaultDuotone, PaletteBoxesIconLight as PaletteBoxesIconLightDuotone, PaletteBoxesIconRegular as PaletteBoxesIconRegularDuotone, PaletteBoxesIconThin as PaletteBoxesIconThinDuotone } from "../static/duotone/p.js";
import { PaletteBoxesIconLight as PaletteBoxesIconLightSharp, PaletteBoxesIconRegular as PaletteBoxesIconRegularSharp, PaletteBoxesIconSolid as PaletteBoxesIconSolidSharp, PaletteBoxesIconThin as PaletteBoxesIconThinSharp } from "../static/sharp/p.js";
import { PaletteBoxesIconLight as PaletteBoxesIconLightSharpDuotone, PaletteBoxesIconRegular as PaletteBoxesIconRegularSharpDuotone, PaletteBoxesIconSolid as PaletteBoxesIconSolidSharpDuotone, PaletteBoxesIconThin as PaletteBoxesIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaletteBoxesIconLightClassic,
    "regular": PaletteBoxesIconRegularClassic,
    "solid": PaletteBoxesIconSolidClassic,
    "thin": PaletteBoxesIconThinClassic,
  },
  "duotone": {
    "default": PaletteBoxesIconDefaultDuotone,
    "light": PaletteBoxesIconLightDuotone,
    "regular": PaletteBoxesIconRegularDuotone,
    "thin": PaletteBoxesIconThinDuotone,
  },
  "sharp": {
    "light": PaletteBoxesIconLightSharp,
    "regular": PaletteBoxesIconRegularSharp,
    "solid": PaletteBoxesIconSolidSharp,
    "thin": PaletteBoxesIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaletteBoxesIconLightSharpDuotone,
    "regular": PaletteBoxesIconRegularSharpDuotone,
    "solid": PaletteBoxesIconSolidSharpDuotone,
    "thin": PaletteBoxesIconThinSharpDuotone,
  },
};

export const PaletteBoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
