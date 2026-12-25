import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlaskGearIconLight as FlaskGearIconLightClassic, FlaskGearIconRegular as FlaskGearIconRegularClassic, FlaskGearIconSolid as FlaskGearIconSolidClassic, FlaskGearIconThin as FlaskGearIconThinClassic } from "../static/classic/f.js";
import { FlaskGearIconDefault as FlaskGearIconDefaultDuotone, FlaskGearIconLight as FlaskGearIconLightDuotone, FlaskGearIconRegular as FlaskGearIconRegularDuotone, FlaskGearIconThin as FlaskGearIconThinDuotone } from "../static/duotone/f.js";
import { FlaskGearIconLight as FlaskGearIconLightSharp, FlaskGearIconRegular as FlaskGearIconRegularSharp, FlaskGearIconSolid as FlaskGearIconSolidSharp, FlaskGearIconThin as FlaskGearIconThinSharp } from "../static/sharp/f.js";
import { FlaskGearIconLight as FlaskGearIconLightSharpDuotone, FlaskGearIconRegular as FlaskGearIconRegularSharpDuotone, FlaskGearIconSolid as FlaskGearIconSolidSharpDuotone, FlaskGearIconThin as FlaskGearIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlaskGearIconLightClassic,
    "regular": FlaskGearIconRegularClassic,
    "solid": FlaskGearIconSolidClassic,
    "thin": FlaskGearIconThinClassic,
  },
  "duotone": {
    "default": FlaskGearIconDefaultDuotone,
    "light": FlaskGearIconLightDuotone,
    "regular": FlaskGearIconRegularDuotone,
    "thin": FlaskGearIconThinDuotone,
  },
  "sharp": {
    "light": FlaskGearIconLightSharp,
    "regular": FlaskGearIconRegularSharp,
    "solid": FlaskGearIconSolidSharp,
    "thin": FlaskGearIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlaskGearIconLightSharpDuotone,
    "regular": FlaskGearIconRegularSharpDuotone,
    "solid": FlaskGearIconSolidSharpDuotone,
    "thin": FlaskGearIconThinSharpDuotone,
  },
};

export const FlaskGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
