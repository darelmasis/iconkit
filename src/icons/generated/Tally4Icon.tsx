import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Tally4IconLight as Tally4IconLightClassic, Tally4IconRegular as Tally4IconRegularClassic, Tally4IconSolid as Tally4IconSolidClassic, Tally4IconThin as Tally4IconThinClassic } from "../static/classic/t.js";
import { Tally4IconDefault as Tally4IconDefaultDuotone, Tally4IconLight as Tally4IconLightDuotone, Tally4IconRegular as Tally4IconRegularDuotone, Tally4IconThin as Tally4IconThinDuotone } from "../static/duotone/t.js";
import { Tally4IconLight as Tally4IconLightSharp, Tally4IconRegular as Tally4IconRegularSharp, Tally4IconSolid as Tally4IconSolidSharp, Tally4IconThin as Tally4IconThinSharp } from "../static/sharp/t.js";
import { Tally4IconLight as Tally4IconLightSharpDuotone, Tally4IconRegular as Tally4IconRegularSharpDuotone, Tally4IconSolid as Tally4IconSolidSharpDuotone, Tally4IconThin as Tally4IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Tally4IconLightClassic,
    "regular": Tally4IconRegularClassic,
    "solid": Tally4IconSolidClassic,
    "thin": Tally4IconThinClassic,
  },
  "duotone": {
    "default": Tally4IconDefaultDuotone,
    "light": Tally4IconLightDuotone,
    "regular": Tally4IconRegularDuotone,
    "thin": Tally4IconThinDuotone,
  },
  "sharp": {
    "light": Tally4IconLightSharp,
    "regular": Tally4IconRegularSharp,
    "solid": Tally4IconSolidSharp,
    "thin": Tally4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Tally4IconLightSharpDuotone,
    "regular": Tally4IconRegularSharpDuotone,
    "solid": Tally4IconSolidSharpDuotone,
    "thin": Tally4IconThinSharpDuotone,
  },
};

export const Tally4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
