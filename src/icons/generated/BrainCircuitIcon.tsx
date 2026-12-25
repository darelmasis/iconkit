import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrainCircuitIconLight as BrainCircuitIconLightClassic, BrainCircuitIconRegular as BrainCircuitIconRegularClassic, BrainCircuitIconSolid as BrainCircuitIconSolidClassic, BrainCircuitIconThin as BrainCircuitIconThinClassic } from "../static/classic/b.js";
import { BrainCircuitIconDefault as BrainCircuitIconDefaultDuotone, BrainCircuitIconLight as BrainCircuitIconLightDuotone, BrainCircuitIconRegular as BrainCircuitIconRegularDuotone, BrainCircuitIconThin as BrainCircuitIconThinDuotone } from "../static/duotone/b.js";
import { BrainCircuitIconLight as BrainCircuitIconLightSharp, BrainCircuitIconRegular as BrainCircuitIconRegularSharp, BrainCircuitIconSolid as BrainCircuitIconSolidSharp, BrainCircuitIconThin as BrainCircuitIconThinSharp } from "../static/sharp/b.js";
import { BrainCircuitIconLight as BrainCircuitIconLightSharpDuotone, BrainCircuitIconRegular as BrainCircuitIconRegularSharpDuotone, BrainCircuitIconSolid as BrainCircuitIconSolidSharpDuotone, BrainCircuitIconThin as BrainCircuitIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrainCircuitIconLightClassic,
    "regular": BrainCircuitIconRegularClassic,
    "solid": BrainCircuitIconSolidClassic,
    "thin": BrainCircuitIconThinClassic,
  },
  "duotone": {
    "default": BrainCircuitIconDefaultDuotone,
    "light": BrainCircuitIconLightDuotone,
    "regular": BrainCircuitIconRegularDuotone,
    "thin": BrainCircuitIconThinDuotone,
  },
  "sharp": {
    "light": BrainCircuitIconLightSharp,
    "regular": BrainCircuitIconRegularSharp,
    "solid": BrainCircuitIconSolidSharp,
    "thin": BrainCircuitIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrainCircuitIconLightSharpDuotone,
    "regular": BrainCircuitIconRegularSharpDuotone,
    "solid": BrainCircuitIconSolidSharpDuotone,
    "thin": BrainCircuitIconThinSharpDuotone,
  },
};

export const BrainCircuitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
