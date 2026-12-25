import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceThreeIconLight as DiceThreeIconLightClassic, DiceThreeIconRegular as DiceThreeIconRegularClassic, DiceThreeIconSolid as DiceThreeIconSolidClassic, DiceThreeIconThin as DiceThreeIconThinClassic } from "../static/classic/d.js";
import { DiceThreeIconDefault as DiceThreeIconDefaultDuotone, DiceThreeIconLight as DiceThreeIconLightDuotone, DiceThreeIconRegular as DiceThreeIconRegularDuotone, DiceThreeIconThin as DiceThreeIconThinDuotone } from "../static/duotone/d.js";
import { DiceThreeIconLight as DiceThreeIconLightSharp, DiceThreeIconRegular as DiceThreeIconRegularSharp, DiceThreeIconSolid as DiceThreeIconSolidSharp, DiceThreeIconThin as DiceThreeIconThinSharp } from "../static/sharp/d.js";
import { DiceThreeIconLight as DiceThreeIconLightSharpDuotone, DiceThreeIconRegular as DiceThreeIconRegularSharpDuotone, DiceThreeIconSolid as DiceThreeIconSolidSharpDuotone, DiceThreeIconThin as DiceThreeIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceThreeIconLightClassic,
    "regular": DiceThreeIconRegularClassic,
    "solid": DiceThreeIconSolidClassic,
    "thin": DiceThreeIconThinClassic,
  },
  "duotone": {
    "default": DiceThreeIconDefaultDuotone,
    "light": DiceThreeIconLightDuotone,
    "regular": DiceThreeIconRegularDuotone,
    "thin": DiceThreeIconThinDuotone,
  },
  "sharp": {
    "light": DiceThreeIconLightSharp,
    "regular": DiceThreeIconRegularSharp,
    "solid": DiceThreeIconSolidSharp,
    "thin": DiceThreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceThreeIconLightSharpDuotone,
    "regular": DiceThreeIconRegularSharpDuotone,
    "solid": DiceThreeIconSolidSharpDuotone,
    "thin": DiceThreeIconThinSharpDuotone,
  },
};

export const DiceThreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
