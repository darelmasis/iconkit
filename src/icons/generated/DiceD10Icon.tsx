import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceD10IconLight as DiceD10IconLightClassic, DiceD10IconRegular as DiceD10IconRegularClassic, DiceD10IconSolid as DiceD10IconSolidClassic, DiceD10IconThin as DiceD10IconThinClassic } from "../static/classic/d.js";
import { DiceD10IconDefault as DiceD10IconDefaultDuotone, DiceD10IconLight as DiceD10IconLightDuotone, DiceD10IconRegular as DiceD10IconRegularDuotone, DiceD10IconThin as DiceD10IconThinDuotone } from "../static/duotone/d.js";
import { DiceD10IconLight as DiceD10IconLightSharp, DiceD10IconRegular as DiceD10IconRegularSharp, DiceD10IconSolid as DiceD10IconSolidSharp, DiceD10IconThin as DiceD10IconThinSharp } from "../static/sharp/d.js";
import { DiceD10IconLight as DiceD10IconLightSharpDuotone, DiceD10IconRegular as DiceD10IconRegularSharpDuotone, DiceD10IconSolid as DiceD10IconSolidSharpDuotone, DiceD10IconThin as DiceD10IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceD10IconLightClassic,
    "regular": DiceD10IconRegularClassic,
    "solid": DiceD10IconSolidClassic,
    "thin": DiceD10IconThinClassic,
  },
  "duotone": {
    "default": DiceD10IconDefaultDuotone,
    "light": DiceD10IconLightDuotone,
    "regular": DiceD10IconRegularDuotone,
    "thin": DiceD10IconThinDuotone,
  },
  "sharp": {
    "light": DiceD10IconLightSharp,
    "regular": DiceD10IconRegularSharp,
    "solid": DiceD10IconSolidSharp,
    "thin": DiceD10IconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceD10IconLightSharpDuotone,
    "regular": DiceD10IconRegularSharpDuotone,
    "solid": DiceD10IconSolidSharpDuotone,
    "thin": DiceD10IconThinSharpDuotone,
  },
};

export const DiceD10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
