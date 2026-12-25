import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenCircleIconLight as PenCircleIconLightClassic, PenCircleIconRegular as PenCircleIconRegularClassic, PenCircleIconSolid as PenCircleIconSolidClassic, PenCircleIconThin as PenCircleIconThinClassic } from "../static/classic/p.js";
import { PenCircleIconDefault as PenCircleIconDefaultDuotone, PenCircleIconLight as PenCircleIconLightDuotone, PenCircleIconRegular as PenCircleIconRegularDuotone, PenCircleIconThin as PenCircleIconThinDuotone } from "../static/duotone/p.js";
import { PenCircleIconLight as PenCircleIconLightSharp, PenCircleIconRegular as PenCircleIconRegularSharp, PenCircleIconSolid as PenCircleIconSolidSharp, PenCircleIconThin as PenCircleIconThinSharp } from "../static/sharp/p.js";
import { PenCircleIconLight as PenCircleIconLightSharpDuotone, PenCircleIconRegular as PenCircleIconRegularSharpDuotone, PenCircleIconSolid as PenCircleIconSolidSharpDuotone, PenCircleIconThin as PenCircleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenCircleIconLightClassic,
    "regular": PenCircleIconRegularClassic,
    "solid": PenCircleIconSolidClassic,
    "thin": PenCircleIconThinClassic,
  },
  "duotone": {
    "default": PenCircleIconDefaultDuotone,
    "light": PenCircleIconLightDuotone,
    "regular": PenCircleIconRegularDuotone,
    "thin": PenCircleIconThinDuotone,
  },
  "sharp": {
    "light": PenCircleIconLightSharp,
    "regular": PenCircleIconRegularSharp,
    "solid": PenCircleIconSolidSharp,
    "thin": PenCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenCircleIconLightSharpDuotone,
    "regular": PenCircleIconRegularSharpDuotone,
    "solid": PenCircleIconSolidSharpDuotone,
    "thin": PenCircleIconThinSharpDuotone,
  },
};

export const PenCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
