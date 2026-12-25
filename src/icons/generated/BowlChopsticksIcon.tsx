import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlChopsticksIconLight as BowlChopsticksIconLightClassic, BowlChopsticksIconRegular as BowlChopsticksIconRegularClassic, BowlChopsticksIconSolid as BowlChopsticksIconSolidClassic, BowlChopsticksIconThin as BowlChopsticksIconThinClassic } from "../static/classic/b.js";
import { BowlChopsticksIconDefault as BowlChopsticksIconDefaultDuotone, BowlChopsticksIconLight as BowlChopsticksIconLightDuotone, BowlChopsticksIconRegular as BowlChopsticksIconRegularDuotone, BowlChopsticksIconThin as BowlChopsticksIconThinDuotone } from "../static/duotone/b.js";
import { BowlChopsticksIconLight as BowlChopsticksIconLightSharp, BowlChopsticksIconRegular as BowlChopsticksIconRegularSharp, BowlChopsticksIconSolid as BowlChopsticksIconSolidSharp, BowlChopsticksIconThin as BowlChopsticksIconThinSharp } from "../static/sharp/b.js";
import { BowlChopsticksIconLight as BowlChopsticksIconLightSharpDuotone, BowlChopsticksIconRegular as BowlChopsticksIconRegularSharpDuotone, BowlChopsticksIconSolid as BowlChopsticksIconSolidSharpDuotone, BowlChopsticksIconThin as BowlChopsticksIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlChopsticksIconLightClassic,
    "regular": BowlChopsticksIconRegularClassic,
    "solid": BowlChopsticksIconSolidClassic,
    "thin": BowlChopsticksIconThinClassic,
  },
  "duotone": {
    "default": BowlChopsticksIconDefaultDuotone,
    "light": BowlChopsticksIconLightDuotone,
    "regular": BowlChopsticksIconRegularDuotone,
    "thin": BowlChopsticksIconThinDuotone,
  },
  "sharp": {
    "light": BowlChopsticksIconLightSharp,
    "regular": BowlChopsticksIconRegularSharp,
    "solid": BowlChopsticksIconSolidSharp,
    "thin": BowlChopsticksIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlChopsticksIconLightSharpDuotone,
    "regular": BowlChopsticksIconRegularSharpDuotone,
    "solid": BowlChopsticksIconSolidSharpDuotone,
    "thin": BowlChopsticksIconThinSharpDuotone,
  },
};

export const BowlChopsticksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
