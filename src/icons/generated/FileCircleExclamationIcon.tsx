import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCircleExclamationIconLight as FileCircleExclamationIconLightClassic, FileCircleExclamationIconRegular as FileCircleExclamationIconRegularClassic, FileCircleExclamationIconSolid as FileCircleExclamationIconSolidClassic, FileCircleExclamationIconThin as FileCircleExclamationIconThinClassic } from "../static/classic/f.js";
import { FileCircleExclamationIconDefault as FileCircleExclamationIconDefaultDuotone, FileCircleExclamationIconLight as FileCircleExclamationIconLightDuotone, FileCircleExclamationIconRegular as FileCircleExclamationIconRegularDuotone, FileCircleExclamationIconThin as FileCircleExclamationIconThinDuotone } from "../static/duotone/f.js";
import { FileCircleExclamationIconLight as FileCircleExclamationIconLightSharp, FileCircleExclamationIconRegular as FileCircleExclamationIconRegularSharp, FileCircleExclamationIconSolid as FileCircleExclamationIconSolidSharp, FileCircleExclamationIconThin as FileCircleExclamationIconThinSharp } from "../static/sharp/f.js";
import { FileCircleExclamationIconLight as FileCircleExclamationIconLightSharpDuotone, FileCircleExclamationIconRegular as FileCircleExclamationIconRegularSharpDuotone, FileCircleExclamationIconSolid as FileCircleExclamationIconSolidSharpDuotone, FileCircleExclamationIconThin as FileCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCircleExclamationIconLightClassic,
    "regular": FileCircleExclamationIconRegularClassic,
    "solid": FileCircleExclamationIconSolidClassic,
    "thin": FileCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": FileCircleExclamationIconDefaultDuotone,
    "light": FileCircleExclamationIconLightDuotone,
    "regular": FileCircleExclamationIconRegularDuotone,
    "thin": FileCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": FileCircleExclamationIconLightSharp,
    "regular": FileCircleExclamationIconRegularSharp,
    "solid": FileCircleExclamationIconSolidSharp,
    "thin": FileCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCircleExclamationIconLightSharpDuotone,
    "regular": FileCircleExclamationIconRegularSharpDuotone,
    "solid": FileCircleExclamationIconSolidSharpDuotone,
    "thin": FileCircleExclamationIconThinSharpDuotone,
  },
};

export const FileCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
