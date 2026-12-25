import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DanishKroneSignIconLight as DanishKroneSignIconLightClassic, DanishKroneSignIconRegular as DanishKroneSignIconRegularClassic, DanishKroneSignIconSolid as DanishKroneSignIconSolidClassic, DanishKroneSignIconThin as DanishKroneSignIconThinClassic } from "../static/classic/d.js";
import { DanishKroneSignIconDefault as DanishKroneSignIconDefaultDuotone, DanishKroneSignIconLight as DanishKroneSignIconLightDuotone, DanishKroneSignIconRegular as DanishKroneSignIconRegularDuotone, DanishKroneSignIconThin as DanishKroneSignIconThinDuotone } from "../static/duotone/d.js";
import { DanishKroneSignIconLight as DanishKroneSignIconLightSharp, DanishKroneSignIconRegular as DanishKroneSignIconRegularSharp, DanishKroneSignIconSolid as DanishKroneSignIconSolidSharp, DanishKroneSignIconThin as DanishKroneSignIconThinSharp } from "../static/sharp/d.js";
import { DanishKroneSignIconLight as DanishKroneSignIconLightSharpDuotone, DanishKroneSignIconRegular as DanishKroneSignIconRegularSharpDuotone, DanishKroneSignIconSolid as DanishKroneSignIconSolidSharpDuotone, DanishKroneSignIconThin as DanishKroneSignIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DanishKroneSignIconLightClassic,
    "regular": DanishKroneSignIconRegularClassic,
    "solid": DanishKroneSignIconSolidClassic,
    "thin": DanishKroneSignIconThinClassic,
  },
  "duotone": {
    "default": DanishKroneSignIconDefaultDuotone,
    "light": DanishKroneSignIconLightDuotone,
    "regular": DanishKroneSignIconRegularDuotone,
    "thin": DanishKroneSignIconThinDuotone,
  },
  "sharp": {
    "light": DanishKroneSignIconLightSharp,
    "regular": DanishKroneSignIconRegularSharp,
    "solid": DanishKroneSignIconSolidSharp,
    "thin": DanishKroneSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": DanishKroneSignIconLightSharpDuotone,
    "regular": DanishKroneSignIconRegularSharpDuotone,
    "solid": DanishKroneSignIconSolidSharpDuotone,
    "thin": DanishKroneSignIconThinSharpDuotone,
  },
};

export const DanishKroneSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
