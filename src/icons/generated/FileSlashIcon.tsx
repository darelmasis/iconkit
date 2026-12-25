import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileSlashIconLight as FileSlashIconLightClassic, FileSlashIconRegular as FileSlashIconRegularClassic, FileSlashIconSolid as FileSlashIconSolidClassic, FileSlashIconThin as FileSlashIconThinClassic } from "../static/classic/f.js";
import { FileSlashIconDefault as FileSlashIconDefaultDuotone, FileSlashIconLight as FileSlashIconLightDuotone, FileSlashIconRegular as FileSlashIconRegularDuotone, FileSlashIconThin as FileSlashIconThinDuotone } from "../static/duotone/f.js";
import { FileSlashIconLight as FileSlashIconLightSharp, FileSlashIconRegular as FileSlashIconRegularSharp, FileSlashIconSolid as FileSlashIconSolidSharp, FileSlashIconThin as FileSlashIconThinSharp } from "../static/sharp/f.js";
import { FileSlashIconLight as FileSlashIconLightSharpDuotone, FileSlashIconRegular as FileSlashIconRegularSharpDuotone, FileSlashIconSolid as FileSlashIconSolidSharpDuotone, FileSlashIconThin as FileSlashIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileSlashIconLightClassic,
    "regular": FileSlashIconRegularClassic,
    "solid": FileSlashIconSolidClassic,
    "thin": FileSlashIconThinClassic,
  },
  "duotone": {
    "default": FileSlashIconDefaultDuotone,
    "light": FileSlashIconLightDuotone,
    "regular": FileSlashIconRegularDuotone,
    "thin": FileSlashIconThinDuotone,
  },
  "sharp": {
    "light": FileSlashIconLightSharp,
    "regular": FileSlashIconRegularSharp,
    "solid": FileSlashIconSolidSharp,
    "thin": FileSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileSlashIconLightSharpDuotone,
    "regular": FileSlashIconRegularSharpDuotone,
    "solid": FileSlashIconSolidSharpDuotone,
    "thin": FileSlashIconThinSharpDuotone,
  },
};

export const FileSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
