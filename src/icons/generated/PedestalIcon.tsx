import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PedestalIconLight as PedestalIconLightClassic, PedestalIconRegular as PedestalIconRegularClassic, PedestalIconSolid as PedestalIconSolidClassic, PedestalIconThin as PedestalIconThinClassic } from "../static/classic/p.js";
import { PedestalIconDefault as PedestalIconDefaultDuotone, PedestalIconLight as PedestalIconLightDuotone, PedestalIconRegular as PedestalIconRegularDuotone, PedestalIconThin as PedestalIconThinDuotone } from "../static/duotone/p.js";
import { PedestalIconLight as PedestalIconLightSharp, PedestalIconRegular as PedestalIconRegularSharp, PedestalIconSolid as PedestalIconSolidSharp, PedestalIconThin as PedestalIconThinSharp } from "../static/sharp/p.js";
import { PedestalIconLight as PedestalIconLightSharpDuotone, PedestalIconRegular as PedestalIconRegularSharpDuotone, PedestalIconSolid as PedestalIconSolidSharpDuotone, PedestalIconThin as PedestalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PedestalIconLightClassic,
    "regular": PedestalIconRegularClassic,
    "solid": PedestalIconSolidClassic,
    "thin": PedestalIconThinClassic,
  },
  "duotone": {
    "default": PedestalIconDefaultDuotone,
    "light": PedestalIconLightDuotone,
    "regular": PedestalIconRegularDuotone,
    "thin": PedestalIconThinDuotone,
  },
  "sharp": {
    "light": PedestalIconLightSharp,
    "regular": PedestalIconRegularSharp,
    "solid": PedestalIconSolidSharp,
    "thin": PedestalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PedestalIconLightSharpDuotone,
    "regular": PedestalIconRegularSharpDuotone,
    "solid": PedestalIconSolidSharpDuotone,
    "thin": PedestalIconThinSharpDuotone,
  },
};

export const PedestalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
