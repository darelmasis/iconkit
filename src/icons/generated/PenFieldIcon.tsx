import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenFieldIconLight as PenFieldIconLightClassic, PenFieldIconRegular as PenFieldIconRegularClassic, PenFieldIconSolid as PenFieldIconSolidClassic, PenFieldIconThin as PenFieldIconThinClassic } from "../static/classic/p.js";
import { PenFieldIconDefault as PenFieldIconDefaultDuotone, PenFieldIconLight as PenFieldIconLightDuotone, PenFieldIconRegular as PenFieldIconRegularDuotone, PenFieldIconThin as PenFieldIconThinDuotone } from "../static/duotone/p.js";
import { PenFieldIconLight as PenFieldIconLightSharp, PenFieldIconRegular as PenFieldIconRegularSharp, PenFieldIconSolid as PenFieldIconSolidSharp, PenFieldIconThin as PenFieldIconThinSharp } from "../static/sharp/p.js";
import { PenFieldIconLight as PenFieldIconLightSharpDuotone, PenFieldIconRegular as PenFieldIconRegularSharpDuotone, PenFieldIconSolid as PenFieldIconSolidSharpDuotone, PenFieldIconThin as PenFieldIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenFieldIconLightClassic,
    "regular": PenFieldIconRegularClassic,
    "solid": PenFieldIconSolidClassic,
    "thin": PenFieldIconThinClassic,
  },
  "duotone": {
    "default": PenFieldIconDefaultDuotone,
    "light": PenFieldIconLightDuotone,
    "regular": PenFieldIconRegularDuotone,
    "thin": PenFieldIconThinDuotone,
  },
  "sharp": {
    "light": PenFieldIconLightSharp,
    "regular": PenFieldIconRegularSharp,
    "solid": PenFieldIconSolidSharp,
    "thin": PenFieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenFieldIconLightSharpDuotone,
    "regular": PenFieldIconRegularSharpDuotone,
    "solid": PenFieldIconSolidSharpDuotone,
    "thin": PenFieldIconThinSharpDuotone,
  },
};

export const PenFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
