import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassPlayIconLight as MagnifyingGlassPlayIconLightClassic, MagnifyingGlassPlayIconRegular as MagnifyingGlassPlayIconRegularClassic, MagnifyingGlassPlayIconSolid as MagnifyingGlassPlayIconSolidClassic, MagnifyingGlassPlayIconThin as MagnifyingGlassPlayIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassPlayIconDefault as MagnifyingGlassPlayIconDefaultDuotone, MagnifyingGlassPlayIconLight as MagnifyingGlassPlayIconLightDuotone, MagnifyingGlassPlayIconRegular as MagnifyingGlassPlayIconRegularDuotone, MagnifyingGlassPlayIconThin as MagnifyingGlassPlayIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassPlayIconLight as MagnifyingGlassPlayIconLightSharp, MagnifyingGlassPlayIconRegular as MagnifyingGlassPlayIconRegularSharp, MagnifyingGlassPlayIconSolid as MagnifyingGlassPlayIconSolidSharp, MagnifyingGlassPlayIconThin as MagnifyingGlassPlayIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassPlayIconLight as MagnifyingGlassPlayIconLightSharpDuotone, MagnifyingGlassPlayIconRegular as MagnifyingGlassPlayIconRegularSharpDuotone, MagnifyingGlassPlayIconSolid as MagnifyingGlassPlayIconSolidSharpDuotone, MagnifyingGlassPlayIconThin as MagnifyingGlassPlayIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassPlayIconLightClassic,
    "regular": MagnifyingGlassPlayIconRegularClassic,
    "solid": MagnifyingGlassPlayIconSolidClassic,
    "thin": MagnifyingGlassPlayIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassPlayIconDefaultDuotone,
    "light": MagnifyingGlassPlayIconLightDuotone,
    "regular": MagnifyingGlassPlayIconRegularDuotone,
    "thin": MagnifyingGlassPlayIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassPlayIconLightSharp,
    "regular": MagnifyingGlassPlayIconRegularSharp,
    "solid": MagnifyingGlassPlayIconSolidSharp,
    "thin": MagnifyingGlassPlayIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassPlayIconLightSharpDuotone,
    "regular": MagnifyingGlassPlayIconRegularSharpDuotone,
    "solid": MagnifyingGlassPlayIconSolidSharpDuotone,
    "thin": MagnifyingGlassPlayIconThinSharpDuotone,
  },
};

export const MagnifyingGlassPlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
