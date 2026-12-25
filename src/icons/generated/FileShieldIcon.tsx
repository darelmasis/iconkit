import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileShieldIconLight as FileShieldIconLightClassic, FileShieldIconRegular as FileShieldIconRegularClassic, FileShieldIconSolid as FileShieldIconSolidClassic, FileShieldIconThin as FileShieldIconThinClassic } from "../static/classic/f.js";
import { FileShieldIconDefault as FileShieldIconDefaultDuotone, FileShieldIconLight as FileShieldIconLightDuotone, FileShieldIconRegular as FileShieldIconRegularDuotone, FileShieldIconThin as FileShieldIconThinDuotone } from "../static/duotone/f.js";
import { FileShieldIconLight as FileShieldIconLightSharp, FileShieldIconRegular as FileShieldIconRegularSharp, FileShieldIconSolid as FileShieldIconSolidSharp, FileShieldIconThin as FileShieldIconThinSharp } from "../static/sharp/f.js";
import { FileShieldIconLight as FileShieldIconLightSharpDuotone, FileShieldIconRegular as FileShieldIconRegularSharpDuotone, FileShieldIconSolid as FileShieldIconSolidSharpDuotone, FileShieldIconThin as FileShieldIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileShieldIconLightClassic,
    "regular": FileShieldIconRegularClassic,
    "solid": FileShieldIconSolidClassic,
    "thin": FileShieldIconThinClassic,
  },
  "duotone": {
    "default": FileShieldIconDefaultDuotone,
    "light": FileShieldIconLightDuotone,
    "regular": FileShieldIconRegularDuotone,
    "thin": FileShieldIconThinDuotone,
  },
  "sharp": {
    "light": FileShieldIconLightSharp,
    "regular": FileShieldIconRegularSharp,
    "solid": FileShieldIconSolidSharp,
    "thin": FileShieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileShieldIconLightSharpDuotone,
    "regular": FileShieldIconRegularSharpDuotone,
    "solid": FileShieldIconSolidSharpDuotone,
    "thin": FileShieldIconThinSharpDuotone,
  },
};

export const FileShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
