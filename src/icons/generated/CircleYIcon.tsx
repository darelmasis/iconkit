import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleYIconLight as CircleYIconLightClassic, CircleYIconRegular as CircleYIconRegularClassic, CircleYIconSolid as CircleYIconSolidClassic, CircleYIconThin as CircleYIconThinClassic } from "../static/classic/c.js";
import { CircleYIconDefault as CircleYIconDefaultDuotone, CircleYIconLight as CircleYIconLightDuotone, CircleYIconRegular as CircleYIconRegularDuotone, CircleYIconThin as CircleYIconThinDuotone } from "../static/duotone/c.js";
import { CircleYIconLight as CircleYIconLightSharp, CircleYIconRegular as CircleYIconRegularSharp, CircleYIconSolid as CircleYIconSolidSharp, CircleYIconThin as CircleYIconThinSharp } from "../static/sharp/c.js";
import { CircleYIconLight as CircleYIconLightSharpDuotone, CircleYIconRegular as CircleYIconRegularSharpDuotone, CircleYIconSolid as CircleYIconSolidSharpDuotone, CircleYIconThin as CircleYIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleYIconLightClassic,
    "regular": CircleYIconRegularClassic,
    "solid": CircleYIconSolidClassic,
    "thin": CircleYIconThinClassic,
  },
  "duotone": {
    "default": CircleYIconDefaultDuotone,
    "light": CircleYIconLightDuotone,
    "regular": CircleYIconRegularDuotone,
    "thin": CircleYIconThinDuotone,
  },
  "sharp": {
    "light": CircleYIconLightSharp,
    "regular": CircleYIconRegularSharp,
    "solid": CircleYIconSolidSharp,
    "thin": CircleYIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleYIconLightSharpDuotone,
    "regular": CircleYIconRegularSharpDuotone,
    "solid": CircleYIconSolidSharpDuotone,
    "thin": CircleYIconThinSharpDuotone,
  },
};

export const CircleYIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
