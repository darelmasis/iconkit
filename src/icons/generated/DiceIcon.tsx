import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceIconLight as DiceIconLightClassic, DiceIconRegular as DiceIconRegularClassic, DiceIconSolid as DiceIconSolidClassic, DiceIconThin as DiceIconThinClassic } from "../static/classic/d.js";
import { DiceIconDefault as DiceIconDefaultDuotone, DiceIconLight as DiceIconLightDuotone, DiceIconRegular as DiceIconRegularDuotone, DiceIconThin as DiceIconThinDuotone } from "../static/duotone/d.js";
import { DiceIconLight as DiceIconLightSharp, DiceIconRegular as DiceIconRegularSharp, DiceIconSolid as DiceIconSolidSharp, DiceIconThin as DiceIconThinSharp } from "../static/sharp/d.js";
import { DiceIconLight as DiceIconLightSharpDuotone, DiceIconRegular as DiceIconRegularSharpDuotone, DiceIconSolid as DiceIconSolidSharpDuotone, DiceIconThin as DiceIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceIconLightClassic,
    "regular": DiceIconRegularClassic,
    "solid": DiceIconSolidClassic,
    "thin": DiceIconThinClassic,
  },
  "duotone": {
    "default": DiceIconDefaultDuotone,
    "light": DiceIconLightDuotone,
    "regular": DiceIconRegularDuotone,
    "thin": DiceIconThinDuotone,
  },
  "sharp": {
    "light": DiceIconLightSharp,
    "regular": DiceIconRegularSharp,
    "solid": DiceIconSolidSharp,
    "thin": DiceIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceIconLightSharpDuotone,
    "regular": DiceIconRegularSharpDuotone,
    "solid": DiceIconSolidSharpDuotone,
    "thin": DiceIconThinSharpDuotone,
  },
};

export const DiceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
