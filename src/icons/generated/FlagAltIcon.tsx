import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlagAltIconLight as FlagAltIconLightClassic, FlagAltIconRegular as FlagAltIconRegularClassic, FlagAltIconSolid as FlagAltIconSolidClassic, FlagAltIconThin as FlagAltIconThinClassic } from "../static/classic/f.js";
import { FlagAltIconDefault as FlagAltIconDefaultDuotone, FlagAltIconLight as FlagAltIconLightDuotone, FlagAltIconRegular as FlagAltIconRegularDuotone, FlagAltIconThin as FlagAltIconThinDuotone } from "../static/duotone/f.js";
import { FlagAltIconLight as FlagAltIconLightSharp, FlagAltIconRegular as FlagAltIconRegularSharp, FlagAltIconSolid as FlagAltIconSolidSharp, FlagAltIconThin as FlagAltIconThinSharp } from "../static/sharp/f.js";
import { FlagAltIconLight as FlagAltIconLightSharpDuotone, FlagAltIconRegular as FlagAltIconRegularSharpDuotone, FlagAltIconSolid as FlagAltIconSolidSharpDuotone, FlagAltIconThin as FlagAltIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlagAltIconLightClassic,
    "regular": FlagAltIconRegularClassic,
    "solid": FlagAltIconSolidClassic,
    "thin": FlagAltIconThinClassic,
  },
  "duotone": {
    "default": FlagAltIconDefaultDuotone,
    "light": FlagAltIconLightDuotone,
    "regular": FlagAltIconRegularDuotone,
    "thin": FlagAltIconThinDuotone,
  },
  "sharp": {
    "light": FlagAltIconLightSharp,
    "regular": FlagAltIconRegularSharp,
    "solid": FlagAltIconSolidSharp,
    "thin": FlagAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlagAltIconLightSharpDuotone,
    "regular": FlagAltIconRegularSharpDuotone,
    "solid": FlagAltIconSolidSharpDuotone,
    "thin": FlagAltIconThinSharpDuotone,
  },
};

export const FlagAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
