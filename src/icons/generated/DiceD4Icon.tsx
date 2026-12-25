import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceD4IconLight as DiceD4IconLightClassic, DiceD4IconRegular as DiceD4IconRegularClassic, DiceD4IconSolid as DiceD4IconSolidClassic, DiceD4IconThin as DiceD4IconThinClassic } from "../static/classic/d.js";
import { DiceD4IconDefault as DiceD4IconDefaultDuotone, DiceD4IconLight as DiceD4IconLightDuotone, DiceD4IconRegular as DiceD4IconRegularDuotone, DiceD4IconThin as DiceD4IconThinDuotone } from "../static/duotone/d.js";
import { DiceD4IconLight as DiceD4IconLightSharp, DiceD4IconRegular as DiceD4IconRegularSharp, DiceD4IconSolid as DiceD4IconSolidSharp, DiceD4IconThin as DiceD4IconThinSharp } from "../static/sharp/d.js";
import { DiceD4IconLight as DiceD4IconLightSharpDuotone, DiceD4IconRegular as DiceD4IconRegularSharpDuotone, DiceD4IconSolid as DiceD4IconSolidSharpDuotone, DiceD4IconThin as DiceD4IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceD4IconLightClassic,
    "regular": DiceD4IconRegularClassic,
    "solid": DiceD4IconSolidClassic,
    "thin": DiceD4IconThinClassic,
  },
  "duotone": {
    "default": DiceD4IconDefaultDuotone,
    "light": DiceD4IconLightDuotone,
    "regular": DiceD4IconRegularDuotone,
    "thin": DiceD4IconThinDuotone,
  },
  "sharp": {
    "light": DiceD4IconLightSharp,
    "regular": DiceD4IconRegularSharp,
    "solid": DiceD4IconSolidSharp,
    "thin": DiceD4IconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceD4IconLightSharpDuotone,
    "regular": DiceD4IconRegularSharpDuotone,
    "solid": DiceD4IconSolidSharpDuotone,
    "thin": DiceD4IconThinSharpDuotone,
  },
};

export const DiceD4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
