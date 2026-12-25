import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassMusicIconLight as MagnifyingGlassMusicIconLightClassic, MagnifyingGlassMusicIconRegular as MagnifyingGlassMusicIconRegularClassic, MagnifyingGlassMusicIconSolid as MagnifyingGlassMusicIconSolidClassic, MagnifyingGlassMusicIconThin as MagnifyingGlassMusicIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassMusicIconDefault as MagnifyingGlassMusicIconDefaultDuotone, MagnifyingGlassMusicIconLight as MagnifyingGlassMusicIconLightDuotone, MagnifyingGlassMusicIconRegular as MagnifyingGlassMusicIconRegularDuotone, MagnifyingGlassMusicIconThin as MagnifyingGlassMusicIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassMusicIconLight as MagnifyingGlassMusicIconLightSharp, MagnifyingGlassMusicIconRegular as MagnifyingGlassMusicIconRegularSharp, MagnifyingGlassMusicIconSolid as MagnifyingGlassMusicIconSolidSharp, MagnifyingGlassMusicIconThin as MagnifyingGlassMusicIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassMusicIconLight as MagnifyingGlassMusicIconLightSharpDuotone, MagnifyingGlassMusicIconRegular as MagnifyingGlassMusicIconRegularSharpDuotone, MagnifyingGlassMusicIconSolid as MagnifyingGlassMusicIconSolidSharpDuotone, MagnifyingGlassMusicIconThin as MagnifyingGlassMusicIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassMusicIconLightClassic,
    "regular": MagnifyingGlassMusicIconRegularClassic,
    "solid": MagnifyingGlassMusicIconSolidClassic,
    "thin": MagnifyingGlassMusicIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassMusicIconDefaultDuotone,
    "light": MagnifyingGlassMusicIconLightDuotone,
    "regular": MagnifyingGlassMusicIconRegularDuotone,
    "thin": MagnifyingGlassMusicIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassMusicIconLightSharp,
    "regular": MagnifyingGlassMusicIconRegularSharp,
    "solid": MagnifyingGlassMusicIconSolidSharp,
    "thin": MagnifyingGlassMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassMusicIconLightSharpDuotone,
    "regular": MagnifyingGlassMusicIconRegularSharpDuotone,
    "solid": MagnifyingGlassMusicIconSolidSharpDuotone,
    "thin": MagnifyingGlassMusicIconThinSharpDuotone,
  },
};

export const MagnifyingGlassMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
