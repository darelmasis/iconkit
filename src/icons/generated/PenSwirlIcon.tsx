import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenSwirlIconLight as PenSwirlIconLightClassic, PenSwirlIconRegular as PenSwirlIconRegularClassic, PenSwirlIconSolid as PenSwirlIconSolidClassic, PenSwirlIconThin as PenSwirlIconThinClassic } from "../static/classic/p.js";
import { PenSwirlIconDefault as PenSwirlIconDefaultDuotone, PenSwirlIconLight as PenSwirlIconLightDuotone, PenSwirlIconRegular as PenSwirlIconRegularDuotone, PenSwirlIconThin as PenSwirlIconThinDuotone } from "../static/duotone/p.js";
import { PenSwirlIconLight as PenSwirlIconLightSharp, PenSwirlIconRegular as PenSwirlIconRegularSharp, PenSwirlIconSolid as PenSwirlIconSolidSharp, PenSwirlIconThin as PenSwirlIconThinSharp } from "../static/sharp/p.js";
import { PenSwirlIconLight as PenSwirlIconLightSharpDuotone, PenSwirlIconRegular as PenSwirlIconRegularSharpDuotone, PenSwirlIconSolid as PenSwirlIconSolidSharpDuotone, PenSwirlIconThin as PenSwirlIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenSwirlIconLightClassic,
    "regular": PenSwirlIconRegularClassic,
    "solid": PenSwirlIconSolidClassic,
    "thin": PenSwirlIconThinClassic,
  },
  "duotone": {
    "default": PenSwirlIconDefaultDuotone,
    "light": PenSwirlIconLightDuotone,
    "regular": PenSwirlIconRegularDuotone,
    "thin": PenSwirlIconThinDuotone,
  },
  "sharp": {
    "light": PenSwirlIconLightSharp,
    "regular": PenSwirlIconRegularSharp,
    "solid": PenSwirlIconSolidSharp,
    "thin": PenSwirlIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenSwirlIconLightSharpDuotone,
    "regular": PenSwirlIconRegularSharpDuotone,
    "solid": PenSwirlIconSolidSharpDuotone,
    "thin": PenSwirlIconThinSharpDuotone,
  },
};

export const PenSwirlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
