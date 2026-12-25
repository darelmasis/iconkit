import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlaskIconLight as FlaskIconLightClassic, FlaskIconRegular as FlaskIconRegularClassic, FlaskIconSolid as FlaskIconSolidClassic, FlaskIconThin as FlaskIconThinClassic } from "../static/classic/f.js";
import { FlaskIconDefault as FlaskIconDefaultDuotone, FlaskIconLight as FlaskIconLightDuotone, FlaskIconRegular as FlaskIconRegularDuotone, FlaskIconThin as FlaskIconThinDuotone } from "../static/duotone/f.js";
import { FlaskIconLight as FlaskIconLightSharp, FlaskIconRegular as FlaskIconRegularSharp, FlaskIconSolid as FlaskIconSolidSharp, FlaskIconThin as FlaskIconThinSharp } from "../static/sharp/f.js";
import { FlaskIconLight as FlaskIconLightSharpDuotone, FlaskIconRegular as FlaskIconRegularSharpDuotone, FlaskIconSolid as FlaskIconSolidSharpDuotone, FlaskIconThin as FlaskIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlaskIconLightClassic,
    "regular": FlaskIconRegularClassic,
    "solid": FlaskIconSolidClassic,
    "thin": FlaskIconThinClassic,
  },
  "duotone": {
    "default": FlaskIconDefaultDuotone,
    "light": FlaskIconLightDuotone,
    "regular": FlaskIconRegularDuotone,
    "thin": FlaskIconThinDuotone,
  },
  "sharp": {
    "light": FlaskIconLightSharp,
    "regular": FlaskIconRegularSharp,
    "solid": FlaskIconSolidSharp,
    "thin": FlaskIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlaskIconLightSharpDuotone,
    "regular": FlaskIconRegularSharpDuotone,
    "solid": FlaskIconSolidSharpDuotone,
    "thin": FlaskIconThinSharpDuotone,
  },
};

export const FlaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
