import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PantiesIconLight as PantiesIconLightClassic, PantiesIconRegular as PantiesIconRegularClassic, PantiesIconSolid as PantiesIconSolidClassic, PantiesIconThin as PantiesIconThinClassic } from "../static/classic/p.js";
import { PantiesIconLight as PantiesIconLightDuotone, PantiesIconRegular as PantiesIconRegularDuotone, PantiesIconThin as PantiesIconThinDuotone } from "../static/duotone/p.js";
import { PantiesIconLight as PantiesIconLightSharp, PantiesIconRegular as PantiesIconRegularSharp, PantiesIconSolid as PantiesIconSolidSharp, PantiesIconThin as PantiesIconThinSharp } from "../static/sharp/p.js";
import { PantiesIconLight as PantiesIconLightSharpDuotone, PantiesIconRegular as PantiesIconRegularSharpDuotone, PantiesIconThin as PantiesIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PantiesIconLightClassic,
    "regular": PantiesIconRegularClassic,
    "solid": PantiesIconSolidClassic,
    "thin": PantiesIconThinClassic,
  },
  "duotone": {
    "light": PantiesIconLightDuotone,
    "regular": PantiesIconRegularDuotone,
    "thin": PantiesIconThinDuotone,
  },
  "sharp": {
    "light": PantiesIconLightSharp,
    "regular": PantiesIconRegularSharp,
    "solid": PantiesIconSolidSharp,
    "thin": PantiesIconThinSharp,
  },
  "sharp-duotone": {
    "light": PantiesIconLightSharpDuotone,
    "regular": PantiesIconRegularSharpDuotone,
    "thin": PantiesIconThinSharpDuotone,
  },
};

export const PantiesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
