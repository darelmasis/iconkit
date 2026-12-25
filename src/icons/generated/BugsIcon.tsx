import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BugsIconLight as BugsIconLightClassic, BugsIconRegular as BugsIconRegularClassic, BugsIconSolid as BugsIconSolidClassic, BugsIconThin as BugsIconThinClassic } from "../static/classic/b.js";
import { BugsIconDefault as BugsIconDefaultDuotone, BugsIconLight as BugsIconLightDuotone, BugsIconRegular as BugsIconRegularDuotone, BugsIconThin as BugsIconThinDuotone } from "../static/duotone/b.js";
import { BugsIconLight as BugsIconLightSharp, BugsIconRegular as BugsIconRegularSharp, BugsIconSolid as BugsIconSolidSharp, BugsIconThin as BugsIconThinSharp } from "../static/sharp/b.js";
import { BugsIconLight as BugsIconLightSharpDuotone, BugsIconRegular as BugsIconRegularSharpDuotone, BugsIconSolid as BugsIconSolidSharpDuotone, BugsIconThin as BugsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BugsIconLightClassic,
    "regular": BugsIconRegularClassic,
    "solid": BugsIconSolidClassic,
    "thin": BugsIconThinClassic,
  },
  "duotone": {
    "default": BugsIconDefaultDuotone,
    "light": BugsIconLightDuotone,
    "regular": BugsIconRegularDuotone,
    "thin": BugsIconThinDuotone,
  },
  "sharp": {
    "light": BugsIconLightSharp,
    "regular": BugsIconRegularSharp,
    "solid": BugsIconSolidSharp,
    "thin": BugsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BugsIconLightSharpDuotone,
    "regular": BugsIconRegularSharpDuotone,
    "solid": BugsIconSolidSharpDuotone,
    "thin": BugsIconThinSharpDuotone,
  },
};

export const BugsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
