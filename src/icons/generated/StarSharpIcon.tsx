import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarSharpIconLight as StarSharpIconLightClassic, StarSharpIconRegular as StarSharpIconRegularClassic, StarSharpIconSolid as StarSharpIconSolidClassic, StarSharpIconThin as StarSharpIconThinClassic } from "../static/classic/s.js";
import { StarSharpIconLight as StarSharpIconLightDuotone, StarSharpIconRegular as StarSharpIconRegularDuotone, StarSharpIconThin as StarSharpIconThinDuotone } from "../static/duotone/s.js";
import { StarSharpIconLight as StarSharpIconLightSharp, StarSharpIconRegular as StarSharpIconRegularSharp, StarSharpIconSolid as StarSharpIconSolidSharp, StarSharpIconThin as StarSharpIconThinSharp } from "../static/sharp/s.js";
import { StarSharpIconLight as StarSharpIconLightSharpDuotone, StarSharpIconRegular as StarSharpIconRegularSharpDuotone, StarSharpIconThin as StarSharpIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarSharpIconLightClassic,
    "regular": StarSharpIconRegularClassic,
    "solid": StarSharpIconSolidClassic,
    "thin": StarSharpIconThinClassic,
  },
  "duotone": {
    "light": StarSharpIconLightDuotone,
    "regular": StarSharpIconRegularDuotone,
    "thin": StarSharpIconThinDuotone,
  },
  "sharp": {
    "light": StarSharpIconLightSharp,
    "regular": StarSharpIconRegularSharp,
    "solid": StarSharpIconSolidSharp,
    "thin": StarSharpIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarSharpIconLightSharpDuotone,
    "regular": StarSharpIconRegularSharpDuotone,
    "thin": StarSharpIconThinSharpDuotone,
  },
};

export const StarSharpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
