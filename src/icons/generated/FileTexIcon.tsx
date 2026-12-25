import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileTexIconLight as FileTexIconLightClassic, FileTexIconRegular as FileTexIconRegularClassic, FileTexIconSolid as FileTexIconSolidClassic, FileTexIconThin as FileTexIconThinClassic } from "../static/classic/f.js";
import { FileTexIconDefault as FileTexIconDefaultDuotone, FileTexIconLight as FileTexIconLightDuotone, FileTexIconRegular as FileTexIconRegularDuotone, FileTexIconThin as FileTexIconThinDuotone } from "../static/duotone/f.js";
import { FileTexIconLight as FileTexIconLightSharp, FileTexIconRegular as FileTexIconRegularSharp, FileTexIconSolid as FileTexIconSolidSharp, FileTexIconThin as FileTexIconThinSharp } from "../static/sharp/f.js";
import { FileTexIconLight as FileTexIconLightSharpDuotone, FileTexIconRegular as FileTexIconRegularSharpDuotone, FileTexIconSolid as FileTexIconSolidSharpDuotone, FileTexIconThin as FileTexIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileTexIconLightClassic,
    "regular": FileTexIconRegularClassic,
    "solid": FileTexIconSolidClassic,
    "thin": FileTexIconThinClassic,
  },
  "duotone": {
    "default": FileTexIconDefaultDuotone,
    "light": FileTexIconLightDuotone,
    "regular": FileTexIconRegularDuotone,
    "thin": FileTexIconThinDuotone,
  },
  "sharp": {
    "light": FileTexIconLightSharp,
    "regular": FileTexIconRegularSharp,
    "solid": FileTexIconSolidSharp,
    "thin": FileTexIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileTexIconLightSharpDuotone,
    "regular": FileTexIconRegularSharpDuotone,
    "solid": FileTexIconSolidSharpDuotone,
    "thin": FileTexIconThinSharpDuotone,
  },
};

export const FileTexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
