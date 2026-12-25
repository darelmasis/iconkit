import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileAltIconLight as FileAltIconLightClassic, FileAltIconRegular as FileAltIconRegularClassic, FileAltIconSolid as FileAltIconSolidClassic, FileAltIconThin as FileAltIconThinClassic } from "../static/classic/f.js";
import { FileAltIconDefault as FileAltIconDefaultDuotone, FileAltIconLight as FileAltIconLightDuotone, FileAltIconRegular as FileAltIconRegularDuotone, FileAltIconThin as FileAltIconThinDuotone } from "../static/duotone/f.js";
import { FileAltIconLight as FileAltIconLightSharp, FileAltIconRegular as FileAltIconRegularSharp, FileAltIconSolid as FileAltIconSolidSharp, FileAltIconThin as FileAltIconThinSharp } from "../static/sharp/f.js";
import { FileAltIconLight as FileAltIconLightSharpDuotone, FileAltIconRegular as FileAltIconRegularSharpDuotone, FileAltIconSolid as FileAltIconSolidSharpDuotone, FileAltIconThin as FileAltIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileAltIconLightClassic,
    "regular": FileAltIconRegularClassic,
    "solid": FileAltIconSolidClassic,
    "thin": FileAltIconThinClassic,
  },
  "duotone": {
    "default": FileAltIconDefaultDuotone,
    "light": FileAltIconLightDuotone,
    "regular": FileAltIconRegularDuotone,
    "thin": FileAltIconThinDuotone,
  },
  "sharp": {
    "light": FileAltIconLightSharp,
    "regular": FileAltIconRegularSharp,
    "solid": FileAltIconSolidSharp,
    "thin": FileAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileAltIconLightSharpDuotone,
    "regular": FileAltIconRegularSharpDuotone,
    "solid": FileAltIconSolidSharpDuotone,
    "thin": FileAltIconThinSharpDuotone,
  },
};

export const FileAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
