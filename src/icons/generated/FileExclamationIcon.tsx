import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileExclamationIconLight as FileExclamationIconLightClassic, FileExclamationIconRegular as FileExclamationIconRegularClassic, FileExclamationIconSolid as FileExclamationIconSolidClassic, FileExclamationIconThin as FileExclamationIconThinClassic } from "../static/classic/f.js";
import { FileExclamationIconDefault as FileExclamationIconDefaultDuotone, FileExclamationIconLight as FileExclamationIconLightDuotone, FileExclamationIconRegular as FileExclamationIconRegularDuotone, FileExclamationIconThin as FileExclamationIconThinDuotone } from "../static/duotone/f.js";
import { FileExclamationIconLight as FileExclamationIconLightSharp, FileExclamationIconRegular as FileExclamationIconRegularSharp, FileExclamationIconSolid as FileExclamationIconSolidSharp, FileExclamationIconThin as FileExclamationIconThinSharp } from "../static/sharp/f.js";
import { FileExclamationIconLight as FileExclamationIconLightSharpDuotone, FileExclamationIconRegular as FileExclamationIconRegularSharpDuotone, FileExclamationIconSolid as FileExclamationIconSolidSharpDuotone, FileExclamationIconThin as FileExclamationIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileExclamationIconLightClassic,
    "regular": FileExclamationIconRegularClassic,
    "solid": FileExclamationIconSolidClassic,
    "thin": FileExclamationIconThinClassic,
  },
  "duotone": {
    "default": FileExclamationIconDefaultDuotone,
    "light": FileExclamationIconLightDuotone,
    "regular": FileExclamationIconRegularDuotone,
    "thin": FileExclamationIconThinDuotone,
  },
  "sharp": {
    "light": FileExclamationIconLightSharp,
    "regular": FileExclamationIconRegularSharp,
    "solid": FileExclamationIconSolidSharp,
    "thin": FileExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileExclamationIconLightSharpDuotone,
    "regular": FileExclamationIconRegularSharpDuotone,
    "solid": FileExclamationIconSolidSharpDuotone,
    "thin": FileExclamationIconThinSharpDuotone,
  },
};

export const FileExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
