import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BibleIconLight as BibleIconLightClassic, BibleIconRegular as BibleIconRegularClassic, BibleIconSolid as BibleIconSolidClassic, BibleIconThin as BibleIconThinClassic } from "../static/classic/b.js";
import { BibleIconDefault as BibleIconDefaultDuotone, BibleIconLight as BibleIconLightDuotone, BibleIconRegular as BibleIconRegularDuotone, BibleIconThin as BibleIconThinDuotone } from "../static/duotone/b.js";
import { BibleIconLight as BibleIconLightSharp, BibleIconRegular as BibleIconRegularSharp, BibleIconSolid as BibleIconSolidSharp, BibleIconThin as BibleIconThinSharp } from "../static/sharp/b.js";
import { BibleIconLight as BibleIconLightSharpDuotone, BibleIconRegular as BibleIconRegularSharpDuotone, BibleIconSolid as BibleIconSolidSharpDuotone, BibleIconThin as BibleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BibleIconLightClassic,
    "regular": BibleIconRegularClassic,
    "solid": BibleIconSolidClassic,
    "thin": BibleIconThinClassic,
  },
  "duotone": {
    "default": BibleIconDefaultDuotone,
    "light": BibleIconLightDuotone,
    "regular": BibleIconRegularDuotone,
    "thin": BibleIconThinDuotone,
  },
  "sharp": {
    "light": BibleIconLightSharp,
    "regular": BibleIconRegularSharp,
    "solid": BibleIconSolidSharp,
    "thin": BibleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BibleIconLightSharpDuotone,
    "regular": BibleIconRegularSharpDuotone,
    "solid": BibleIconSolidSharpDuotone,
    "thin": BibleIconThinSharpDuotone,
  },
};

export const BibleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
