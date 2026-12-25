import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlScoopsIconLight as BowlScoopsIconLightClassic, BowlScoopsIconRegular as BowlScoopsIconRegularClassic, BowlScoopsIconSolid as BowlScoopsIconSolidClassic, BowlScoopsIconThin as BowlScoopsIconThinClassic } from "../static/classic/b.js";
import { BowlScoopsIconDefault as BowlScoopsIconDefaultDuotone, BowlScoopsIconLight as BowlScoopsIconLightDuotone, BowlScoopsIconRegular as BowlScoopsIconRegularDuotone, BowlScoopsIconThin as BowlScoopsIconThinDuotone } from "../static/duotone/b.js";
import { BowlScoopsIconLight as BowlScoopsIconLightSharp, BowlScoopsIconRegular as BowlScoopsIconRegularSharp, BowlScoopsIconSolid as BowlScoopsIconSolidSharp, BowlScoopsIconThin as BowlScoopsIconThinSharp } from "../static/sharp/b.js";
import { BowlScoopsIconLight as BowlScoopsIconLightSharpDuotone, BowlScoopsIconRegular as BowlScoopsIconRegularSharpDuotone, BowlScoopsIconSolid as BowlScoopsIconSolidSharpDuotone, BowlScoopsIconThin as BowlScoopsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlScoopsIconLightClassic,
    "regular": BowlScoopsIconRegularClassic,
    "solid": BowlScoopsIconSolidClassic,
    "thin": BowlScoopsIconThinClassic,
  },
  "duotone": {
    "default": BowlScoopsIconDefaultDuotone,
    "light": BowlScoopsIconLightDuotone,
    "regular": BowlScoopsIconRegularDuotone,
    "thin": BowlScoopsIconThinDuotone,
  },
  "sharp": {
    "light": BowlScoopsIconLightSharp,
    "regular": BowlScoopsIconRegularSharp,
    "solid": BowlScoopsIconSolidSharp,
    "thin": BowlScoopsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlScoopsIconLightSharpDuotone,
    "regular": BowlScoopsIconRegularSharpDuotone,
    "solid": BowlScoopsIconSolidSharpDuotone,
    "thin": BowlScoopsIconThinSharpDuotone,
  },
};

export const BowlScoopsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
