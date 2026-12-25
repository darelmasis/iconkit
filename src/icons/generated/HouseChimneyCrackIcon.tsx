import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseChimneyCrackIconLight as HouseChimneyCrackIconLightClassic, HouseChimneyCrackIconRegular as HouseChimneyCrackIconRegularClassic, HouseChimneyCrackIconSolid as HouseChimneyCrackIconSolidClassic, HouseChimneyCrackIconThin as HouseChimneyCrackIconThinClassic } from "../static/classic/h.js";
import { HouseChimneyCrackIconDefault as HouseChimneyCrackIconDefaultDuotone, HouseChimneyCrackIconLight as HouseChimneyCrackIconLightDuotone, HouseChimneyCrackIconRegular as HouseChimneyCrackIconRegularDuotone, HouseChimneyCrackIconThin as HouseChimneyCrackIconThinDuotone } from "../static/duotone/h.js";
import { HouseChimneyCrackIconLight as HouseChimneyCrackIconLightSharp, HouseChimneyCrackIconRegular as HouseChimneyCrackIconRegularSharp, HouseChimneyCrackIconSolid as HouseChimneyCrackIconSolidSharp, HouseChimneyCrackIconThin as HouseChimneyCrackIconThinSharp } from "../static/sharp/h.js";
import { HouseChimneyCrackIconLight as HouseChimneyCrackIconLightSharpDuotone, HouseChimneyCrackIconRegular as HouseChimneyCrackIconRegularSharpDuotone, HouseChimneyCrackIconSolid as HouseChimneyCrackIconSolidSharpDuotone, HouseChimneyCrackIconThin as HouseChimneyCrackIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseChimneyCrackIconLightClassic,
    "regular": HouseChimneyCrackIconRegularClassic,
    "solid": HouseChimneyCrackIconSolidClassic,
    "thin": HouseChimneyCrackIconThinClassic,
  },
  "duotone": {
    "default": HouseChimneyCrackIconDefaultDuotone,
    "light": HouseChimneyCrackIconLightDuotone,
    "regular": HouseChimneyCrackIconRegularDuotone,
    "thin": HouseChimneyCrackIconThinDuotone,
  },
  "sharp": {
    "light": HouseChimneyCrackIconLightSharp,
    "regular": HouseChimneyCrackIconRegularSharp,
    "solid": HouseChimneyCrackIconSolidSharp,
    "thin": HouseChimneyCrackIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseChimneyCrackIconLightSharpDuotone,
    "regular": HouseChimneyCrackIconRegularSharpDuotone,
    "solid": HouseChimneyCrackIconSolidSharpDuotone,
    "thin": HouseChimneyCrackIconThinSharpDuotone,
  },
};

export const HouseChimneyCrackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
