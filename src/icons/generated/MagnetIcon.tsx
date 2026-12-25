import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnetIconLight as MagnetIconLightClassic, MagnetIconRegular as MagnetIconRegularClassic, MagnetIconSolid as MagnetIconSolidClassic, MagnetIconThin as MagnetIconThinClassic } from "../static/classic/m.js";
import { MagnetIconDefault as MagnetIconDefaultDuotone, MagnetIconLight as MagnetIconLightDuotone, MagnetIconRegular as MagnetIconRegularDuotone, MagnetIconThin as MagnetIconThinDuotone } from "../static/duotone/m.js";
import { MagnetIconLight as MagnetIconLightSharp, MagnetIconRegular as MagnetIconRegularSharp, MagnetIconSolid as MagnetIconSolidSharp, MagnetIconThin as MagnetIconThinSharp } from "../static/sharp/m.js";
import { MagnetIconLight as MagnetIconLightSharpDuotone, MagnetIconRegular as MagnetIconRegularSharpDuotone, MagnetIconSolid as MagnetIconSolidSharpDuotone, MagnetIconThin as MagnetIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnetIconLightClassic,
    "regular": MagnetIconRegularClassic,
    "solid": MagnetIconSolidClassic,
    "thin": MagnetIconThinClassic,
  },
  "duotone": {
    "default": MagnetIconDefaultDuotone,
    "light": MagnetIconLightDuotone,
    "regular": MagnetIconRegularDuotone,
    "thin": MagnetIconThinDuotone,
  },
  "sharp": {
    "light": MagnetIconLightSharp,
    "regular": MagnetIconRegularSharp,
    "solid": MagnetIconSolidSharp,
    "thin": MagnetIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnetIconLightSharpDuotone,
    "regular": MagnetIconRegularSharpDuotone,
    "solid": MagnetIconSolidSharpDuotone,
    "thin": MagnetIconThinSharpDuotone,
  },
};

export const MagnetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
