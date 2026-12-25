import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceD8IconLight as DiceD8IconLightClassic, DiceD8IconRegular as DiceD8IconRegularClassic, DiceD8IconSolid as DiceD8IconSolidClassic, DiceD8IconThin as DiceD8IconThinClassic } from "../static/classic/d.js";
import { DiceD8IconDefault as DiceD8IconDefaultDuotone, DiceD8IconLight as DiceD8IconLightDuotone, DiceD8IconRegular as DiceD8IconRegularDuotone, DiceD8IconThin as DiceD8IconThinDuotone } from "../static/duotone/d.js";
import { DiceD8IconLight as DiceD8IconLightSharp, DiceD8IconRegular as DiceD8IconRegularSharp, DiceD8IconSolid as DiceD8IconSolidSharp, DiceD8IconThin as DiceD8IconThinSharp } from "../static/sharp/d.js";
import { DiceD8IconLight as DiceD8IconLightSharpDuotone, DiceD8IconRegular as DiceD8IconRegularSharpDuotone, DiceD8IconSolid as DiceD8IconSolidSharpDuotone, DiceD8IconThin as DiceD8IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceD8IconLightClassic,
    "regular": DiceD8IconRegularClassic,
    "solid": DiceD8IconSolidClassic,
    "thin": DiceD8IconThinClassic,
  },
  "duotone": {
    "default": DiceD8IconDefaultDuotone,
    "light": DiceD8IconLightDuotone,
    "regular": DiceD8IconRegularDuotone,
    "thin": DiceD8IconThinDuotone,
  },
  "sharp": {
    "light": DiceD8IconLightSharp,
    "regular": DiceD8IconRegularSharp,
    "solid": DiceD8IconSolidSharp,
    "thin": DiceD8IconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceD8IconLightSharpDuotone,
    "regular": DiceD8IconRegularSharpDuotone,
    "solid": DiceD8IconSolidSharpDuotone,
    "thin": DiceD8IconThinSharpDuotone,
  },
};

export const DiceD8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
