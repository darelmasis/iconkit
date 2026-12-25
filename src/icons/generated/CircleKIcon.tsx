import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleKIconLight as CircleKIconLightClassic, CircleKIconRegular as CircleKIconRegularClassic, CircleKIconSolid as CircleKIconSolidClassic, CircleKIconThin as CircleKIconThinClassic } from "../static/classic/c.js";
import { CircleKIconDefault as CircleKIconDefaultDuotone, CircleKIconLight as CircleKIconLightDuotone, CircleKIconRegular as CircleKIconRegularDuotone, CircleKIconThin as CircleKIconThinDuotone } from "../static/duotone/c.js";
import { CircleKIconLight as CircleKIconLightSharp, CircleKIconRegular as CircleKIconRegularSharp, CircleKIconSolid as CircleKIconSolidSharp, CircleKIconThin as CircleKIconThinSharp } from "../static/sharp/c.js";
import { CircleKIconLight as CircleKIconLightSharpDuotone, CircleKIconRegular as CircleKIconRegularSharpDuotone, CircleKIconSolid as CircleKIconSolidSharpDuotone, CircleKIconThin as CircleKIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleKIconLightClassic,
    "regular": CircleKIconRegularClassic,
    "solid": CircleKIconSolidClassic,
    "thin": CircleKIconThinClassic,
  },
  "duotone": {
    "default": CircleKIconDefaultDuotone,
    "light": CircleKIconLightDuotone,
    "regular": CircleKIconRegularDuotone,
    "thin": CircleKIconThinDuotone,
  },
  "sharp": {
    "light": CircleKIconLightSharp,
    "regular": CircleKIconRegularSharp,
    "solid": CircleKIconSolidSharp,
    "thin": CircleKIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleKIconLightSharpDuotone,
    "regular": CircleKIconRegularSharpDuotone,
    "solid": CircleKIconSolidSharpDuotone,
    "thin": CircleKIconThinSharpDuotone,
  },
};

export const CircleKIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
