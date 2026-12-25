import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxMagnifyingGlassIconLight as BoxMagnifyingGlassIconLightClassic, BoxMagnifyingGlassIconRegular as BoxMagnifyingGlassIconRegularClassic, BoxMagnifyingGlassIconSolid as BoxMagnifyingGlassIconSolidClassic, BoxMagnifyingGlassIconThin as BoxMagnifyingGlassIconThinClassic } from "../static/classic/b.js";
import { BoxMagnifyingGlassIconDefault as BoxMagnifyingGlassIconDefaultDuotone, BoxMagnifyingGlassIconLight as BoxMagnifyingGlassIconLightDuotone, BoxMagnifyingGlassIconRegular as BoxMagnifyingGlassIconRegularDuotone, BoxMagnifyingGlassIconThin as BoxMagnifyingGlassIconThinDuotone } from "../static/duotone/b.js";
import { BoxMagnifyingGlassIconLight as BoxMagnifyingGlassIconLightSharp, BoxMagnifyingGlassIconRegular as BoxMagnifyingGlassIconRegularSharp, BoxMagnifyingGlassIconSolid as BoxMagnifyingGlassIconSolidSharp, BoxMagnifyingGlassIconThin as BoxMagnifyingGlassIconThinSharp } from "../static/sharp/b.js";
import { BoxMagnifyingGlassIconLight as BoxMagnifyingGlassIconLightSharpDuotone, BoxMagnifyingGlassIconRegular as BoxMagnifyingGlassIconRegularSharpDuotone, BoxMagnifyingGlassIconSolid as BoxMagnifyingGlassIconSolidSharpDuotone, BoxMagnifyingGlassIconThin as BoxMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxMagnifyingGlassIconLightClassic,
    "regular": BoxMagnifyingGlassIconRegularClassic,
    "solid": BoxMagnifyingGlassIconSolidClassic,
    "thin": BoxMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": BoxMagnifyingGlassIconDefaultDuotone,
    "light": BoxMagnifyingGlassIconLightDuotone,
    "regular": BoxMagnifyingGlassIconRegularDuotone,
    "thin": BoxMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": BoxMagnifyingGlassIconLightSharp,
    "regular": BoxMagnifyingGlassIconRegularSharp,
    "solid": BoxMagnifyingGlassIconSolidSharp,
    "thin": BoxMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxMagnifyingGlassIconLightSharpDuotone,
    "regular": BoxMagnifyingGlassIconRegularSharpDuotone,
    "solid": BoxMagnifyingGlassIconSolidSharpDuotone,
    "thin": BoxMagnifyingGlassIconThinSharpDuotone,
  },
};

export const BoxMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
