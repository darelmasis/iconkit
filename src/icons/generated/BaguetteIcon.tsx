import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BaguetteIconLight as BaguetteIconLightClassic, BaguetteIconRegular as BaguetteIconRegularClassic, BaguetteIconSolid as BaguetteIconSolidClassic, BaguetteIconThin as BaguetteIconThinClassic } from "../static/classic/b.js";
import { BaguetteIconDefault as BaguetteIconDefaultDuotone, BaguetteIconLight as BaguetteIconLightDuotone, BaguetteIconRegular as BaguetteIconRegularDuotone, BaguetteIconThin as BaguetteIconThinDuotone } from "../static/duotone/b.js";
import { BaguetteIconLight as BaguetteIconLightSharp, BaguetteIconRegular as BaguetteIconRegularSharp, BaguetteIconSolid as BaguetteIconSolidSharp, BaguetteIconThin as BaguetteIconThinSharp } from "../static/sharp/b.js";
import { BaguetteIconLight as BaguetteIconLightSharpDuotone, BaguetteIconRegular as BaguetteIconRegularSharpDuotone, BaguetteIconSolid as BaguetteIconSolidSharpDuotone, BaguetteIconThin as BaguetteIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BaguetteIconLightClassic,
    "regular": BaguetteIconRegularClassic,
    "solid": BaguetteIconSolidClassic,
    "thin": BaguetteIconThinClassic,
  },
  "duotone": {
    "default": BaguetteIconDefaultDuotone,
    "light": BaguetteIconLightDuotone,
    "regular": BaguetteIconRegularDuotone,
    "thin": BaguetteIconThinDuotone,
  },
  "sharp": {
    "light": BaguetteIconLightSharp,
    "regular": BaguetteIconRegularSharp,
    "solid": BaguetteIconSolidSharp,
    "thin": BaguetteIconThinSharp,
  },
  "sharp-duotone": {
    "light": BaguetteIconLightSharpDuotone,
    "regular": BaguetteIconRegularSharpDuotone,
    "solid": BaguetteIconSolidSharpDuotone,
    "thin": BaguetteIconThinSharpDuotone,
  },
};

export const BaguetteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
