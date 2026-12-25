import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SortAscIconLight as SortAscIconLightClassic, SortAscIconRegular as SortAscIconRegularClassic, SortAscIconSolid as SortAscIconSolidClassic, SortAscIconThin as SortAscIconThinClassic } from "../static/classic/s.js";
import { SortAscIconDefault as SortAscIconDefaultDuotone, SortAscIconLight as SortAscIconLightDuotone, SortAscIconRegular as SortAscIconRegularDuotone, SortAscIconThin as SortAscIconThinDuotone } from "../static/duotone/s.js";
import { SortAscIconLight as SortAscIconLightSharp, SortAscIconRegular as SortAscIconRegularSharp, SortAscIconSolid as SortAscIconSolidSharp, SortAscIconThin as SortAscIconThinSharp } from "../static/sharp/s.js";
import { SortAscIconLight as SortAscIconLightSharpDuotone, SortAscIconRegular as SortAscIconRegularSharpDuotone, SortAscIconSolid as SortAscIconSolidSharpDuotone, SortAscIconThin as SortAscIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SortAscIconLightClassic,
    "regular": SortAscIconRegularClassic,
    "solid": SortAscIconSolidClassic,
    "thin": SortAscIconThinClassic,
  },
  "duotone": {
    "default": SortAscIconDefaultDuotone,
    "light": SortAscIconLightDuotone,
    "regular": SortAscIconRegularDuotone,
    "thin": SortAscIconThinDuotone,
  },
  "sharp": {
    "light": SortAscIconLightSharp,
    "regular": SortAscIconRegularSharp,
    "solid": SortAscIconSolidSharp,
    "thin": SortAscIconThinSharp,
  },
  "sharp-duotone": {
    "light": SortAscIconLightSharpDuotone,
    "regular": SortAscIconRegularSharpDuotone,
    "solid": SortAscIconSolidSharpDuotone,
    "thin": SortAscIconThinSharpDuotone,
  },
};

export const SortAscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
