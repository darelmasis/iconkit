import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BatIconLight as BatIconLightClassic, BatIconRegular as BatIconRegularClassic, BatIconSolid as BatIconSolidClassic, BatIconThin as BatIconThinClassic } from "../static/classic/b.js";
import { BatIconDefault as BatIconDefaultDuotone, BatIconLight as BatIconLightDuotone, BatIconRegular as BatIconRegularDuotone, BatIconThin as BatIconThinDuotone } from "../static/duotone/b.js";
import { BatIconLight as BatIconLightSharp, BatIconRegular as BatIconRegularSharp, BatIconSolid as BatIconSolidSharp, BatIconThin as BatIconThinSharp } from "../static/sharp/b.js";
import { BatIconLight as BatIconLightSharpDuotone, BatIconRegular as BatIconRegularSharpDuotone, BatIconSolid as BatIconSolidSharpDuotone, BatIconThin as BatIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BatIconLightClassic,
    "regular": BatIconRegularClassic,
    "solid": BatIconSolidClassic,
    "thin": BatIconThinClassic,
  },
  "duotone": {
    "default": BatIconDefaultDuotone,
    "light": BatIconLightDuotone,
    "regular": BatIconRegularDuotone,
    "thin": BatIconThinDuotone,
  },
  "sharp": {
    "light": BatIconLightSharp,
    "regular": BatIconRegularSharp,
    "solid": BatIconSolidSharp,
    "thin": BatIconThinSharp,
  },
  "sharp-duotone": {
    "light": BatIconLightSharpDuotone,
    "regular": BatIconRegularSharpDuotone,
    "solid": BatIconSolidSharpDuotone,
    "thin": BatIconThinSharpDuotone,
  },
};

export const BatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
