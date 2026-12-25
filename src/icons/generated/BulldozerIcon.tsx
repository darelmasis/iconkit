import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BulldozerIconLight as BulldozerIconLightClassic, BulldozerIconRegular as BulldozerIconRegularClassic, BulldozerIconSolid as BulldozerIconSolidClassic, BulldozerIconThin as BulldozerIconThinClassic } from "../static/classic/b.js";
import { BulldozerIconDefault as BulldozerIconDefaultDuotone, BulldozerIconLight as BulldozerIconLightDuotone, BulldozerIconRegular as BulldozerIconRegularDuotone, BulldozerIconThin as BulldozerIconThinDuotone } from "../static/duotone/b.js";
import { BulldozerIconLight as BulldozerIconLightSharp, BulldozerIconRegular as BulldozerIconRegularSharp, BulldozerIconSolid as BulldozerIconSolidSharp, BulldozerIconThin as BulldozerIconThinSharp } from "../static/sharp/b.js";
import { BulldozerIconLight as BulldozerIconLightSharpDuotone, BulldozerIconRegular as BulldozerIconRegularSharpDuotone, BulldozerIconSolid as BulldozerIconSolidSharpDuotone, BulldozerIconThin as BulldozerIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BulldozerIconLightClassic,
    "regular": BulldozerIconRegularClassic,
    "solid": BulldozerIconSolidClassic,
    "thin": BulldozerIconThinClassic,
  },
  "duotone": {
    "default": BulldozerIconDefaultDuotone,
    "light": BulldozerIconLightDuotone,
    "regular": BulldozerIconRegularDuotone,
    "thin": BulldozerIconThinDuotone,
  },
  "sharp": {
    "light": BulldozerIconLightSharp,
    "regular": BulldozerIconRegularSharp,
    "solid": BulldozerIconSolidSharp,
    "thin": BulldozerIconThinSharp,
  },
  "sharp-duotone": {
    "light": BulldozerIconLightSharpDuotone,
    "regular": BulldozerIconRegularSharpDuotone,
    "solid": BulldozerIconSolidSharpDuotone,
    "thin": BulldozerIconThinSharpDuotone,
  },
};

export const BulldozerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
