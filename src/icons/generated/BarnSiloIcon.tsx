import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarnSiloIconLight as BarnSiloIconLightClassic, BarnSiloIconRegular as BarnSiloIconRegularClassic, BarnSiloIconSolid as BarnSiloIconSolidClassic, BarnSiloIconThin as BarnSiloIconThinClassic } from "../static/classic/b.js";
import { BarnSiloIconDefault as BarnSiloIconDefaultDuotone, BarnSiloIconLight as BarnSiloIconLightDuotone, BarnSiloIconRegular as BarnSiloIconRegularDuotone, BarnSiloIconThin as BarnSiloIconThinDuotone } from "../static/duotone/b.js";
import { BarnSiloIconLight as BarnSiloIconLightSharp, BarnSiloIconRegular as BarnSiloIconRegularSharp, BarnSiloIconSolid as BarnSiloIconSolidSharp, BarnSiloIconThin as BarnSiloIconThinSharp } from "../static/sharp/b.js";
import { BarnSiloIconLight as BarnSiloIconLightSharpDuotone, BarnSiloIconRegular as BarnSiloIconRegularSharpDuotone, BarnSiloIconSolid as BarnSiloIconSolidSharpDuotone, BarnSiloIconThin as BarnSiloIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarnSiloIconLightClassic,
    "regular": BarnSiloIconRegularClassic,
    "solid": BarnSiloIconSolidClassic,
    "thin": BarnSiloIconThinClassic,
  },
  "duotone": {
    "default": BarnSiloIconDefaultDuotone,
    "light": BarnSiloIconLightDuotone,
    "regular": BarnSiloIconRegularDuotone,
    "thin": BarnSiloIconThinDuotone,
  },
  "sharp": {
    "light": BarnSiloIconLightSharp,
    "regular": BarnSiloIconRegularSharp,
    "solid": BarnSiloIconSolidSharp,
    "thin": BarnSiloIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarnSiloIconLightSharpDuotone,
    "regular": BarnSiloIconRegularSharpDuotone,
    "solid": BarnSiloIconSolidSharpDuotone,
    "thin": BarnSiloIconThinSharpDuotone,
  },
};

export const BarnSiloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
