import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceOneIconLight as DiceOneIconLightClassic, DiceOneIconRegular as DiceOneIconRegularClassic, DiceOneIconSolid as DiceOneIconSolidClassic, DiceOneIconThin as DiceOneIconThinClassic } from "../static/classic/d.js";
import { DiceOneIconDefault as DiceOneIconDefaultDuotone, DiceOneIconLight as DiceOneIconLightDuotone, DiceOneIconRegular as DiceOneIconRegularDuotone, DiceOneIconThin as DiceOneIconThinDuotone } from "../static/duotone/d.js";
import { DiceOneIconLight as DiceOneIconLightSharp, DiceOneIconRegular as DiceOneIconRegularSharp, DiceOneIconSolid as DiceOneIconSolidSharp, DiceOneIconThin as DiceOneIconThinSharp } from "../static/sharp/d.js";
import { DiceOneIconLight as DiceOneIconLightSharpDuotone, DiceOneIconRegular as DiceOneIconRegularSharpDuotone, DiceOneIconSolid as DiceOneIconSolidSharpDuotone, DiceOneIconThin as DiceOneIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceOneIconLightClassic,
    "regular": DiceOneIconRegularClassic,
    "solid": DiceOneIconSolidClassic,
    "thin": DiceOneIconThinClassic,
  },
  "duotone": {
    "default": DiceOneIconDefaultDuotone,
    "light": DiceOneIconLightDuotone,
    "regular": DiceOneIconRegularDuotone,
    "thin": DiceOneIconThinDuotone,
  },
  "sharp": {
    "light": DiceOneIconLightSharp,
    "regular": DiceOneIconRegularSharp,
    "solid": DiceOneIconSolidSharp,
    "thin": DiceOneIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceOneIconLightSharpDuotone,
    "regular": DiceOneIconRegularSharpDuotone,
    "solid": DiceOneIconSolidSharpDuotone,
    "thin": DiceOneIconThinSharpDuotone,
  },
};

export const DiceOneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
