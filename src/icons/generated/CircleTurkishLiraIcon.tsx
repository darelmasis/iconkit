import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleTurkishLiraIconLight as CircleTurkishLiraIconLightClassic, CircleTurkishLiraIconRegular as CircleTurkishLiraIconRegularClassic, CircleTurkishLiraIconSolid as CircleTurkishLiraIconSolidClassic, CircleTurkishLiraIconThin as CircleTurkishLiraIconThinClassic } from "../static/classic/c.js";
import { CircleTurkishLiraIconDefault as CircleTurkishLiraIconDefaultDuotone, CircleTurkishLiraIconLight as CircleTurkishLiraIconLightDuotone, CircleTurkishLiraIconRegular as CircleTurkishLiraIconRegularDuotone, CircleTurkishLiraIconThin as CircleTurkishLiraIconThinDuotone } from "../static/duotone/c.js";
import { CircleTurkishLiraIconLight as CircleTurkishLiraIconLightSharp, CircleTurkishLiraIconRegular as CircleTurkishLiraIconRegularSharp, CircleTurkishLiraIconSolid as CircleTurkishLiraIconSolidSharp, CircleTurkishLiraIconThin as CircleTurkishLiraIconThinSharp } from "../static/sharp/c.js";
import { CircleTurkishLiraIconLight as CircleTurkishLiraIconLightSharpDuotone, CircleTurkishLiraIconRegular as CircleTurkishLiraIconRegularSharpDuotone, CircleTurkishLiraIconSolid as CircleTurkishLiraIconSolidSharpDuotone, CircleTurkishLiraIconThin as CircleTurkishLiraIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleTurkishLiraIconLightClassic,
    "regular": CircleTurkishLiraIconRegularClassic,
    "solid": CircleTurkishLiraIconSolidClassic,
    "thin": CircleTurkishLiraIconThinClassic,
  },
  "duotone": {
    "default": CircleTurkishLiraIconDefaultDuotone,
    "light": CircleTurkishLiraIconLightDuotone,
    "regular": CircleTurkishLiraIconRegularDuotone,
    "thin": CircleTurkishLiraIconThinDuotone,
  },
  "sharp": {
    "light": CircleTurkishLiraIconLightSharp,
    "regular": CircleTurkishLiraIconRegularSharp,
    "solid": CircleTurkishLiraIconSolidSharp,
    "thin": CircleTurkishLiraIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleTurkishLiraIconLightSharpDuotone,
    "regular": CircleTurkishLiraIconRegularSharpDuotone,
    "solid": CircleTurkishLiraIconSolidSharpDuotone,
    "thin": CircleTurkishLiraIconThinSharpDuotone,
  },
};

export const CircleTurkishLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
