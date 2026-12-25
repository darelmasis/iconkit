import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChimneyIconLight as ChimneyIconLightClassic, ChimneyIconRegular as ChimneyIconRegularClassic, ChimneyIconSolid as ChimneyIconSolidClassic, ChimneyIconThin as ChimneyIconThinClassic } from "../static/classic/c.js";
import { ChimneyIconDefault as ChimneyIconDefaultDuotone, ChimneyIconLight as ChimneyIconLightDuotone, ChimneyIconRegular as ChimneyIconRegularDuotone, ChimneyIconThin as ChimneyIconThinDuotone } from "../static/duotone/c.js";
import { ChimneyIconLight as ChimneyIconLightSharp, ChimneyIconRegular as ChimneyIconRegularSharp, ChimneyIconSolid as ChimneyIconSolidSharp, ChimneyIconThin as ChimneyIconThinSharp } from "../static/sharp/c.js";
import { ChimneyIconLight as ChimneyIconLightSharpDuotone, ChimneyIconRegular as ChimneyIconRegularSharpDuotone, ChimneyIconSolid as ChimneyIconSolidSharpDuotone, ChimneyIconThin as ChimneyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChimneyIconLightClassic,
    "regular": ChimneyIconRegularClassic,
    "solid": ChimneyIconSolidClassic,
    "thin": ChimneyIconThinClassic,
  },
  "duotone": {
    "default": ChimneyIconDefaultDuotone,
    "light": ChimneyIconLightDuotone,
    "regular": ChimneyIconRegularDuotone,
    "thin": ChimneyIconThinDuotone,
  },
  "sharp": {
    "light": ChimneyIconLightSharp,
    "regular": ChimneyIconRegularSharp,
    "solid": ChimneyIconSolidSharp,
    "thin": ChimneyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChimneyIconLightSharpDuotone,
    "regular": ChimneyIconRegularSharpDuotone,
    "solid": ChimneyIconSolidSharpDuotone,
    "thin": ChimneyIconThinSharpDuotone,
  },
};

export const ChimneyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
