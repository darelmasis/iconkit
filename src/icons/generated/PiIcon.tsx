import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PiIconLight as PiIconLightClassic, PiIconRegular as PiIconRegularClassic, PiIconSolid as PiIconSolidClassic, PiIconThin as PiIconThinClassic } from "../static/classic/p.js";
import { PiIconLight as PiIconLightDuotone, PiIconRegular as PiIconRegularDuotone, PiIconThin as PiIconThinDuotone } from "../static/duotone/p.js";
import { PiIconLight as PiIconLightSharp, PiIconRegular as PiIconRegularSharp, PiIconSolid as PiIconSolidSharp, PiIconThin as PiIconThinSharp } from "../static/sharp/p.js";
import { PiIconLight as PiIconLightSharpDuotone, PiIconRegular as PiIconRegularSharpDuotone, PiIconThin as PiIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PiIconLightClassic,
    "regular": PiIconRegularClassic,
    "solid": PiIconSolidClassic,
    "thin": PiIconThinClassic,
  },
  "duotone": {
    "light": PiIconLightDuotone,
    "regular": PiIconRegularDuotone,
    "thin": PiIconThinDuotone,
  },
  "sharp": {
    "light": PiIconLightSharp,
    "regular": PiIconRegularSharp,
    "solid": PiIconSolidSharp,
    "thin": PiIconThinSharp,
  },
  "sharp-duotone": {
    "light": PiIconLightSharpDuotone,
    "regular": PiIconRegularSharpDuotone,
    "thin": PiIconThinSharpDuotone,
  },
};

export const PiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
