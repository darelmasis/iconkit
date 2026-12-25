import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileTimesIconLight as FileTimesIconLightClassic, FileTimesIconRegular as FileTimesIconRegularClassic, FileTimesIconSolid as FileTimesIconSolidClassic, FileTimesIconThin as FileTimesIconThinClassic } from "../static/classic/f.js";
import { FileTimesIconDefault as FileTimesIconDefaultDuotone, FileTimesIconLight as FileTimesIconLightDuotone, FileTimesIconRegular as FileTimesIconRegularDuotone, FileTimesIconThin as FileTimesIconThinDuotone } from "../static/duotone/f.js";
import { FileTimesIconLight as FileTimesIconLightSharp, FileTimesIconRegular as FileTimesIconRegularSharp, FileTimesIconSolid as FileTimesIconSolidSharp, FileTimesIconThin as FileTimesIconThinSharp } from "../static/sharp/f.js";
import { FileTimesIconLight as FileTimesIconLightSharpDuotone, FileTimesIconRegular as FileTimesIconRegularSharpDuotone, FileTimesIconSolid as FileTimesIconSolidSharpDuotone, FileTimesIconThin as FileTimesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileTimesIconLightClassic,
    "regular": FileTimesIconRegularClassic,
    "solid": FileTimesIconSolidClassic,
    "thin": FileTimesIconThinClassic,
  },
  "duotone": {
    "default": FileTimesIconDefaultDuotone,
    "light": FileTimesIconLightDuotone,
    "regular": FileTimesIconRegularDuotone,
    "thin": FileTimesIconThinDuotone,
  },
  "sharp": {
    "light": FileTimesIconLightSharp,
    "regular": FileTimesIconRegularSharp,
    "solid": FileTimesIconSolidSharp,
    "thin": FileTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileTimesIconLightSharpDuotone,
    "regular": FileTimesIconRegularSharpDuotone,
    "solid": FileTimesIconSolidSharpDuotone,
    "thin": FileTimesIconThinSharpDuotone,
  },
};

export const FileTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
