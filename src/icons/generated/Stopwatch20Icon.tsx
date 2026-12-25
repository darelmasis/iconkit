import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Stopwatch20IconLight as Stopwatch20IconLightClassic, Stopwatch20IconRegular as Stopwatch20IconRegularClassic, Stopwatch20IconSolid as Stopwatch20IconSolidClassic, Stopwatch20IconThin as Stopwatch20IconThinClassic } from "../static/classic/s.js";
import { Stopwatch20IconDefault as Stopwatch20IconDefaultDuotone, Stopwatch20IconLight as Stopwatch20IconLightDuotone, Stopwatch20IconRegular as Stopwatch20IconRegularDuotone, Stopwatch20IconThin as Stopwatch20IconThinDuotone } from "../static/duotone/s.js";
import { Stopwatch20IconLight as Stopwatch20IconLightSharp, Stopwatch20IconRegular as Stopwatch20IconRegularSharp, Stopwatch20IconSolid as Stopwatch20IconSolidSharp, Stopwatch20IconThin as Stopwatch20IconThinSharp } from "../static/sharp/s.js";
import { Stopwatch20IconLight as Stopwatch20IconLightSharpDuotone, Stopwatch20IconRegular as Stopwatch20IconRegularSharpDuotone, Stopwatch20IconSolid as Stopwatch20IconSolidSharpDuotone, Stopwatch20IconThin as Stopwatch20IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Stopwatch20IconLightClassic,
    "regular": Stopwatch20IconRegularClassic,
    "solid": Stopwatch20IconSolidClassic,
    "thin": Stopwatch20IconThinClassic,
  },
  "duotone": {
    "default": Stopwatch20IconDefaultDuotone,
    "light": Stopwatch20IconLightDuotone,
    "regular": Stopwatch20IconRegularDuotone,
    "thin": Stopwatch20IconThinDuotone,
  },
  "sharp": {
    "light": Stopwatch20IconLightSharp,
    "regular": Stopwatch20IconRegularSharp,
    "solid": Stopwatch20IconSolidSharp,
    "thin": Stopwatch20IconThinSharp,
  },
  "sharp-duotone": {
    "light": Stopwatch20IconLightSharpDuotone,
    "regular": Stopwatch20IconRegularSharpDuotone,
    "solid": Stopwatch20IconSolidSharpDuotone,
    "thin": Stopwatch20IconThinSharpDuotone,
  },
};

export const Stopwatch20Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
