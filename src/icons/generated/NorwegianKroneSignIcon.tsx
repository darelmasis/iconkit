import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NorwegianKroneSignIconLight as NorwegianKroneSignIconLightClassic, NorwegianKroneSignIconRegular as NorwegianKroneSignIconRegularClassic, NorwegianKroneSignIconSolid as NorwegianKroneSignIconSolidClassic, NorwegianKroneSignIconThin as NorwegianKroneSignIconThinClassic } from "../static/classic/n.js";
import { NorwegianKroneSignIconDefault as NorwegianKroneSignIconDefaultDuotone, NorwegianKroneSignIconLight as NorwegianKroneSignIconLightDuotone, NorwegianKroneSignIconRegular as NorwegianKroneSignIconRegularDuotone, NorwegianKroneSignIconThin as NorwegianKroneSignIconThinDuotone } from "../static/duotone/n.js";
import { NorwegianKroneSignIconLight as NorwegianKroneSignIconLightSharp, NorwegianKroneSignIconRegular as NorwegianKroneSignIconRegularSharp, NorwegianKroneSignIconSolid as NorwegianKroneSignIconSolidSharp, NorwegianKroneSignIconThin as NorwegianKroneSignIconThinSharp } from "../static/sharp/n.js";
import { NorwegianKroneSignIconLight as NorwegianKroneSignIconLightSharpDuotone, NorwegianKroneSignIconRegular as NorwegianKroneSignIconRegularSharpDuotone, NorwegianKroneSignIconSolid as NorwegianKroneSignIconSolidSharpDuotone, NorwegianKroneSignIconThin as NorwegianKroneSignIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NorwegianKroneSignIconLightClassic,
    "regular": NorwegianKroneSignIconRegularClassic,
    "solid": NorwegianKroneSignIconSolidClassic,
    "thin": NorwegianKroneSignIconThinClassic,
  },
  "duotone": {
    "default": NorwegianKroneSignIconDefaultDuotone,
    "light": NorwegianKroneSignIconLightDuotone,
    "regular": NorwegianKroneSignIconRegularDuotone,
    "thin": NorwegianKroneSignIconThinDuotone,
  },
  "sharp": {
    "light": NorwegianKroneSignIconLightSharp,
    "regular": NorwegianKroneSignIconRegularSharp,
    "solid": NorwegianKroneSignIconSolidSharp,
    "thin": NorwegianKroneSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": NorwegianKroneSignIconLightSharpDuotone,
    "regular": NorwegianKroneSignIconRegularSharpDuotone,
    "solid": NorwegianKroneSignIconSolidSharpDuotone,
    "thin": NorwegianKroneSignIconThinSharpDuotone,
  },
};

export const NorwegianKroneSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
