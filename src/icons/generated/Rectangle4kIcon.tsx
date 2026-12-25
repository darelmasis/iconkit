import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Rectangle4kIconLight as Rectangle4kIconLightClassic, Rectangle4kIconRegular as Rectangle4kIconRegularClassic, Rectangle4kIconSolid as Rectangle4kIconSolidClassic, Rectangle4kIconThin as Rectangle4kIconThinClassic } from "../static/classic/r.js";
import { Rectangle4kIconDefault as Rectangle4kIconDefaultDuotone, Rectangle4kIconLight as Rectangle4kIconLightDuotone, Rectangle4kIconRegular as Rectangle4kIconRegularDuotone, Rectangle4kIconThin as Rectangle4kIconThinDuotone } from "../static/duotone/r.js";
import { Rectangle4kIconLight as Rectangle4kIconLightSharp, Rectangle4kIconRegular as Rectangle4kIconRegularSharp, Rectangle4kIconSolid as Rectangle4kIconSolidSharp, Rectangle4kIconThin as Rectangle4kIconThinSharp } from "../static/sharp/r.js";
import { Rectangle4kIconLight as Rectangle4kIconLightSharpDuotone, Rectangle4kIconRegular as Rectangle4kIconRegularSharpDuotone, Rectangle4kIconSolid as Rectangle4kIconSolidSharpDuotone, Rectangle4kIconThin as Rectangle4kIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Rectangle4kIconLightClassic,
    "regular": Rectangle4kIconRegularClassic,
    "solid": Rectangle4kIconSolidClassic,
    "thin": Rectangle4kIconThinClassic,
  },
  "duotone": {
    "default": Rectangle4kIconDefaultDuotone,
    "light": Rectangle4kIconLightDuotone,
    "regular": Rectangle4kIconRegularDuotone,
    "thin": Rectangle4kIconThinDuotone,
  },
  "sharp": {
    "light": Rectangle4kIconLightSharp,
    "regular": Rectangle4kIconRegularSharp,
    "solid": Rectangle4kIconSolidSharp,
    "thin": Rectangle4kIconThinSharp,
  },
  "sharp-duotone": {
    "light": Rectangle4kIconLightSharpDuotone,
    "regular": Rectangle4kIconRegularSharpDuotone,
    "solid": Rectangle4kIconSolidSharpDuotone,
    "thin": Rectangle4kIconThinSharpDuotone,
  },
};

export const Rectangle4kIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
