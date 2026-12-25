import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PumpImpellerIconLight as PumpImpellerIconLightClassic, PumpImpellerIconRegular as PumpImpellerIconRegularClassic, PumpImpellerIconSolid as PumpImpellerIconSolidClassic, PumpImpellerIconThin as PumpImpellerIconThinClassic } from "../static/classic/p.js";
import { PumpImpellerIconDefault as PumpImpellerIconDefaultDuotone, PumpImpellerIconLight as PumpImpellerIconLightDuotone, PumpImpellerIconRegular as PumpImpellerIconRegularDuotone, PumpImpellerIconThin as PumpImpellerIconThinDuotone } from "../static/duotone/p.js";
import { PumpImpellerIconLight as PumpImpellerIconLightSharp, PumpImpellerIconRegular as PumpImpellerIconRegularSharp, PumpImpellerIconSolid as PumpImpellerIconSolidSharp, PumpImpellerIconThin as PumpImpellerIconThinSharp } from "../static/sharp/p.js";
import { PumpImpellerIconLight as PumpImpellerIconLightSharpDuotone, PumpImpellerIconRegular as PumpImpellerIconRegularSharpDuotone, PumpImpellerIconSolid as PumpImpellerIconSolidSharpDuotone, PumpImpellerIconThin as PumpImpellerIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PumpImpellerIconLightClassic,
    "regular": PumpImpellerIconRegularClassic,
    "solid": PumpImpellerIconSolidClassic,
    "thin": PumpImpellerIconThinClassic,
  },
  "duotone": {
    "default": PumpImpellerIconDefaultDuotone,
    "light": PumpImpellerIconLightDuotone,
    "regular": PumpImpellerIconRegularDuotone,
    "thin": PumpImpellerIconThinDuotone,
  },
  "sharp": {
    "light": PumpImpellerIconLightSharp,
    "regular": PumpImpellerIconRegularSharp,
    "solid": PumpImpellerIconSolidSharp,
    "thin": PumpImpellerIconThinSharp,
  },
  "sharp-duotone": {
    "light": PumpImpellerIconLightSharpDuotone,
    "regular": PumpImpellerIconRegularSharpDuotone,
    "solid": PumpImpellerIconSolidSharpDuotone,
    "thin": PumpImpellerIconThinSharpDuotone,
  },
};

export const PumpImpellerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
