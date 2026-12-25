import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCircleInfoIconLight as FileCircleInfoIconLightClassic, FileCircleInfoIconRegular as FileCircleInfoIconRegularClassic, FileCircleInfoIconSolid as FileCircleInfoIconSolidClassic, FileCircleInfoIconThin as FileCircleInfoIconThinClassic } from "../static/classic/f.js";
import { FileCircleInfoIconDefault as FileCircleInfoIconDefaultDuotone, FileCircleInfoIconLight as FileCircleInfoIconLightDuotone, FileCircleInfoIconRegular as FileCircleInfoIconRegularDuotone, FileCircleInfoIconThin as FileCircleInfoIconThinDuotone } from "../static/duotone/f.js";
import { FileCircleInfoIconLight as FileCircleInfoIconLightSharp, FileCircleInfoIconRegular as FileCircleInfoIconRegularSharp, FileCircleInfoIconSolid as FileCircleInfoIconSolidSharp, FileCircleInfoIconThin as FileCircleInfoIconThinSharp } from "../static/sharp/f.js";
import { FileCircleInfoIconLight as FileCircleInfoIconLightSharpDuotone, FileCircleInfoIconRegular as FileCircleInfoIconRegularSharpDuotone, FileCircleInfoIconSolid as FileCircleInfoIconSolidSharpDuotone, FileCircleInfoIconThin as FileCircleInfoIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCircleInfoIconLightClassic,
    "regular": FileCircleInfoIconRegularClassic,
    "solid": FileCircleInfoIconSolidClassic,
    "thin": FileCircleInfoIconThinClassic,
  },
  "duotone": {
    "default": FileCircleInfoIconDefaultDuotone,
    "light": FileCircleInfoIconLightDuotone,
    "regular": FileCircleInfoIconRegularDuotone,
    "thin": FileCircleInfoIconThinDuotone,
  },
  "sharp": {
    "light": FileCircleInfoIconLightSharp,
    "regular": FileCircleInfoIconRegularSharp,
    "solid": FileCircleInfoIconSolidSharp,
    "thin": FileCircleInfoIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCircleInfoIconLightSharpDuotone,
    "regular": FileCircleInfoIconRegularSharpDuotone,
    "solid": FileCircleInfoIconSolidSharpDuotone,
    "thin": FileCircleInfoIconThinSharpDuotone,
  },
};

export const FileCircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
