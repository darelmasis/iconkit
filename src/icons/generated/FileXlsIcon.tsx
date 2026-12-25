import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileXlsIconLight as FileXlsIconLightClassic, FileXlsIconRegular as FileXlsIconRegularClassic, FileXlsIconSolid as FileXlsIconSolidClassic, FileXlsIconThin as FileXlsIconThinClassic } from "../static/classic/f.js";
import { FileXlsIconDefault as FileXlsIconDefaultDuotone, FileXlsIconLight as FileXlsIconLightDuotone, FileXlsIconRegular as FileXlsIconRegularDuotone, FileXlsIconThin as FileXlsIconThinDuotone } from "../static/duotone/f.js";
import { FileXlsIconLight as FileXlsIconLightSharp, FileXlsIconRegular as FileXlsIconRegularSharp, FileXlsIconSolid as FileXlsIconSolidSharp, FileXlsIconThin as FileXlsIconThinSharp } from "../static/sharp/f.js";
import { FileXlsIconLight as FileXlsIconLightSharpDuotone, FileXlsIconRegular as FileXlsIconRegularSharpDuotone, FileXlsIconSolid as FileXlsIconSolidSharpDuotone, FileXlsIconThin as FileXlsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileXlsIconLightClassic,
    "regular": FileXlsIconRegularClassic,
    "solid": FileXlsIconSolidClassic,
    "thin": FileXlsIconThinClassic,
  },
  "duotone": {
    "default": FileXlsIconDefaultDuotone,
    "light": FileXlsIconLightDuotone,
    "regular": FileXlsIconRegularDuotone,
    "thin": FileXlsIconThinDuotone,
  },
  "sharp": {
    "light": FileXlsIconLightSharp,
    "regular": FileXlsIconRegularSharp,
    "solid": FileXlsIconSolidSharp,
    "thin": FileXlsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileXlsIconLightSharpDuotone,
    "regular": FileXlsIconRegularSharpDuotone,
    "solid": FileXlsIconSolidSharpDuotone,
    "thin": FileXlsIconThinSharpDuotone,
  },
};

export const FileXlsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
