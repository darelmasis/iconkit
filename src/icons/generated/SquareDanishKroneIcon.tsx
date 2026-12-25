import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDanishKroneIconLight as SquareDanishKroneIconLightClassic, SquareDanishKroneIconRegular as SquareDanishKroneIconRegularClassic, SquareDanishKroneIconSolid as SquareDanishKroneIconSolidClassic, SquareDanishKroneIconThin as SquareDanishKroneIconThinClassic } from "../static/classic/s.js";
import { SquareDanishKroneIconDefault as SquareDanishKroneIconDefaultDuotone, SquareDanishKroneIconLight as SquareDanishKroneIconLightDuotone, SquareDanishKroneIconRegular as SquareDanishKroneIconRegularDuotone, SquareDanishKroneIconThin as SquareDanishKroneIconThinDuotone } from "../static/duotone/s.js";
import { SquareDanishKroneIconLight as SquareDanishKroneIconLightSharp, SquareDanishKroneIconRegular as SquareDanishKroneIconRegularSharp, SquareDanishKroneIconSolid as SquareDanishKroneIconSolidSharp, SquareDanishKroneIconThin as SquareDanishKroneIconThinSharp } from "../static/sharp/s.js";
import { SquareDanishKroneIconLight as SquareDanishKroneIconLightSharpDuotone, SquareDanishKroneIconRegular as SquareDanishKroneIconRegularSharpDuotone, SquareDanishKroneIconSolid as SquareDanishKroneIconSolidSharpDuotone, SquareDanishKroneIconThin as SquareDanishKroneIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDanishKroneIconLightClassic,
    "regular": SquareDanishKroneIconRegularClassic,
    "solid": SquareDanishKroneIconSolidClassic,
    "thin": SquareDanishKroneIconThinClassic,
  },
  "duotone": {
    "default": SquareDanishKroneIconDefaultDuotone,
    "light": SquareDanishKroneIconLightDuotone,
    "regular": SquareDanishKroneIconRegularDuotone,
    "thin": SquareDanishKroneIconThinDuotone,
  },
  "sharp": {
    "light": SquareDanishKroneIconLightSharp,
    "regular": SquareDanishKroneIconRegularSharp,
    "solid": SquareDanishKroneIconSolidSharp,
    "thin": SquareDanishKroneIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDanishKroneIconLightSharpDuotone,
    "regular": SquareDanishKroneIconRegularSharpDuotone,
    "solid": SquareDanishKroneIconSolidSharpDuotone,
    "thin": SquareDanishKroneIconThinSharpDuotone,
  },
};

export const SquareDanishKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
