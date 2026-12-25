import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMagnifyingGlassIconLight as FileMagnifyingGlassIconLightClassic, FileMagnifyingGlassIconRegular as FileMagnifyingGlassIconRegularClassic, FileMagnifyingGlassIconSolid as FileMagnifyingGlassIconSolidClassic, FileMagnifyingGlassIconThin as FileMagnifyingGlassIconThinClassic } from "../static/classic/f.js";
import { FileMagnifyingGlassIconDefault as FileMagnifyingGlassIconDefaultDuotone, FileMagnifyingGlassIconLight as FileMagnifyingGlassIconLightDuotone, FileMagnifyingGlassIconRegular as FileMagnifyingGlassIconRegularDuotone, FileMagnifyingGlassIconThin as FileMagnifyingGlassIconThinDuotone } from "../static/duotone/f.js";
import { FileMagnifyingGlassIconLight as FileMagnifyingGlassIconLightSharp, FileMagnifyingGlassIconRegular as FileMagnifyingGlassIconRegularSharp, FileMagnifyingGlassIconSolid as FileMagnifyingGlassIconSolidSharp, FileMagnifyingGlassIconThin as FileMagnifyingGlassIconThinSharp } from "../static/sharp/f.js";
import { FileMagnifyingGlassIconLight as FileMagnifyingGlassIconLightSharpDuotone, FileMagnifyingGlassIconRegular as FileMagnifyingGlassIconRegularSharpDuotone, FileMagnifyingGlassIconSolid as FileMagnifyingGlassIconSolidSharpDuotone, FileMagnifyingGlassIconThin as FileMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMagnifyingGlassIconLightClassic,
    "regular": FileMagnifyingGlassIconRegularClassic,
    "solid": FileMagnifyingGlassIconSolidClassic,
    "thin": FileMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": FileMagnifyingGlassIconDefaultDuotone,
    "light": FileMagnifyingGlassIconLightDuotone,
    "regular": FileMagnifyingGlassIconRegularDuotone,
    "thin": FileMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": FileMagnifyingGlassIconLightSharp,
    "regular": FileMagnifyingGlassIconRegularSharp,
    "solid": FileMagnifyingGlassIconSolidSharp,
    "thin": FileMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMagnifyingGlassIconLightSharpDuotone,
    "regular": FileMagnifyingGlassIconRegularSharpDuotone,
    "solid": FileMagnifyingGlassIconSolidSharpDuotone,
    "thin": FileMagnifyingGlassIconThinSharpDuotone,
  },
};

export const FileMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
