import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PadelIconLight as PadelIconLightClassic, PadelIconRegular as PadelIconRegularClassic, PadelIconSolid as PadelIconSolidClassic, PadelIconThin as PadelIconThinClassic } from "../static/classic/p.js";
import { PadelIconDefault as PadelIconDefaultDuotone, PadelIconLight as PadelIconLightDuotone, PadelIconRegular as PadelIconRegularDuotone, PadelIconThin as PadelIconThinDuotone } from "../static/duotone/p.js";
import { PadelIconLight as PadelIconLightSharp, PadelIconRegular as PadelIconRegularSharp, PadelIconSolid as PadelIconSolidSharp, PadelIconThin as PadelIconThinSharp } from "../static/sharp/p.js";
import { PadelIconLight as PadelIconLightSharpDuotone, PadelIconRegular as PadelIconRegularSharpDuotone, PadelIconSolid as PadelIconSolidSharpDuotone, PadelIconThin as PadelIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PadelIconLightClassic,
    "regular": PadelIconRegularClassic,
    "solid": PadelIconSolidClassic,
    "thin": PadelIconThinClassic,
  },
  "duotone": {
    "default": PadelIconDefaultDuotone,
    "light": PadelIconLightDuotone,
    "regular": PadelIconRegularDuotone,
    "thin": PadelIconThinDuotone,
  },
  "sharp": {
    "light": PadelIconLightSharp,
    "regular": PadelIconRegularSharp,
    "solid": PadelIconSolidSharp,
    "thin": PadelIconThinSharp,
  },
  "sharp-duotone": {
    "light": PadelIconLightSharpDuotone,
    "regular": PadelIconRegularSharpDuotone,
    "solid": PadelIconSolidSharpDuotone,
    "thin": PadelIconThinSharpDuotone,
  },
};

export const PadelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
