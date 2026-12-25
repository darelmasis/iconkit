import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileZipIconLight as FileZipIconLightClassic, FileZipIconRegular as FileZipIconRegularClassic, FileZipIconSolid as FileZipIconSolidClassic, FileZipIconThin as FileZipIconThinClassic } from "../static/classic/f.js";
import { FileZipIconDefault as FileZipIconDefaultDuotone, FileZipIconLight as FileZipIconLightDuotone, FileZipIconRegular as FileZipIconRegularDuotone, FileZipIconThin as FileZipIconThinDuotone } from "../static/duotone/f.js";
import { FileZipIconLight as FileZipIconLightSharp, FileZipIconRegular as FileZipIconRegularSharp, FileZipIconSolid as FileZipIconSolidSharp, FileZipIconThin as FileZipIconThinSharp } from "../static/sharp/f.js";
import { FileZipIconLight as FileZipIconLightSharpDuotone, FileZipIconRegular as FileZipIconRegularSharpDuotone, FileZipIconSolid as FileZipIconSolidSharpDuotone, FileZipIconThin as FileZipIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileZipIconLightClassic,
    "regular": FileZipIconRegularClassic,
    "solid": FileZipIconSolidClassic,
    "thin": FileZipIconThinClassic,
  },
  "duotone": {
    "default": FileZipIconDefaultDuotone,
    "light": FileZipIconLightDuotone,
    "regular": FileZipIconRegularDuotone,
    "thin": FileZipIconThinDuotone,
  },
  "sharp": {
    "light": FileZipIconLightSharp,
    "regular": FileZipIconRegularSharp,
    "solid": FileZipIconSolidSharp,
    "thin": FileZipIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileZipIconLightSharpDuotone,
    "regular": FileZipIconRegularSharpDuotone,
    "solid": FileZipIconSolidSharpDuotone,
    "thin": FileZipIconThinSharpDuotone,
  },
};

export const FileZipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
