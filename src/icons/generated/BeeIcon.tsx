import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BeeIconLight as BeeIconLightClassic, BeeIconRegular as BeeIconRegularClassic, BeeIconSolid as BeeIconSolidClassic, BeeIconThin as BeeIconThinClassic } from "../static/classic/b.js";
import { BeeIconDefault as BeeIconDefaultDuotone, BeeIconLight as BeeIconLightDuotone, BeeIconRegular as BeeIconRegularDuotone, BeeIconThin as BeeIconThinDuotone } from "../static/duotone/b.js";
import { BeeIconLight as BeeIconLightSharp, BeeIconRegular as BeeIconRegularSharp, BeeIconSolid as BeeIconSolidSharp, BeeIconThin as BeeIconThinSharp } from "../static/sharp/b.js";
import { BeeIconLight as BeeIconLightSharpDuotone, BeeIconRegular as BeeIconRegularSharpDuotone, BeeIconSolid as BeeIconSolidSharpDuotone, BeeIconThin as BeeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BeeIconLightClassic,
    "regular": BeeIconRegularClassic,
    "solid": BeeIconSolidClassic,
    "thin": BeeIconThinClassic,
  },
  "duotone": {
    "default": BeeIconDefaultDuotone,
    "light": BeeIconLightDuotone,
    "regular": BeeIconRegularDuotone,
    "thin": BeeIconThinDuotone,
  },
  "sharp": {
    "light": BeeIconLightSharp,
    "regular": BeeIconRegularSharp,
    "solid": BeeIconSolidSharp,
    "thin": BeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BeeIconLightSharpDuotone,
    "regular": BeeIconRegularSharpDuotone,
    "solid": BeeIconSolidSharpDuotone,
    "thin": BeeIconThinSharpDuotone,
  },
};

export const BeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
