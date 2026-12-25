import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileFragmentIconLight as FileFragmentIconLightClassic, FileFragmentIconRegular as FileFragmentIconRegularClassic, FileFragmentIconSolid as FileFragmentIconSolidClassic, FileFragmentIconThin as FileFragmentIconThinClassic } from "../static/classic/f.js";
import { FileFragmentIconDefault as FileFragmentIconDefaultDuotone, FileFragmentIconLight as FileFragmentIconLightDuotone, FileFragmentIconRegular as FileFragmentIconRegularDuotone, FileFragmentIconThin as FileFragmentIconThinDuotone } from "../static/duotone/f.js";
import { FileFragmentIconLight as FileFragmentIconLightSharp, FileFragmentIconRegular as FileFragmentIconRegularSharp, FileFragmentIconSolid as FileFragmentIconSolidSharp, FileFragmentIconThin as FileFragmentIconThinSharp } from "../static/sharp/f.js";
import { FileFragmentIconLight as FileFragmentIconLightSharpDuotone, FileFragmentIconRegular as FileFragmentIconRegularSharpDuotone, FileFragmentIconSolid as FileFragmentIconSolidSharpDuotone, FileFragmentIconThin as FileFragmentIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileFragmentIconLightClassic,
    "regular": FileFragmentIconRegularClassic,
    "solid": FileFragmentIconSolidClassic,
    "thin": FileFragmentIconThinClassic,
  },
  "duotone": {
    "default": FileFragmentIconDefaultDuotone,
    "light": FileFragmentIconLightDuotone,
    "regular": FileFragmentIconRegularDuotone,
    "thin": FileFragmentIconThinDuotone,
  },
  "sharp": {
    "light": FileFragmentIconLightSharp,
    "regular": FileFragmentIconRegularSharp,
    "solid": FileFragmentIconSolidSharp,
    "thin": FileFragmentIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileFragmentIconLightSharpDuotone,
    "regular": FileFragmentIconRegularSharpDuotone,
    "solid": FileFragmentIconSolidSharpDuotone,
    "thin": FileFragmentIconThinSharpDuotone,
  },
};

export const FileFragmentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
