import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FootballHelmetIconLight as FootballHelmetIconLightClassic, FootballHelmetIconRegular as FootballHelmetIconRegularClassic, FootballHelmetIconSolid as FootballHelmetIconSolidClassic, FootballHelmetIconThin as FootballHelmetIconThinClassic } from "../static/classic/f.js";
import { FootballHelmetIconDefault as FootballHelmetIconDefaultDuotone, FootballHelmetIconLight as FootballHelmetIconLightDuotone, FootballHelmetIconRegular as FootballHelmetIconRegularDuotone, FootballHelmetIconThin as FootballHelmetIconThinDuotone } from "../static/duotone/f.js";
import { FootballHelmetIconLight as FootballHelmetIconLightSharp, FootballHelmetIconRegular as FootballHelmetIconRegularSharp, FootballHelmetIconSolid as FootballHelmetIconSolidSharp, FootballHelmetIconThin as FootballHelmetIconThinSharp } from "../static/sharp/f.js";
import { FootballHelmetIconLight as FootballHelmetIconLightSharpDuotone, FootballHelmetIconRegular as FootballHelmetIconRegularSharpDuotone, FootballHelmetIconSolid as FootballHelmetIconSolidSharpDuotone, FootballHelmetIconThin as FootballHelmetIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FootballHelmetIconLightClassic,
    "regular": FootballHelmetIconRegularClassic,
    "solid": FootballHelmetIconSolidClassic,
    "thin": FootballHelmetIconThinClassic,
  },
  "duotone": {
    "default": FootballHelmetIconDefaultDuotone,
    "light": FootballHelmetIconLightDuotone,
    "regular": FootballHelmetIconRegularDuotone,
    "thin": FootballHelmetIconThinDuotone,
  },
  "sharp": {
    "light": FootballHelmetIconLightSharp,
    "regular": FootballHelmetIconRegularSharp,
    "solid": FootballHelmetIconSolidSharp,
    "thin": FootballHelmetIconThinSharp,
  },
  "sharp-duotone": {
    "light": FootballHelmetIconLightSharpDuotone,
    "regular": FootballHelmetIconRegularSharpDuotone,
    "solid": FootballHelmetIconSolidSharpDuotone,
    "thin": FootballHelmetIconThinSharpDuotone,
  },
};

export const FootballHelmetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
