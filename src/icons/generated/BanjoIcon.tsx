import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BanjoIconLight as BanjoIconLightClassic, BanjoIconRegular as BanjoIconRegularClassic, BanjoIconSolid as BanjoIconSolidClassic, BanjoIconThin as BanjoIconThinClassic } from "../static/classic/b.js";
import { BanjoIconDefault as BanjoIconDefaultDuotone, BanjoIconLight as BanjoIconLightDuotone, BanjoIconRegular as BanjoIconRegularDuotone, BanjoIconThin as BanjoIconThinDuotone } from "../static/duotone/b.js";
import { BanjoIconLight as BanjoIconLightSharp, BanjoIconRegular as BanjoIconRegularSharp, BanjoIconSolid as BanjoIconSolidSharp, BanjoIconThin as BanjoIconThinSharp } from "../static/sharp/b.js";
import { BanjoIconLight as BanjoIconLightSharpDuotone, BanjoIconRegular as BanjoIconRegularSharpDuotone, BanjoIconSolid as BanjoIconSolidSharpDuotone, BanjoIconThin as BanjoIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BanjoIconLightClassic,
    "regular": BanjoIconRegularClassic,
    "solid": BanjoIconSolidClassic,
    "thin": BanjoIconThinClassic,
  },
  "duotone": {
    "default": BanjoIconDefaultDuotone,
    "light": BanjoIconLightDuotone,
    "regular": BanjoIconRegularDuotone,
    "thin": BanjoIconThinDuotone,
  },
  "sharp": {
    "light": BanjoIconLightSharp,
    "regular": BanjoIconRegularSharp,
    "solid": BanjoIconSolidSharp,
    "thin": BanjoIconThinSharp,
  },
  "sharp-duotone": {
    "light": BanjoIconLightSharpDuotone,
    "regular": BanjoIconRegularSharpDuotone,
    "solid": BanjoIconSolidSharpDuotone,
    "thin": BanjoIconThinSharpDuotone,
  },
};

export const BanjoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
