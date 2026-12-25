import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrainIconLight as BrainIconLightClassic, BrainIconRegular as BrainIconRegularClassic, BrainIconSolid as BrainIconSolidClassic, BrainIconThin as BrainIconThinClassic } from "../static/classic/b.js";
import { BrainIconDefault as BrainIconDefaultDuotone, BrainIconLight as BrainIconLightDuotone, BrainIconRegular as BrainIconRegularDuotone, BrainIconThin as BrainIconThinDuotone } from "../static/duotone/b.js";
import { BrainIconLight as BrainIconLightSharp, BrainIconRegular as BrainIconRegularSharp, BrainIconSolid as BrainIconSolidSharp, BrainIconThin as BrainIconThinSharp } from "../static/sharp/b.js";
import { BrainIconLight as BrainIconLightSharpDuotone, BrainIconRegular as BrainIconRegularSharpDuotone, BrainIconSolid as BrainIconSolidSharpDuotone, BrainIconThin as BrainIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrainIconLightClassic,
    "regular": BrainIconRegularClassic,
    "solid": BrainIconSolidClassic,
    "thin": BrainIconThinClassic,
  },
  "duotone": {
    "default": BrainIconDefaultDuotone,
    "light": BrainIconLightDuotone,
    "regular": BrainIconRegularDuotone,
    "thin": BrainIconThinDuotone,
  },
  "sharp": {
    "light": BrainIconLightSharp,
    "regular": BrainIconRegularSharp,
    "solid": BrainIconSolidSharp,
    "thin": BrainIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrainIconLightSharpDuotone,
    "regular": BrainIconRegularSharpDuotone,
    "solid": BrainIconSolidSharpDuotone,
    "thin": BrainIconThinSharpDuotone,
  },
};

export const BrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
