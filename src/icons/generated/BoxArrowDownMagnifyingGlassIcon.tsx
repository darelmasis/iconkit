import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxArrowDownMagnifyingGlassIconLight as BoxArrowDownMagnifyingGlassIconLightClassic, BoxArrowDownMagnifyingGlassIconRegular as BoxArrowDownMagnifyingGlassIconRegularClassic, BoxArrowDownMagnifyingGlassIconSolid as BoxArrowDownMagnifyingGlassIconSolidClassic, BoxArrowDownMagnifyingGlassIconThin as BoxArrowDownMagnifyingGlassIconThinClassic } from "../static/classic/b.js";
import { BoxArrowDownMagnifyingGlassIconDefault as BoxArrowDownMagnifyingGlassIconDefaultDuotone, BoxArrowDownMagnifyingGlassIconLight as BoxArrowDownMagnifyingGlassIconLightDuotone, BoxArrowDownMagnifyingGlassIconRegular as BoxArrowDownMagnifyingGlassIconRegularDuotone, BoxArrowDownMagnifyingGlassIconThin as BoxArrowDownMagnifyingGlassIconThinDuotone } from "../static/duotone/b.js";
import { BoxArrowDownMagnifyingGlassIconLight as BoxArrowDownMagnifyingGlassIconLightSharp, BoxArrowDownMagnifyingGlassIconRegular as BoxArrowDownMagnifyingGlassIconRegularSharp, BoxArrowDownMagnifyingGlassIconSolid as BoxArrowDownMagnifyingGlassIconSolidSharp, BoxArrowDownMagnifyingGlassIconThin as BoxArrowDownMagnifyingGlassIconThinSharp } from "../static/sharp/b.js";
import { BoxArrowDownMagnifyingGlassIconLight as BoxArrowDownMagnifyingGlassIconLightSharpDuotone, BoxArrowDownMagnifyingGlassIconRegular as BoxArrowDownMagnifyingGlassIconRegularSharpDuotone, BoxArrowDownMagnifyingGlassIconSolid as BoxArrowDownMagnifyingGlassIconSolidSharpDuotone, BoxArrowDownMagnifyingGlassIconThin as BoxArrowDownMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxArrowDownMagnifyingGlassIconLightClassic,
    "regular": BoxArrowDownMagnifyingGlassIconRegularClassic,
    "solid": BoxArrowDownMagnifyingGlassIconSolidClassic,
    "thin": BoxArrowDownMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": BoxArrowDownMagnifyingGlassIconDefaultDuotone,
    "light": BoxArrowDownMagnifyingGlassIconLightDuotone,
    "regular": BoxArrowDownMagnifyingGlassIconRegularDuotone,
    "thin": BoxArrowDownMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": BoxArrowDownMagnifyingGlassIconLightSharp,
    "regular": BoxArrowDownMagnifyingGlassIconRegularSharp,
    "solid": BoxArrowDownMagnifyingGlassIconSolidSharp,
    "thin": BoxArrowDownMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxArrowDownMagnifyingGlassIconLightSharpDuotone,
    "regular": BoxArrowDownMagnifyingGlassIconRegularSharpDuotone,
    "solid": BoxArrowDownMagnifyingGlassIconSolidSharpDuotone,
    "thin": BoxArrowDownMagnifyingGlassIconThinSharpDuotone,
  },
};

export const BoxArrowDownMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
