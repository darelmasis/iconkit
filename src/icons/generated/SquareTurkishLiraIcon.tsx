import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareTurkishLiraIconLight as SquareTurkishLiraIconLightClassic, SquareTurkishLiraIconRegular as SquareTurkishLiraIconRegularClassic, SquareTurkishLiraIconSolid as SquareTurkishLiraIconSolidClassic, SquareTurkishLiraIconThin as SquareTurkishLiraIconThinClassic } from "../static/classic/s.js";
import { SquareTurkishLiraIconDefault as SquareTurkishLiraIconDefaultDuotone, SquareTurkishLiraIconLight as SquareTurkishLiraIconLightDuotone, SquareTurkishLiraIconRegular as SquareTurkishLiraIconRegularDuotone, SquareTurkishLiraIconThin as SquareTurkishLiraIconThinDuotone } from "../static/duotone/s.js";
import { SquareTurkishLiraIconLight as SquareTurkishLiraIconLightSharp, SquareTurkishLiraIconRegular as SquareTurkishLiraIconRegularSharp, SquareTurkishLiraIconSolid as SquareTurkishLiraIconSolidSharp, SquareTurkishLiraIconThin as SquareTurkishLiraIconThinSharp } from "../static/sharp/s.js";
import { SquareTurkishLiraIconLight as SquareTurkishLiraIconLightSharpDuotone, SquareTurkishLiraIconRegular as SquareTurkishLiraIconRegularSharpDuotone, SquareTurkishLiraIconSolid as SquareTurkishLiraIconSolidSharpDuotone, SquareTurkishLiraIconThin as SquareTurkishLiraIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareTurkishLiraIconLightClassic,
    "regular": SquareTurkishLiraIconRegularClassic,
    "solid": SquareTurkishLiraIconSolidClassic,
    "thin": SquareTurkishLiraIconThinClassic,
  },
  "duotone": {
    "default": SquareTurkishLiraIconDefaultDuotone,
    "light": SquareTurkishLiraIconLightDuotone,
    "regular": SquareTurkishLiraIconRegularDuotone,
    "thin": SquareTurkishLiraIconThinDuotone,
  },
  "sharp": {
    "light": SquareTurkishLiraIconLightSharp,
    "regular": SquareTurkishLiraIconRegularSharp,
    "solid": SquareTurkishLiraIconSolidSharp,
    "thin": SquareTurkishLiraIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareTurkishLiraIconLightSharpDuotone,
    "regular": SquareTurkishLiraIconRegularSharpDuotone,
    "solid": SquareTurkishLiraIconSolidSharpDuotone,
    "thin": SquareTurkishLiraIconThinSharpDuotone,
  },
};

export const SquareTurkishLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
