import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkullCowIconLight as SkullCowIconLightClassic, SkullCowIconRegular as SkullCowIconRegularClassic, SkullCowIconSolid as SkullCowIconSolidClassic, SkullCowIconThin as SkullCowIconThinClassic } from "../static/classic/s.js";
import { SkullCowIconDefault as SkullCowIconDefaultDuotone, SkullCowIconLight as SkullCowIconLightDuotone, SkullCowIconRegular as SkullCowIconRegularDuotone, SkullCowIconThin as SkullCowIconThinDuotone } from "../static/duotone/s.js";
import { SkullCowIconLight as SkullCowIconLightSharp, SkullCowIconRegular as SkullCowIconRegularSharp, SkullCowIconSolid as SkullCowIconSolidSharp, SkullCowIconThin as SkullCowIconThinSharp } from "../static/sharp/s.js";
import { SkullCowIconLight as SkullCowIconLightSharpDuotone, SkullCowIconRegular as SkullCowIconRegularSharpDuotone, SkullCowIconSolid as SkullCowIconSolidSharpDuotone, SkullCowIconThin as SkullCowIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SkullCowIconLightClassic,
    "regular": SkullCowIconRegularClassic,
    "solid": SkullCowIconSolidClassic,
    "thin": SkullCowIconThinClassic,
  },
  "duotone": {
    "default": SkullCowIconDefaultDuotone,
    "light": SkullCowIconLightDuotone,
    "regular": SkullCowIconRegularDuotone,
    "thin": SkullCowIconThinDuotone,
  },
  "sharp": {
    "light": SkullCowIconLightSharp,
    "regular": SkullCowIconRegularSharp,
    "solid": SkullCowIconSolidSharp,
    "thin": SkullCowIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkullCowIconLightSharpDuotone,
    "regular": SkullCowIconRegularSharpDuotone,
    "solid": SkullCowIconSolidSharpDuotone,
    "thin": SkullCowIconThinSharpDuotone,
  },
};

export const SkullCowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
