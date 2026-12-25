import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassDollarIconLight as MagnifyingGlassDollarIconLightClassic, MagnifyingGlassDollarIconRegular as MagnifyingGlassDollarIconRegularClassic, MagnifyingGlassDollarIconSolid as MagnifyingGlassDollarIconSolidClassic, MagnifyingGlassDollarIconThin as MagnifyingGlassDollarIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassDollarIconDefault as MagnifyingGlassDollarIconDefaultDuotone, MagnifyingGlassDollarIconLight as MagnifyingGlassDollarIconLightDuotone, MagnifyingGlassDollarIconRegular as MagnifyingGlassDollarIconRegularDuotone, MagnifyingGlassDollarIconThin as MagnifyingGlassDollarIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassDollarIconLight as MagnifyingGlassDollarIconLightSharp, MagnifyingGlassDollarIconRegular as MagnifyingGlassDollarIconRegularSharp, MagnifyingGlassDollarIconSolid as MagnifyingGlassDollarIconSolidSharp, MagnifyingGlassDollarIconThin as MagnifyingGlassDollarIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassDollarIconLight as MagnifyingGlassDollarIconLightSharpDuotone, MagnifyingGlassDollarIconRegular as MagnifyingGlassDollarIconRegularSharpDuotone, MagnifyingGlassDollarIconSolid as MagnifyingGlassDollarIconSolidSharpDuotone, MagnifyingGlassDollarIconThin as MagnifyingGlassDollarIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassDollarIconLightClassic,
    "regular": MagnifyingGlassDollarIconRegularClassic,
    "solid": MagnifyingGlassDollarIconSolidClassic,
    "thin": MagnifyingGlassDollarIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassDollarIconDefaultDuotone,
    "light": MagnifyingGlassDollarIconLightDuotone,
    "regular": MagnifyingGlassDollarIconRegularDuotone,
    "thin": MagnifyingGlassDollarIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassDollarIconLightSharp,
    "regular": MagnifyingGlassDollarIconRegularSharp,
    "solid": MagnifyingGlassDollarIconSolidSharp,
    "thin": MagnifyingGlassDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassDollarIconLightSharpDuotone,
    "regular": MagnifyingGlassDollarIconRegularSharpDuotone,
    "solid": MagnifyingGlassDollarIconSolidSharpDuotone,
    "thin": MagnifyingGlassDollarIconThinSharpDuotone,
  },
};

export const MagnifyingGlassDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
