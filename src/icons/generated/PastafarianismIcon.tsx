import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PastafarianismIconLight as PastafarianismIconLightClassic, PastafarianismIconRegular as PastafarianismIconRegularClassic, PastafarianismIconSolid as PastafarianismIconSolidClassic, PastafarianismIconThin as PastafarianismIconThinClassic } from "../static/classic/p.js";
import { PastafarianismIconDefault as PastafarianismIconDefaultDuotone, PastafarianismIconLight as PastafarianismIconLightDuotone, PastafarianismIconRegular as PastafarianismIconRegularDuotone, PastafarianismIconThin as PastafarianismIconThinDuotone } from "../static/duotone/p.js";
import { PastafarianismIconLight as PastafarianismIconLightSharp, PastafarianismIconRegular as PastafarianismIconRegularSharp, PastafarianismIconSolid as PastafarianismIconSolidSharp, PastafarianismIconThin as PastafarianismIconThinSharp } from "../static/sharp/p.js";
import { PastafarianismIconLight as PastafarianismIconLightSharpDuotone, PastafarianismIconRegular as PastafarianismIconRegularSharpDuotone, PastafarianismIconSolid as PastafarianismIconSolidSharpDuotone, PastafarianismIconThin as PastafarianismIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PastafarianismIconLightClassic,
    "regular": PastafarianismIconRegularClassic,
    "solid": PastafarianismIconSolidClassic,
    "thin": PastafarianismIconThinClassic,
  },
  "duotone": {
    "default": PastafarianismIconDefaultDuotone,
    "light": PastafarianismIconLightDuotone,
    "regular": PastafarianismIconRegularDuotone,
    "thin": PastafarianismIconThinDuotone,
  },
  "sharp": {
    "light": PastafarianismIconLightSharp,
    "regular": PastafarianismIconRegularSharp,
    "solid": PastafarianismIconSolidSharp,
    "thin": PastafarianismIconThinSharp,
  },
  "sharp-duotone": {
    "light": PastafarianismIconLightSharpDuotone,
    "regular": PastafarianismIconRegularSharpDuotone,
    "solid": PastafarianismIconSolidSharpDuotone,
    "thin": PastafarianismIconThinSharpDuotone,
  },
};

export const PastafarianismIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
