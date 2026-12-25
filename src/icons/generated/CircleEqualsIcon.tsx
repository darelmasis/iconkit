import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEqualsIconLight as CircleEqualsIconLightClassic, CircleEqualsIconRegular as CircleEqualsIconRegularClassic, CircleEqualsIconSolid as CircleEqualsIconSolidClassic, CircleEqualsIconThin as CircleEqualsIconThinClassic } from "../static/classic/c.js";
import { CircleEqualsIconDefault as CircleEqualsIconDefaultDuotone, CircleEqualsIconLight as CircleEqualsIconLightDuotone, CircleEqualsIconRegular as CircleEqualsIconRegularDuotone, CircleEqualsIconThin as CircleEqualsIconThinDuotone } from "../static/duotone/c.js";
import { CircleEqualsIconLight as CircleEqualsIconLightSharp, CircleEqualsIconRegular as CircleEqualsIconRegularSharp, CircleEqualsIconSolid as CircleEqualsIconSolidSharp, CircleEqualsIconThin as CircleEqualsIconThinSharp } from "../static/sharp/c.js";
import { CircleEqualsIconLight as CircleEqualsIconLightSharpDuotone, CircleEqualsIconRegular as CircleEqualsIconRegularSharpDuotone, CircleEqualsIconSolid as CircleEqualsIconSolidSharpDuotone, CircleEqualsIconThin as CircleEqualsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEqualsIconLightClassic,
    "regular": CircleEqualsIconRegularClassic,
    "solid": CircleEqualsIconSolidClassic,
    "thin": CircleEqualsIconThinClassic,
  },
  "duotone": {
    "default": CircleEqualsIconDefaultDuotone,
    "light": CircleEqualsIconLightDuotone,
    "regular": CircleEqualsIconRegularDuotone,
    "thin": CircleEqualsIconThinDuotone,
  },
  "sharp": {
    "light": CircleEqualsIconLightSharp,
    "regular": CircleEqualsIconRegularSharp,
    "solid": CircleEqualsIconSolidSharp,
    "thin": CircleEqualsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEqualsIconLightSharpDuotone,
    "regular": CircleEqualsIconRegularSharpDuotone,
    "solid": CircleEqualsIconSolidSharpDuotone,
    "thin": CircleEqualsIconThinSharpDuotone,
  },
};

export const CircleEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
