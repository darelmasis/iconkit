import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUIconLight as CircleUIconLightClassic, CircleUIconRegular as CircleUIconRegularClassic, CircleUIconSolid as CircleUIconSolidClassic, CircleUIconThin as CircleUIconThinClassic } from "../static/classic/c.js";
import { CircleUIconDefault as CircleUIconDefaultDuotone, CircleUIconLight as CircleUIconLightDuotone, CircleUIconRegular as CircleUIconRegularDuotone, CircleUIconThin as CircleUIconThinDuotone } from "../static/duotone/c.js";
import { CircleUIconLight as CircleUIconLightSharp, CircleUIconRegular as CircleUIconRegularSharp, CircleUIconSolid as CircleUIconSolidSharp, CircleUIconThin as CircleUIconThinSharp } from "../static/sharp/c.js";
import { CircleUIconLight as CircleUIconLightSharpDuotone, CircleUIconRegular as CircleUIconRegularSharpDuotone, CircleUIconSolid as CircleUIconSolidSharpDuotone, CircleUIconThin as CircleUIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUIconLightClassic,
    "regular": CircleUIconRegularClassic,
    "solid": CircleUIconSolidClassic,
    "thin": CircleUIconThinClassic,
  },
  "duotone": {
    "default": CircleUIconDefaultDuotone,
    "light": CircleUIconLightDuotone,
    "regular": CircleUIconRegularDuotone,
    "thin": CircleUIconThinDuotone,
  },
  "sharp": {
    "light": CircleUIconLightSharp,
    "regular": CircleUIconRegularSharp,
    "solid": CircleUIconSolidSharp,
    "thin": CircleUIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUIconLightSharpDuotone,
    "regular": CircleUIconRegularSharpDuotone,
    "solid": CircleUIconSolidSharpDuotone,
    "thin": CircleUIconThinSharpDuotone,
  },
};

export const CircleUIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
