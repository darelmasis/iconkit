import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleYenIconLight as CircleYenIconLightClassic, CircleYenIconRegular as CircleYenIconRegularClassic, CircleYenIconSolid as CircleYenIconSolidClassic, CircleYenIconThin as CircleYenIconThinClassic } from "../static/classic/c.js";
import { CircleYenIconDefault as CircleYenIconDefaultDuotone, CircleYenIconLight as CircleYenIconLightDuotone, CircleYenIconRegular as CircleYenIconRegularDuotone, CircleYenIconThin as CircleYenIconThinDuotone } from "../static/duotone/c.js";
import { CircleYenIconLight as CircleYenIconLightSharp, CircleYenIconRegular as CircleYenIconRegularSharp, CircleYenIconSolid as CircleYenIconSolidSharp, CircleYenIconThin as CircleYenIconThinSharp } from "../static/sharp/c.js";
import { CircleYenIconLight as CircleYenIconLightSharpDuotone, CircleYenIconRegular as CircleYenIconRegularSharpDuotone, CircleYenIconSolid as CircleYenIconSolidSharpDuotone, CircleYenIconThin as CircleYenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleYenIconLightClassic,
    "regular": CircleYenIconRegularClassic,
    "solid": CircleYenIconSolidClassic,
    "thin": CircleYenIconThinClassic,
  },
  "duotone": {
    "default": CircleYenIconDefaultDuotone,
    "light": CircleYenIconLightDuotone,
    "regular": CircleYenIconRegularDuotone,
    "thin": CircleYenIconThinDuotone,
  },
  "sharp": {
    "light": CircleYenIconLightSharp,
    "regular": CircleYenIconRegularSharp,
    "solid": CircleYenIconSolidSharp,
    "thin": CircleYenIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleYenIconLightSharpDuotone,
    "regular": CircleYenIconRegularSharpDuotone,
    "solid": CircleYenIconSolidSharpDuotone,
    "thin": CircleYenIconThinSharpDuotone,
  },
};

export const CircleYenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
