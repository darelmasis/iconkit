import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PesoSignIconLight as PesoSignIconLightClassic, PesoSignIconRegular as PesoSignIconRegularClassic, PesoSignIconSolid as PesoSignIconSolidClassic, PesoSignIconThin as PesoSignIconThinClassic } from "../static/classic/p.js";
import { PesoSignIconDefault as PesoSignIconDefaultDuotone, PesoSignIconLight as PesoSignIconLightDuotone, PesoSignIconRegular as PesoSignIconRegularDuotone, PesoSignIconThin as PesoSignIconThinDuotone } from "../static/duotone/p.js";
import { PesoSignIconLight as PesoSignIconLightSharp, PesoSignIconRegular as PesoSignIconRegularSharp, PesoSignIconSolid as PesoSignIconSolidSharp, PesoSignIconThin as PesoSignIconThinSharp } from "../static/sharp/p.js";
import { PesoSignIconLight as PesoSignIconLightSharpDuotone, PesoSignIconRegular as PesoSignIconRegularSharpDuotone, PesoSignIconSolid as PesoSignIconSolidSharpDuotone, PesoSignIconThin as PesoSignIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PesoSignIconLightClassic,
    "regular": PesoSignIconRegularClassic,
    "solid": PesoSignIconSolidClassic,
    "thin": PesoSignIconThinClassic,
  },
  "duotone": {
    "default": PesoSignIconDefaultDuotone,
    "light": PesoSignIconLightDuotone,
    "regular": PesoSignIconRegularDuotone,
    "thin": PesoSignIconThinDuotone,
  },
  "sharp": {
    "light": PesoSignIconLightSharp,
    "regular": PesoSignIconRegularSharp,
    "solid": PesoSignIconSolidSharp,
    "thin": PesoSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": PesoSignIconLightSharpDuotone,
    "regular": PesoSignIconRegularSharpDuotone,
    "solid": PesoSignIconSolidSharpDuotone,
    "thin": PesoSignIconThinSharpDuotone,
  },
};

export const PesoSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
