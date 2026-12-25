import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlaskPotionIconLight as FlaskPotionIconLightClassic, FlaskPotionIconRegular as FlaskPotionIconRegularClassic, FlaskPotionIconSolid as FlaskPotionIconSolidClassic, FlaskPotionIconThin as FlaskPotionIconThinClassic } from "../static/classic/f.js";
import { FlaskPotionIconDefault as FlaskPotionIconDefaultDuotone, FlaskPotionIconLight as FlaskPotionIconLightDuotone, FlaskPotionIconRegular as FlaskPotionIconRegularDuotone, FlaskPotionIconThin as FlaskPotionIconThinDuotone } from "../static/duotone/f.js";
import { FlaskPotionIconLight as FlaskPotionIconLightSharp, FlaskPotionIconRegular as FlaskPotionIconRegularSharp, FlaskPotionIconSolid as FlaskPotionIconSolidSharp, FlaskPotionIconThin as FlaskPotionIconThinSharp } from "../static/sharp/f.js";
import { FlaskPotionIconLight as FlaskPotionIconLightSharpDuotone, FlaskPotionIconRegular as FlaskPotionIconRegularSharpDuotone, FlaskPotionIconSolid as FlaskPotionIconSolidSharpDuotone, FlaskPotionIconThin as FlaskPotionIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlaskPotionIconLightClassic,
    "regular": FlaskPotionIconRegularClassic,
    "solid": FlaskPotionIconSolidClassic,
    "thin": FlaskPotionIconThinClassic,
  },
  "duotone": {
    "default": FlaskPotionIconDefaultDuotone,
    "light": FlaskPotionIconLightDuotone,
    "regular": FlaskPotionIconRegularDuotone,
    "thin": FlaskPotionIconThinDuotone,
  },
  "sharp": {
    "light": FlaskPotionIconLightSharp,
    "regular": FlaskPotionIconRegularSharp,
    "solid": FlaskPotionIconSolidSharp,
    "thin": FlaskPotionIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlaskPotionIconLightSharpDuotone,
    "regular": FlaskPotionIconRegularSharpDuotone,
    "solid": FlaskPotionIconSolidSharpDuotone,
    "thin": FlaskPotionIconThinSharpDuotone,
  },
};

export const FlaskPotionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
