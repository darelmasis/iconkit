import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleColonIconLight as CircleColonIconLightClassic, CircleColonIconRegular as CircleColonIconRegularClassic, CircleColonIconSolid as CircleColonIconSolidClassic, CircleColonIconThin as CircleColonIconThinClassic } from "../static/classic/c.js";
import { CircleColonIconDefault as CircleColonIconDefaultDuotone, CircleColonIconLight as CircleColonIconLightDuotone, CircleColonIconRegular as CircleColonIconRegularDuotone, CircleColonIconThin as CircleColonIconThinDuotone } from "../static/duotone/c.js";
import { CircleColonIconLight as CircleColonIconLightSharp, CircleColonIconRegular as CircleColonIconRegularSharp, CircleColonIconSolid as CircleColonIconSolidSharp, CircleColonIconThin as CircleColonIconThinSharp } from "../static/sharp/c.js";
import { CircleColonIconLight as CircleColonIconLightSharpDuotone, CircleColonIconRegular as CircleColonIconRegularSharpDuotone, CircleColonIconSolid as CircleColonIconSolidSharpDuotone, CircleColonIconThin as CircleColonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleColonIconLightClassic,
    "regular": CircleColonIconRegularClassic,
    "solid": CircleColonIconSolidClassic,
    "thin": CircleColonIconThinClassic,
  },
  "duotone": {
    "default": CircleColonIconDefaultDuotone,
    "light": CircleColonIconLightDuotone,
    "regular": CircleColonIconRegularDuotone,
    "thin": CircleColonIconThinDuotone,
  },
  "sharp": {
    "light": CircleColonIconLightSharp,
    "regular": CircleColonIconRegularSharp,
    "solid": CircleColonIconSolidSharp,
    "thin": CircleColonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleColonIconLightSharpDuotone,
    "regular": CircleColonIconRegularSharpDuotone,
    "solid": CircleColonIconSolidSharpDuotone,
    "thin": CircleColonIconThinSharpDuotone,
  },
};

export const CircleColonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
