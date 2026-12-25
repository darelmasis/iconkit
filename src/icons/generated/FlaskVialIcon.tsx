import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlaskVialIconLight as FlaskVialIconLightClassic, FlaskVialIconRegular as FlaskVialIconRegularClassic, FlaskVialIconSolid as FlaskVialIconSolidClassic, FlaskVialIconThin as FlaskVialIconThinClassic } from "../static/classic/f.js";
import { FlaskVialIconDefault as FlaskVialIconDefaultDuotone, FlaskVialIconLight as FlaskVialIconLightDuotone, FlaskVialIconRegular as FlaskVialIconRegularDuotone, FlaskVialIconThin as FlaskVialIconThinDuotone } from "../static/duotone/f.js";
import { FlaskVialIconLight as FlaskVialIconLightSharp, FlaskVialIconRegular as FlaskVialIconRegularSharp, FlaskVialIconSolid as FlaskVialIconSolidSharp, FlaskVialIconThin as FlaskVialIconThinSharp } from "../static/sharp/f.js";
import { FlaskVialIconLight as FlaskVialIconLightSharpDuotone, FlaskVialIconRegular as FlaskVialIconRegularSharpDuotone, FlaskVialIconSolid as FlaskVialIconSolidSharpDuotone, FlaskVialIconThin as FlaskVialIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlaskVialIconLightClassic,
    "regular": FlaskVialIconRegularClassic,
    "solid": FlaskVialIconSolidClassic,
    "thin": FlaskVialIconThinClassic,
  },
  "duotone": {
    "default": FlaskVialIconDefaultDuotone,
    "light": FlaskVialIconLightDuotone,
    "regular": FlaskVialIconRegularDuotone,
    "thin": FlaskVialIconThinDuotone,
  },
  "sharp": {
    "light": FlaskVialIconLightSharp,
    "regular": FlaskVialIconRegularSharp,
    "solid": FlaskVialIconSolidSharp,
    "thin": FlaskVialIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlaskVialIconLightSharpDuotone,
    "regular": FlaskVialIconRegularSharpDuotone,
    "solid": FlaskVialIconSolidSharpDuotone,
    "thin": FlaskVialIconThinSharpDuotone,
  },
};

export const FlaskVialIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
