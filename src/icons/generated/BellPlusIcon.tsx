import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellPlusIconLight as BellPlusIconLightClassic, BellPlusIconRegular as BellPlusIconRegularClassic, BellPlusIconSolid as BellPlusIconSolidClassic, BellPlusIconThin as BellPlusIconThinClassic } from "../static/classic/b.js";
import { BellPlusIconDefault as BellPlusIconDefaultDuotone, BellPlusIconLight as BellPlusIconLightDuotone, BellPlusIconRegular as BellPlusIconRegularDuotone, BellPlusIconThin as BellPlusIconThinDuotone } from "../static/duotone/b.js";
import { BellPlusIconLight as BellPlusIconLightSharp, BellPlusIconRegular as BellPlusIconRegularSharp, BellPlusIconSolid as BellPlusIconSolidSharp, BellPlusIconThin as BellPlusIconThinSharp } from "../static/sharp/b.js";
import { BellPlusIconLight as BellPlusIconLightSharpDuotone, BellPlusIconRegular as BellPlusIconRegularSharpDuotone, BellPlusIconSolid as BellPlusIconSolidSharpDuotone, BellPlusIconThin as BellPlusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellPlusIconLightClassic,
    "regular": BellPlusIconRegularClassic,
    "solid": BellPlusIconSolidClassic,
    "thin": BellPlusIconThinClassic,
  },
  "duotone": {
    "default": BellPlusIconDefaultDuotone,
    "light": BellPlusIconLightDuotone,
    "regular": BellPlusIconRegularDuotone,
    "thin": BellPlusIconThinDuotone,
  },
  "sharp": {
    "light": BellPlusIconLightSharp,
    "regular": BellPlusIconRegularSharp,
    "solid": BellPlusIconSolidSharp,
    "thin": BellPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellPlusIconLightSharpDuotone,
    "regular": BellPlusIconRegularSharpDuotone,
    "solid": BellPlusIconSolidSharpDuotone,
    "thin": BellPlusIconThinSharpDuotone,
  },
};

export const BellPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
