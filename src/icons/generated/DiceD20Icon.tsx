import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceD20IconLight as DiceD20IconLightClassic, DiceD20IconRegular as DiceD20IconRegularClassic, DiceD20IconSolid as DiceD20IconSolidClassic, DiceD20IconThin as DiceD20IconThinClassic } from "../static/classic/d.js";
import { DiceD20IconDefault as DiceD20IconDefaultDuotone, DiceD20IconLight as DiceD20IconLightDuotone, DiceD20IconRegular as DiceD20IconRegularDuotone, DiceD20IconThin as DiceD20IconThinDuotone } from "../static/duotone/d.js";
import { DiceD20IconLight as DiceD20IconLightSharp, DiceD20IconRegular as DiceD20IconRegularSharp, DiceD20IconSolid as DiceD20IconSolidSharp, DiceD20IconThin as DiceD20IconThinSharp } from "../static/sharp/d.js";
import { DiceD20IconLight as DiceD20IconLightSharpDuotone, DiceD20IconRegular as DiceD20IconRegularSharpDuotone, DiceD20IconSolid as DiceD20IconSolidSharpDuotone, DiceD20IconThin as DiceD20IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceD20IconLightClassic,
    "regular": DiceD20IconRegularClassic,
    "solid": DiceD20IconSolidClassic,
    "thin": DiceD20IconThinClassic,
  },
  "duotone": {
    "default": DiceD20IconDefaultDuotone,
    "light": DiceD20IconLightDuotone,
    "regular": DiceD20IconRegularDuotone,
    "thin": DiceD20IconThinDuotone,
  },
  "sharp": {
    "light": DiceD20IconLightSharp,
    "regular": DiceD20IconRegularSharp,
    "solid": DiceD20IconSolidSharp,
    "thin": DiceD20IconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceD20IconLightSharpDuotone,
    "regular": DiceD20IconRegularSharpDuotone,
    "solid": DiceD20IconSolidSharpDuotone,
    "thin": DiceD20IconThinSharpDuotone,
  },
};

export const DiceD20Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
