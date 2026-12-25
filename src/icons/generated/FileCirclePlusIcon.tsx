import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCirclePlusIconLight as FileCirclePlusIconLightClassic, FileCirclePlusIconRegular as FileCirclePlusIconRegularClassic, FileCirclePlusIconSolid as FileCirclePlusIconSolidClassic, FileCirclePlusIconThin as FileCirclePlusIconThinClassic } from "../static/classic/f.js";
import { FileCirclePlusIconDefault as FileCirclePlusIconDefaultDuotone, FileCirclePlusIconLight as FileCirclePlusIconLightDuotone, FileCirclePlusIconRegular as FileCirclePlusIconRegularDuotone, FileCirclePlusIconThin as FileCirclePlusIconThinDuotone } from "../static/duotone/f.js";
import { FileCirclePlusIconLight as FileCirclePlusIconLightSharp, FileCirclePlusIconRegular as FileCirclePlusIconRegularSharp, FileCirclePlusIconSolid as FileCirclePlusIconSolidSharp, FileCirclePlusIconThin as FileCirclePlusIconThinSharp } from "../static/sharp/f.js";
import { FileCirclePlusIconLight as FileCirclePlusIconLightSharpDuotone, FileCirclePlusIconRegular as FileCirclePlusIconRegularSharpDuotone, FileCirclePlusIconSolid as FileCirclePlusIconSolidSharpDuotone, FileCirclePlusIconThin as FileCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCirclePlusIconLightClassic,
    "regular": FileCirclePlusIconRegularClassic,
    "solid": FileCirclePlusIconSolidClassic,
    "thin": FileCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": FileCirclePlusIconDefaultDuotone,
    "light": FileCirclePlusIconLightDuotone,
    "regular": FileCirclePlusIconRegularDuotone,
    "thin": FileCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": FileCirclePlusIconLightSharp,
    "regular": FileCirclePlusIconRegularSharp,
    "solid": FileCirclePlusIconSolidSharp,
    "thin": FileCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCirclePlusIconLightSharpDuotone,
    "regular": FileCirclePlusIconRegularSharpDuotone,
    "solid": FileCirclePlusIconSolidSharpDuotone,
    "thin": FileCirclePlusIconThinSharpDuotone,
  },
};

export const FileCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
