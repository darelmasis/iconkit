import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellConciergeIconLight as BellConciergeIconLightClassic, BellConciergeIconRegular as BellConciergeIconRegularClassic, BellConciergeIconSolid as BellConciergeIconSolidClassic, BellConciergeIconThin as BellConciergeIconThinClassic } from "../static/classic/b.js";
import { BellConciergeIconDefault as BellConciergeIconDefaultDuotone, BellConciergeIconLight as BellConciergeIconLightDuotone, BellConciergeIconRegular as BellConciergeIconRegularDuotone, BellConciergeIconThin as BellConciergeIconThinDuotone } from "../static/duotone/b.js";
import { BellConciergeIconLight as BellConciergeIconLightSharp, BellConciergeIconRegular as BellConciergeIconRegularSharp, BellConciergeIconSolid as BellConciergeIconSolidSharp, BellConciergeIconThin as BellConciergeIconThinSharp } from "../static/sharp/b.js";
import { BellConciergeIconLight as BellConciergeIconLightSharpDuotone, BellConciergeIconRegular as BellConciergeIconRegularSharpDuotone, BellConciergeIconSolid as BellConciergeIconSolidSharpDuotone, BellConciergeIconThin as BellConciergeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellConciergeIconLightClassic,
    "regular": BellConciergeIconRegularClassic,
    "solid": BellConciergeIconSolidClassic,
    "thin": BellConciergeIconThinClassic,
  },
  "duotone": {
    "default": BellConciergeIconDefaultDuotone,
    "light": BellConciergeIconLightDuotone,
    "regular": BellConciergeIconRegularDuotone,
    "thin": BellConciergeIconThinDuotone,
  },
  "sharp": {
    "light": BellConciergeIconLightSharp,
    "regular": BellConciergeIconRegularSharp,
    "solid": BellConciergeIconSolidSharp,
    "thin": BellConciergeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellConciergeIconLightSharpDuotone,
    "regular": BellConciergeIconRegularSharpDuotone,
    "solid": BellConciergeIconSolidSharpDuotone,
    "thin": BellConciergeIconThinSharpDuotone,
  },
};

export const BellConciergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
