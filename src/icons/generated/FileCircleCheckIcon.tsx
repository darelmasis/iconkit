import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCircleCheckIconLight as FileCircleCheckIconLightClassic, FileCircleCheckIconRegular as FileCircleCheckIconRegularClassic, FileCircleCheckIconSolid as FileCircleCheckIconSolidClassic, FileCircleCheckIconThin as FileCircleCheckIconThinClassic } from "../static/classic/f.js";
import { FileCircleCheckIconDefault as FileCircleCheckIconDefaultDuotone, FileCircleCheckIconLight as FileCircleCheckIconLightDuotone, FileCircleCheckIconRegular as FileCircleCheckIconRegularDuotone, FileCircleCheckIconThin as FileCircleCheckIconThinDuotone } from "../static/duotone/f.js";
import { FileCircleCheckIconLight as FileCircleCheckIconLightSharp, FileCircleCheckIconRegular as FileCircleCheckIconRegularSharp, FileCircleCheckIconSolid as FileCircleCheckIconSolidSharp, FileCircleCheckIconThin as FileCircleCheckIconThinSharp } from "../static/sharp/f.js";
import { FileCircleCheckIconLight as FileCircleCheckIconLightSharpDuotone, FileCircleCheckIconRegular as FileCircleCheckIconRegularSharpDuotone, FileCircleCheckIconSolid as FileCircleCheckIconSolidSharpDuotone, FileCircleCheckIconThin as FileCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCircleCheckIconLightClassic,
    "regular": FileCircleCheckIconRegularClassic,
    "solid": FileCircleCheckIconSolidClassic,
    "thin": FileCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": FileCircleCheckIconDefaultDuotone,
    "light": FileCircleCheckIconLightDuotone,
    "regular": FileCircleCheckIconRegularDuotone,
    "thin": FileCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": FileCircleCheckIconLightSharp,
    "regular": FileCircleCheckIconRegularSharp,
    "solid": FileCircleCheckIconSolidSharp,
    "thin": FileCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCircleCheckIconLightSharpDuotone,
    "regular": FileCircleCheckIconRegularSharpDuotone,
    "solid": FileCircleCheckIconSolidSharpDuotone,
    "thin": FileCircleCheckIconThinSharpDuotone,
  },
};

export const FileCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
