import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChestDrawersIconLight as ChestDrawersIconLightClassic, ChestDrawersIconRegular as ChestDrawersIconRegularClassic, ChestDrawersIconSolid as ChestDrawersIconSolidClassic, ChestDrawersIconThin as ChestDrawersIconThinClassic } from "../static/classic/c.js";
import { ChestDrawersIconDefault as ChestDrawersIconDefaultDuotone, ChestDrawersIconLight as ChestDrawersIconLightDuotone, ChestDrawersIconRegular as ChestDrawersIconRegularDuotone, ChestDrawersIconThin as ChestDrawersIconThinDuotone } from "../static/duotone/c.js";
import { ChestDrawersIconLight as ChestDrawersIconLightSharp, ChestDrawersIconRegular as ChestDrawersIconRegularSharp, ChestDrawersIconSolid as ChestDrawersIconSolidSharp, ChestDrawersIconThin as ChestDrawersIconThinSharp } from "../static/sharp/c.js";
import { ChestDrawersIconLight as ChestDrawersIconLightSharpDuotone, ChestDrawersIconRegular as ChestDrawersIconRegularSharpDuotone, ChestDrawersIconSolid as ChestDrawersIconSolidSharpDuotone, ChestDrawersIconThin as ChestDrawersIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChestDrawersIconLightClassic,
    "regular": ChestDrawersIconRegularClassic,
    "solid": ChestDrawersIconSolidClassic,
    "thin": ChestDrawersIconThinClassic,
  },
  "duotone": {
    "default": ChestDrawersIconDefaultDuotone,
    "light": ChestDrawersIconLightDuotone,
    "regular": ChestDrawersIconRegularDuotone,
    "thin": ChestDrawersIconThinDuotone,
  },
  "sharp": {
    "light": ChestDrawersIconLightSharp,
    "regular": ChestDrawersIconRegularSharp,
    "solid": ChestDrawersIconSolidSharp,
    "thin": ChestDrawersIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChestDrawersIconLightSharpDuotone,
    "regular": ChestDrawersIconRegularSharpDuotone,
    "solid": ChestDrawersIconSolidSharpDuotone,
    "thin": ChestDrawersIconThinSharpDuotone,
  },
};

export const ChestDrawersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
