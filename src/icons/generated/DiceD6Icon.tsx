import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceD6IconLight as DiceD6IconLightClassic, DiceD6IconRegular as DiceD6IconRegularClassic, DiceD6IconSolid as DiceD6IconSolidClassic, DiceD6IconThin as DiceD6IconThinClassic } from "../static/classic/d.js";
import { DiceD6IconDefault as DiceD6IconDefaultDuotone, DiceD6IconLight as DiceD6IconLightDuotone, DiceD6IconRegular as DiceD6IconRegularDuotone, DiceD6IconThin as DiceD6IconThinDuotone } from "../static/duotone/d.js";
import { DiceD6IconLight as DiceD6IconLightSharp, DiceD6IconRegular as DiceD6IconRegularSharp, DiceD6IconSolid as DiceD6IconSolidSharp, DiceD6IconThin as DiceD6IconThinSharp } from "../static/sharp/d.js";
import { DiceD6IconLight as DiceD6IconLightSharpDuotone, DiceD6IconRegular as DiceD6IconRegularSharpDuotone, DiceD6IconSolid as DiceD6IconSolidSharpDuotone, DiceD6IconThin as DiceD6IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceD6IconLightClassic,
    "regular": DiceD6IconRegularClassic,
    "solid": DiceD6IconSolidClassic,
    "thin": DiceD6IconThinClassic,
  },
  "duotone": {
    "default": DiceD6IconDefaultDuotone,
    "light": DiceD6IconLightDuotone,
    "regular": DiceD6IconRegularDuotone,
    "thin": DiceD6IconThinDuotone,
  },
  "sharp": {
    "light": DiceD6IconLightSharp,
    "regular": DiceD6IconRegularSharp,
    "solid": DiceD6IconSolidSharp,
    "thin": DiceD6IconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceD6IconLightSharpDuotone,
    "regular": DiceD6IconRegularSharpDuotone,
    "solid": DiceD6IconSolidSharpDuotone,
    "thin": DiceD6IconThinSharpDuotone,
  },
};

export const DiceD6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
