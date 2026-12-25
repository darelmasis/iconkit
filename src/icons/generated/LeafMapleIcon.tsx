import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeafMapleIconLight as LeafMapleIconLightClassic, LeafMapleIconRegular as LeafMapleIconRegularClassic, LeafMapleIconSolid as LeafMapleIconSolidClassic, LeafMapleIconThin as LeafMapleIconThinClassic } from "../static/classic/l.js";
import { LeafMapleIconDefault as LeafMapleIconDefaultDuotone, LeafMapleIconLight as LeafMapleIconLightDuotone, LeafMapleIconRegular as LeafMapleIconRegularDuotone, LeafMapleIconThin as LeafMapleIconThinDuotone } from "../static/duotone/l.js";
import { LeafMapleIconLight as LeafMapleIconLightSharp, LeafMapleIconRegular as LeafMapleIconRegularSharp, LeafMapleIconSolid as LeafMapleIconSolidSharp, LeafMapleIconThin as LeafMapleIconThinSharp } from "../static/sharp/l.js";
import { LeafMapleIconLight as LeafMapleIconLightSharpDuotone, LeafMapleIconRegular as LeafMapleIconRegularSharpDuotone, LeafMapleIconSolid as LeafMapleIconSolidSharpDuotone, LeafMapleIconThin as LeafMapleIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeafMapleIconLightClassic,
    "regular": LeafMapleIconRegularClassic,
    "solid": LeafMapleIconSolidClassic,
    "thin": LeafMapleIconThinClassic,
  },
  "duotone": {
    "default": LeafMapleIconDefaultDuotone,
    "light": LeafMapleIconLightDuotone,
    "regular": LeafMapleIconRegularDuotone,
    "thin": LeafMapleIconThinDuotone,
  },
  "sharp": {
    "light": LeafMapleIconLightSharp,
    "regular": LeafMapleIconRegularSharp,
    "solid": LeafMapleIconSolidSharp,
    "thin": LeafMapleIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeafMapleIconLightSharpDuotone,
    "regular": LeafMapleIconRegularSharpDuotone,
    "solid": LeafMapleIconSolidSharpDuotone,
    "thin": LeafMapleIconThinSharpDuotone,
  },
};

export const LeafMapleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
