import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShirtLongSleeveIconLight as ShirtLongSleeveIconLightClassic, ShirtLongSleeveIconRegular as ShirtLongSleeveIconRegularClassic, ShirtLongSleeveIconSolid as ShirtLongSleeveIconSolidClassic, ShirtLongSleeveIconThin as ShirtLongSleeveIconThinClassic } from "../static/classic/s.js";
import { ShirtLongSleeveIconDefault as ShirtLongSleeveIconDefaultDuotone, ShirtLongSleeveIconLight as ShirtLongSleeveIconLightDuotone, ShirtLongSleeveIconRegular as ShirtLongSleeveIconRegularDuotone, ShirtLongSleeveIconThin as ShirtLongSleeveIconThinDuotone } from "../static/duotone/s.js";
import { ShirtLongSleeveIconLight as ShirtLongSleeveIconLightSharp, ShirtLongSleeveIconRegular as ShirtLongSleeveIconRegularSharp, ShirtLongSleeveIconSolid as ShirtLongSleeveIconSolidSharp, ShirtLongSleeveIconThin as ShirtLongSleeveIconThinSharp } from "../static/sharp/s.js";
import { ShirtLongSleeveIconLight as ShirtLongSleeveIconLightSharpDuotone, ShirtLongSleeveIconRegular as ShirtLongSleeveIconRegularSharpDuotone, ShirtLongSleeveIconSolid as ShirtLongSleeveIconSolidSharpDuotone, ShirtLongSleeveIconThin as ShirtLongSleeveIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShirtLongSleeveIconLightClassic,
    "regular": ShirtLongSleeveIconRegularClassic,
    "solid": ShirtLongSleeveIconSolidClassic,
    "thin": ShirtLongSleeveIconThinClassic,
  },
  "duotone": {
    "default": ShirtLongSleeveIconDefaultDuotone,
    "light": ShirtLongSleeveIconLightDuotone,
    "regular": ShirtLongSleeveIconRegularDuotone,
    "thin": ShirtLongSleeveIconThinDuotone,
  },
  "sharp": {
    "light": ShirtLongSleeveIconLightSharp,
    "regular": ShirtLongSleeveIconRegularSharp,
    "solid": ShirtLongSleeveIconSolidSharp,
    "thin": ShirtLongSleeveIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShirtLongSleeveIconLightSharpDuotone,
    "regular": ShirtLongSleeveIconRegularSharpDuotone,
    "solid": ShirtLongSleeveIconSolidSharpDuotone,
    "thin": ShirtLongSleeveIconThinSharpDuotone,
  },
};

export const ShirtLongSleeveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
