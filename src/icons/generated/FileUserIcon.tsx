import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileUserIconLight as FileUserIconLightClassic, FileUserIconRegular as FileUserIconRegularClassic, FileUserIconSolid as FileUserIconSolidClassic, FileUserIconThin as FileUserIconThinClassic } from "../static/classic/f.js";
import { FileUserIconDefault as FileUserIconDefaultDuotone, FileUserIconLight as FileUserIconLightDuotone, FileUserIconRegular as FileUserIconRegularDuotone, FileUserIconThin as FileUserIconThinDuotone } from "../static/duotone/f.js";
import { FileUserIconLight as FileUserIconLightSharp, FileUserIconRegular as FileUserIconRegularSharp, FileUserIconSolid as FileUserIconSolidSharp, FileUserIconThin as FileUserIconThinSharp } from "../static/sharp/f.js";
import { FileUserIconLight as FileUserIconLightSharpDuotone, FileUserIconRegular as FileUserIconRegularSharpDuotone, FileUserIconSolid as FileUserIconSolidSharpDuotone, FileUserIconThin as FileUserIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileUserIconLightClassic,
    "regular": FileUserIconRegularClassic,
    "solid": FileUserIconSolidClassic,
    "thin": FileUserIconThinClassic,
  },
  "duotone": {
    "default": FileUserIconDefaultDuotone,
    "light": FileUserIconLightDuotone,
    "regular": FileUserIconRegularDuotone,
    "thin": FileUserIconThinDuotone,
  },
  "sharp": {
    "light": FileUserIconLightSharp,
    "regular": FileUserIconRegularSharp,
    "solid": FileUserIconSolidSharp,
    "thin": FileUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileUserIconLightSharpDuotone,
    "regular": FileUserIconRegularSharpDuotone,
    "solid": FileUserIconSolidSharpDuotone,
    "thin": FileUserIconThinSharpDuotone,
  },
};

export const FileUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
