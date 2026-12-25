import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlRiceIconLight as BowlRiceIconLightClassic, BowlRiceIconRegular as BowlRiceIconRegularClassic, BowlRiceIconSolid as BowlRiceIconSolidClassic, BowlRiceIconThin as BowlRiceIconThinClassic } from "../static/classic/b.js";
import { BowlRiceIconDefault as BowlRiceIconDefaultDuotone, BowlRiceIconLight as BowlRiceIconLightDuotone, BowlRiceIconRegular as BowlRiceIconRegularDuotone, BowlRiceIconThin as BowlRiceIconThinDuotone } from "../static/duotone/b.js";
import { BowlRiceIconLight as BowlRiceIconLightSharp, BowlRiceIconRegular as BowlRiceIconRegularSharp, BowlRiceIconSolid as BowlRiceIconSolidSharp, BowlRiceIconThin as BowlRiceIconThinSharp } from "../static/sharp/b.js";
import { BowlRiceIconLight as BowlRiceIconLightSharpDuotone, BowlRiceIconRegular as BowlRiceIconRegularSharpDuotone, BowlRiceIconSolid as BowlRiceIconSolidSharpDuotone, BowlRiceIconThin as BowlRiceIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlRiceIconLightClassic,
    "regular": BowlRiceIconRegularClassic,
    "solid": BowlRiceIconSolidClassic,
    "thin": BowlRiceIconThinClassic,
  },
  "duotone": {
    "default": BowlRiceIconDefaultDuotone,
    "light": BowlRiceIconLightDuotone,
    "regular": BowlRiceIconRegularDuotone,
    "thin": BowlRiceIconThinDuotone,
  },
  "sharp": {
    "light": BowlRiceIconLightSharp,
    "regular": BowlRiceIconRegularSharp,
    "solid": BowlRiceIconSolidSharp,
    "thin": BowlRiceIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlRiceIconLightSharpDuotone,
    "regular": BowlRiceIconRegularSharpDuotone,
    "solid": BowlRiceIconSolidSharpDuotone,
    "thin": BowlRiceIconThinSharpDuotone,
  },
};

export const BowlRiceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
