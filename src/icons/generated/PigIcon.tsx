import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PigIconLight as PigIconLightClassic, PigIconRegular as PigIconRegularClassic, PigIconSolid as PigIconSolidClassic, PigIconThin as PigIconThinClassic } from "../static/classic/p.js";
import { PigIconDefault as PigIconDefaultDuotone, PigIconLight as PigIconLightDuotone, PigIconRegular as PigIconRegularDuotone, PigIconThin as PigIconThinDuotone } from "../static/duotone/p.js";
import { PigIconLight as PigIconLightSharp, PigIconRegular as PigIconRegularSharp, PigIconSolid as PigIconSolidSharp, PigIconThin as PigIconThinSharp } from "../static/sharp/p.js";
import { PigIconLight as PigIconLightSharpDuotone, PigIconRegular as PigIconRegularSharpDuotone, PigIconSolid as PigIconSolidSharpDuotone, PigIconThin as PigIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PigIconLightClassic,
    "regular": PigIconRegularClassic,
    "solid": PigIconSolidClassic,
    "thin": PigIconThinClassic,
  },
  "duotone": {
    "default": PigIconDefaultDuotone,
    "light": PigIconLightDuotone,
    "regular": PigIconRegularDuotone,
    "thin": PigIconThinDuotone,
  },
  "sharp": {
    "light": PigIconLightSharp,
    "regular": PigIconRegularSharp,
    "solid": PigIconSolidSharp,
    "thin": PigIconThinSharp,
  },
  "sharp-duotone": {
    "light": PigIconLightSharpDuotone,
    "regular": PigIconRegularSharpDuotone,
    "solid": PigIconSolidSharpDuotone,
    "thin": PigIconThinSharpDuotone,
  },
};

export const PigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
