import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AmericanSignLanguageInterpretingIconLight as AmericanSignLanguageInterpretingIconLightClassic, AmericanSignLanguageInterpretingIconRegular as AmericanSignLanguageInterpretingIconRegularClassic, AmericanSignLanguageInterpretingIconSolid as AmericanSignLanguageInterpretingIconSolidClassic, AmericanSignLanguageInterpretingIconThin as AmericanSignLanguageInterpretingIconThinClassic } from "../static/classic/a.js";
import { AmericanSignLanguageInterpretingIconDefault as AmericanSignLanguageInterpretingIconDefaultDuotone, AmericanSignLanguageInterpretingIconLight as AmericanSignLanguageInterpretingIconLightDuotone, AmericanSignLanguageInterpretingIconRegular as AmericanSignLanguageInterpretingIconRegularDuotone, AmericanSignLanguageInterpretingIconThin as AmericanSignLanguageInterpretingIconThinDuotone } from "../static/duotone/a.js";
import { AmericanSignLanguageInterpretingIconLight as AmericanSignLanguageInterpretingIconLightSharp, AmericanSignLanguageInterpretingIconRegular as AmericanSignLanguageInterpretingIconRegularSharp, AmericanSignLanguageInterpretingIconSolid as AmericanSignLanguageInterpretingIconSolidSharp, AmericanSignLanguageInterpretingIconThin as AmericanSignLanguageInterpretingIconThinSharp } from "../static/sharp/a.js";
import { AmericanSignLanguageInterpretingIconLight as AmericanSignLanguageInterpretingIconLightSharpDuotone, AmericanSignLanguageInterpretingIconRegular as AmericanSignLanguageInterpretingIconRegularSharpDuotone, AmericanSignLanguageInterpretingIconSolid as AmericanSignLanguageInterpretingIconSolidSharpDuotone, AmericanSignLanguageInterpretingIconThin as AmericanSignLanguageInterpretingIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AmericanSignLanguageInterpretingIconLightClassic,
    "regular": AmericanSignLanguageInterpretingIconRegularClassic,
    "solid": AmericanSignLanguageInterpretingIconSolidClassic,
    "thin": AmericanSignLanguageInterpretingIconThinClassic,
  },
  "duotone": {
    "default": AmericanSignLanguageInterpretingIconDefaultDuotone,
    "light": AmericanSignLanguageInterpretingIconLightDuotone,
    "regular": AmericanSignLanguageInterpretingIconRegularDuotone,
    "thin": AmericanSignLanguageInterpretingIconThinDuotone,
  },
  "sharp": {
    "light": AmericanSignLanguageInterpretingIconLightSharp,
    "regular": AmericanSignLanguageInterpretingIconRegularSharp,
    "solid": AmericanSignLanguageInterpretingIconSolidSharp,
    "thin": AmericanSignLanguageInterpretingIconThinSharp,
  },
  "sharp-duotone": {
    "light": AmericanSignLanguageInterpretingIconLightSharpDuotone,
    "regular": AmericanSignLanguageInterpretingIconRegularSharpDuotone,
    "solid": AmericanSignLanguageInterpretingIconSolidSharpDuotone,
    "thin": AmericanSignLanguageInterpretingIconThinSharpDuotone,
  },
};

export const AmericanSignLanguageInterpretingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
