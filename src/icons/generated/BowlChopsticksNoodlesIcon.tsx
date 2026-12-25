import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlChopsticksNoodlesIconLight as BowlChopsticksNoodlesIconLightClassic, BowlChopsticksNoodlesIconRegular as BowlChopsticksNoodlesIconRegularClassic, BowlChopsticksNoodlesIconSolid as BowlChopsticksNoodlesIconSolidClassic, BowlChopsticksNoodlesIconThin as BowlChopsticksNoodlesIconThinClassic } from "../static/classic/b.js";
import { BowlChopsticksNoodlesIconDefault as BowlChopsticksNoodlesIconDefaultDuotone, BowlChopsticksNoodlesIconLight as BowlChopsticksNoodlesIconLightDuotone, BowlChopsticksNoodlesIconRegular as BowlChopsticksNoodlesIconRegularDuotone, BowlChopsticksNoodlesIconThin as BowlChopsticksNoodlesIconThinDuotone } from "../static/duotone/b.js";
import { BowlChopsticksNoodlesIconLight as BowlChopsticksNoodlesIconLightSharp, BowlChopsticksNoodlesIconRegular as BowlChopsticksNoodlesIconRegularSharp, BowlChopsticksNoodlesIconSolid as BowlChopsticksNoodlesIconSolidSharp, BowlChopsticksNoodlesIconThin as BowlChopsticksNoodlesIconThinSharp } from "../static/sharp/b.js";
import { BowlChopsticksNoodlesIconLight as BowlChopsticksNoodlesIconLightSharpDuotone, BowlChopsticksNoodlesIconRegular as BowlChopsticksNoodlesIconRegularSharpDuotone, BowlChopsticksNoodlesIconSolid as BowlChopsticksNoodlesIconSolidSharpDuotone, BowlChopsticksNoodlesIconThin as BowlChopsticksNoodlesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlChopsticksNoodlesIconLightClassic,
    "regular": BowlChopsticksNoodlesIconRegularClassic,
    "solid": BowlChopsticksNoodlesIconSolidClassic,
    "thin": BowlChopsticksNoodlesIconThinClassic,
  },
  "duotone": {
    "default": BowlChopsticksNoodlesIconDefaultDuotone,
    "light": BowlChopsticksNoodlesIconLightDuotone,
    "regular": BowlChopsticksNoodlesIconRegularDuotone,
    "thin": BowlChopsticksNoodlesIconThinDuotone,
  },
  "sharp": {
    "light": BowlChopsticksNoodlesIconLightSharp,
    "regular": BowlChopsticksNoodlesIconRegularSharp,
    "solid": BowlChopsticksNoodlesIconSolidSharp,
    "thin": BowlChopsticksNoodlesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlChopsticksNoodlesIconLightSharpDuotone,
    "regular": BowlChopsticksNoodlesIconRegularSharpDuotone,
    "solid": BowlChopsticksNoodlesIconSolidSharpDuotone,
    "thin": BowlChopsticksNoodlesIconThinSharpDuotone,
  },
};

export const BowlChopsticksNoodlesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
