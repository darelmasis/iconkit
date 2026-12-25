import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceD12IconLight as DiceD12IconLightClassic, DiceD12IconRegular as DiceD12IconRegularClassic, DiceD12IconSolid as DiceD12IconSolidClassic, DiceD12IconThin as DiceD12IconThinClassic } from "../static/classic/d.js";
import { DiceD12IconDefault as DiceD12IconDefaultDuotone, DiceD12IconLight as DiceD12IconLightDuotone, DiceD12IconRegular as DiceD12IconRegularDuotone, DiceD12IconThin as DiceD12IconThinDuotone } from "../static/duotone/d.js";
import { DiceD12IconLight as DiceD12IconLightSharp, DiceD12IconRegular as DiceD12IconRegularSharp, DiceD12IconSolid as DiceD12IconSolidSharp, DiceD12IconThin as DiceD12IconThinSharp } from "../static/sharp/d.js";
import { DiceD12IconLight as DiceD12IconLightSharpDuotone, DiceD12IconRegular as DiceD12IconRegularSharpDuotone, DiceD12IconSolid as DiceD12IconSolidSharpDuotone, DiceD12IconThin as DiceD12IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceD12IconLightClassic,
    "regular": DiceD12IconRegularClassic,
    "solid": DiceD12IconSolidClassic,
    "thin": DiceD12IconThinClassic,
  },
  "duotone": {
    "default": DiceD12IconDefaultDuotone,
    "light": DiceD12IconLightDuotone,
    "regular": DiceD12IconRegularDuotone,
    "thin": DiceD12IconThinDuotone,
  },
  "sharp": {
    "light": DiceD12IconLightSharp,
    "regular": DiceD12IconRegularSharp,
    "solid": DiceD12IconSolidSharp,
    "thin": DiceD12IconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceD12IconLightSharpDuotone,
    "regular": DiceD12IconRegularSharpDuotone,
    "solid": DiceD12IconSolidSharpDuotone,
    "thin": DiceD12IconThinSharpDuotone,
  },
};

export const DiceD12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
