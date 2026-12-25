import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileHalfDashedIconLight as FileHalfDashedIconLightClassic, FileHalfDashedIconRegular as FileHalfDashedIconRegularClassic, FileHalfDashedIconSolid as FileHalfDashedIconSolidClassic, FileHalfDashedIconThin as FileHalfDashedIconThinClassic } from "../static/classic/f.js";
import { FileHalfDashedIconDefault as FileHalfDashedIconDefaultDuotone, FileHalfDashedIconLight as FileHalfDashedIconLightDuotone, FileHalfDashedIconRegular as FileHalfDashedIconRegularDuotone, FileHalfDashedIconThin as FileHalfDashedIconThinDuotone } from "../static/duotone/f.js";
import { FileHalfDashedIconLight as FileHalfDashedIconLightSharp, FileHalfDashedIconRegular as FileHalfDashedIconRegularSharp, FileHalfDashedIconSolid as FileHalfDashedIconSolidSharp, FileHalfDashedIconThin as FileHalfDashedIconThinSharp } from "../static/sharp/f.js";
import { FileHalfDashedIconLight as FileHalfDashedIconLightSharpDuotone, FileHalfDashedIconRegular as FileHalfDashedIconRegularSharpDuotone, FileHalfDashedIconSolid as FileHalfDashedIconSolidSharpDuotone, FileHalfDashedIconThin as FileHalfDashedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileHalfDashedIconLightClassic,
    "regular": FileHalfDashedIconRegularClassic,
    "solid": FileHalfDashedIconSolidClassic,
    "thin": FileHalfDashedIconThinClassic,
  },
  "duotone": {
    "default": FileHalfDashedIconDefaultDuotone,
    "light": FileHalfDashedIconLightDuotone,
    "regular": FileHalfDashedIconRegularDuotone,
    "thin": FileHalfDashedIconThinDuotone,
  },
  "sharp": {
    "light": FileHalfDashedIconLightSharp,
    "regular": FileHalfDashedIconRegularSharp,
    "solid": FileHalfDashedIconSolidSharp,
    "thin": FileHalfDashedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileHalfDashedIconLightSharpDuotone,
    "regular": FileHalfDashedIconRegularSharpDuotone,
    "solid": FileHalfDashedIconSolidSharpDuotone,
    "thin": FileHalfDashedIconThinSharpDuotone,
  },
};

export const FileHalfDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
