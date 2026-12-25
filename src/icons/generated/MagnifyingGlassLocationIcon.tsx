import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassLocationIconLight as MagnifyingGlassLocationIconLightClassic, MagnifyingGlassLocationIconRegular as MagnifyingGlassLocationIconRegularClassic, MagnifyingGlassLocationIconSolid as MagnifyingGlassLocationIconSolidClassic, MagnifyingGlassLocationIconThin as MagnifyingGlassLocationIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassLocationIconDefault as MagnifyingGlassLocationIconDefaultDuotone, MagnifyingGlassLocationIconLight as MagnifyingGlassLocationIconLightDuotone, MagnifyingGlassLocationIconRegular as MagnifyingGlassLocationIconRegularDuotone, MagnifyingGlassLocationIconThin as MagnifyingGlassLocationIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassLocationIconLight as MagnifyingGlassLocationIconLightSharp, MagnifyingGlassLocationIconRegular as MagnifyingGlassLocationIconRegularSharp, MagnifyingGlassLocationIconSolid as MagnifyingGlassLocationIconSolidSharp, MagnifyingGlassLocationIconThin as MagnifyingGlassLocationIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassLocationIconLight as MagnifyingGlassLocationIconLightSharpDuotone, MagnifyingGlassLocationIconRegular as MagnifyingGlassLocationIconRegularSharpDuotone, MagnifyingGlassLocationIconSolid as MagnifyingGlassLocationIconSolidSharpDuotone, MagnifyingGlassLocationIconThin as MagnifyingGlassLocationIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassLocationIconLightClassic,
    "regular": MagnifyingGlassLocationIconRegularClassic,
    "solid": MagnifyingGlassLocationIconSolidClassic,
    "thin": MagnifyingGlassLocationIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassLocationIconDefaultDuotone,
    "light": MagnifyingGlassLocationIconLightDuotone,
    "regular": MagnifyingGlassLocationIconRegularDuotone,
    "thin": MagnifyingGlassLocationIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassLocationIconLightSharp,
    "regular": MagnifyingGlassLocationIconRegularSharp,
    "solid": MagnifyingGlassLocationIconSolidSharp,
    "thin": MagnifyingGlassLocationIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassLocationIconLightSharpDuotone,
    "regular": MagnifyingGlassLocationIconRegularSharpDuotone,
    "solid": MagnifyingGlassLocationIconSolidSharpDuotone,
    "thin": MagnifyingGlassLocationIconThinSharpDuotone,
  },
};

export const MagnifyingGlassLocationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
