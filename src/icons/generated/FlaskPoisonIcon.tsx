import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlaskPoisonIconLight as FlaskPoisonIconLightClassic, FlaskPoisonIconRegular as FlaskPoisonIconRegularClassic, FlaskPoisonIconSolid as FlaskPoisonIconSolidClassic, FlaskPoisonIconThin as FlaskPoisonIconThinClassic } from "../static/classic/f.js";
import { FlaskPoisonIconDefault as FlaskPoisonIconDefaultDuotone, FlaskPoisonIconLight as FlaskPoisonIconLightDuotone, FlaskPoisonIconRegular as FlaskPoisonIconRegularDuotone, FlaskPoisonIconThin as FlaskPoisonIconThinDuotone } from "../static/duotone/f.js";
import { FlaskPoisonIconLight as FlaskPoisonIconLightSharp, FlaskPoisonIconRegular as FlaskPoisonIconRegularSharp, FlaskPoisonIconSolid as FlaskPoisonIconSolidSharp, FlaskPoisonIconThin as FlaskPoisonIconThinSharp } from "../static/sharp/f.js";
import { FlaskPoisonIconLight as FlaskPoisonIconLightSharpDuotone, FlaskPoisonIconRegular as FlaskPoisonIconRegularSharpDuotone, FlaskPoisonIconSolid as FlaskPoisonIconSolidSharpDuotone, FlaskPoisonIconThin as FlaskPoisonIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlaskPoisonIconLightClassic,
    "regular": FlaskPoisonIconRegularClassic,
    "solid": FlaskPoisonIconSolidClassic,
    "thin": FlaskPoisonIconThinClassic,
  },
  "duotone": {
    "default": FlaskPoisonIconDefaultDuotone,
    "light": FlaskPoisonIconLightDuotone,
    "regular": FlaskPoisonIconRegularDuotone,
    "thin": FlaskPoisonIconThinDuotone,
  },
  "sharp": {
    "light": FlaskPoisonIconLightSharp,
    "regular": FlaskPoisonIconRegularSharp,
    "solid": FlaskPoisonIconSolidSharp,
    "thin": FlaskPoisonIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlaskPoisonIconLightSharpDuotone,
    "regular": FlaskPoisonIconRegularSharpDuotone,
    "solid": FlaskPoisonIconSolidSharpDuotone,
    "thin": FlaskPoisonIconThinSharpDuotone,
  },
};

export const FlaskPoisonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
